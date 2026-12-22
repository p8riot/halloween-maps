/*
 * Versioned web update coordinator (p8Core candidate, product-independent).
 * Only a fully installed, responding worker can authorize a refresh.
 * The product owns policy, dirty-state checks and recovery synchronization.
 */
(() => {
    "use strict";

    // ========================================================================
    // [UPDATE-01] VERSION AND WORKER DISCOVERY
    // ========================================================================

    const CHECK_INTERVAL_MS = 5 * 60 * 1000;
    const RETRY_INTERVAL_MS = 30 * 1000;
    const PROBE_TIMEOUT_MS = 2500;

    function compareVersions(left, right) {
        const parse = value => typeof value === "string" &&
            /^\d{1,9}\.\d{1,9}\.\d{1,9}$/.test(value) ? value.split(".").map(Number) : null;
        const a = parse(left), b = parse(right);
        if (!a || !b) return null;
        for (let i = 0; i < 3; i += 1) {
            if (a[i] !== b[i]) return a[i] > b[i] ? 1 : -1;
        }
        return 0;
    }

    function probe(worker) {
        if (!worker || typeof MessageChannel !== "function") return Promise.resolve(null);
        return new Promise(resolve => {
            const channel = new MessageChannel();
            let done = false;
            let timeout;
            function finish(version) {
                if (done) return;
                done = true;
                clearTimeout(timeout);
                channel.port1.close();
                resolve(compareVersions(version, version) === 0 ? version : null);
            }
            timeout = setTimeout(() => finish(null), PROBE_TIMEOUT_MS);
            channel.port1.onmessage = event => {
                const data = event.data;
                finish(data?.type === "p8core:release" ? data.version : null);
            };
            try {
                worker.postMessage({ type: "p8core:release-query" }, [channel.port2]);
            } catch (_) {
                channel.port2.close();
                finish(null);
            }
        });
    }

    // ========================================================================
    // [UPDATE-02] UPDATE STATE + SAFE RELOAD
    // ========================================================================

    function create(options) {
        const current = options.version;
        const scope = new URL("./", document.baseURI);
        const workerURL = new URL(options.workerPath || "service-worker.js", scope).href;
        const scopes = new Map([[scope.href, workerURL]]);
        for (const path of options.relatedScopes || []) {
            const child = new URL(path, scope);
            scopes.set(child.href, new URL("service-worker.js", child).href);
        }
        const supported = location.protocol !== "file:" && "serviceWorker" in navigator &&
            typeof navigator.serviceWorker.register === "function";
        let registration = null;
        let registrationPending = null;
        let started = false;
        let lastCheck = -Infinity;
        let busy = false;
        let applying = false;
        let reloadIssued = false;
        let authorized = false;
        let nextVersion = null;
        let state = { phase: supported ? "idle" : "unsupported", version: null };
        const watchers = new WeakSet();

        const mode = () => options.mode?.() || "automatic";
        const visible = () => document.visibilityState === "visible";
        function publish(phase, version = nextVersion) {
            state = { phase, version };
            options.onState?.({ ...state });
        }

        async function registrations() {
            if (!registration) return [];
            if (typeof navigator.serviceWorker.getRegistrations !== "function") return [registration];
            const list = await navigator.serviceWorker.getRegistrations();
            const exact = list.filter(item => {
                const expected = scopes.get(item.scope);
                const workers = [item.active, item.waiting, item.installing].filter(Boolean);
                return expected && workers.length && workers.every(worker => worker.scriptURL === expected);
            });
            if (!exact.some(item => item.scope === scope.href)) {
                // Never authorize a reload when the root registration is unknown.
                return [];
            }
            return exact;
        }

        async function readyVersion() {
            const controller = navigator.serviceWorker.controller;
            if (!controller || controller.scriptURL !== workerURL) return null;
            const version = await probe(controller);
            if (compareVersions(version, current) !== 1 || controller !== navigator.serviceWorker.controller) return null;
            const list = await registrations();
            if (!list.length) return null;
            // Embedded trackers may be controlled by independent nested workers.
            // Do not reload the parent until each existing related scope agrees.
            const versions = await Promise.all(list.map(item => probe(item.active)));
            if (!versions.every(item => item === version)) return null;
            if (controller !== navigator.serviceWorker.controller) return null;
            return version;
        }

        async function attemptApply() {
            if (applying || reloadIssued || !nextVersion || !visible() ||
                (!authorized && mode() !== "automatic") || !options.safeToReload()) return false;
            applying = true;
            try {
                const expected = nextVersion;
                if (await readyVersion() !== expected || !visible() ||
                    (!authorized && mode() !== "automatic") || !options.safeToReload()) return false;
                const lease = await options.prepareReload?.();
                if (!lease || await readyVersion() !== expected || !visible() || (!authorized && mode() !== "automatic") ||
                    !options.safeToReload() || nextVersion !== expected ||
                    !options.consumeReload?.(lease)) return false;
                reloadIssued = true;
                publish("applying", expected);
                options.reload();
                return true;
            } catch (_) {
                // Keep the existing page and user data. A later safe event retries.
                reloadIssued = false;
                return false;
            } finally {
                applying = false;
            }
        }

        async function observe() {
            if (!supported || !registration || reloadIssued) return;
            try {
                const version = await readyVersion();
                if (version) {
                    nextVersion = version;
                    publish("ready");
                    await attemptApply();
                } else if (nextVersion) {
                    nextVersion = null;
                    publish("waiting", null);
                }
            } catch (_) { /* Delayed worker availability is recoverable. */ }
        }

        function watch(item) {
            if (!item || watchers.has(item)) return;
            watchers.add(item);
            const listen = worker => worker?.addEventListener("statechange", () => {
                if (worker.state === "activated" || worker.state === "redundant") void observe();
            });
            listen(item.installing);
            item.addEventListener("updatefound", () => listen(item.installing));
        }

        // ====================================================================
        // [UPDATE-03] BOUNDED NETWORK CHECKS + LIFECYCLE
        // ====================================================================

        async function register() {
            if (registration) return registration;
            if (!registrationPending) {
                registrationPending = navigator.serviceWorker.register(workerURL, { scope: scope.href, updateViaCache: "none" })
                    .then(value => { registration = value; watch(value); return value; })
                    .finally(() => { registrationPending = null; });
            }
            return registrationPending;
        }

        async function check(force = false) {
            if (!supported) { publish("unsupported"); return; }
            if (busy || reloadIssued || (!force && (mode() === "manual" || !visible()))) return;
            if (!navigator.onLine) { if (!nextVersion) publish("offline"); return; }
            if (!force && Date.now() - lastCheck < RETRY_INTERVAL_MS) return;
            busy = true;
            lastCheck = Date.now();
            try {
                await register();
                publish("checking");
                const list = await registrations();
                const updateResults = await Promise.allSettled(list.map(item => {
                    watch(item);
                    return item.update();
                }));
                let remote = null;
                try {
                    const url = new URL(options.manifestPath || "version.json", scope);
                    url.searchParams.set("check", String(Date.now()));
                    const response = await fetch(url, { cache: "no-store", redirect: "error" });
                    if (response.ok) {
                        const value = await response.json();
                        if (value.productId === options.productId && compareVersions(value.version, value.version) === 0) {
                            remote = value.version;
                        }
                    }
                } catch (_) { /* Worker itself remains the authority. */ }
                await observe();
                if (!nextVersion && !reloadIssued) {
                    if (compareVersions(remote, current) === 1) publish("waiting", remote);
                    else if (updateResults.some(result => result.status === "rejected") || !remote) publish("unavailable", null);
                    else publish("current", current);
                }
            } catch (_) {
                if (!nextVersion) publish("unavailable", null);
            } finally {
                busy = false;
            }
        }

        function start() {
            if (started) return;
            started = true;
            if (!supported) { publish("unsupported"); return; }
            navigator.serviceWorker.addEventListener("controllerchange", () => void observe());
            const initialize = async () => {
                try {
                    await register();
                    if (mode() !== "manual") await check();
                    else await observe();
                } catch (_) { publish("unavailable", null); }
            };
            if (document.readyState === "complete") void initialize();
            else window.addEventListener("load", initialize, { once: true });
            const resume = () => { void observe(); void check(); };
            document.addEventListener("visibilitychange", () => { if (visible()) resume(); });
            window.addEventListener("focus", resume);
            window.addEventListener("online", resume);
            window.addEventListener("pageshow", resume);
            window.setInterval(() => { if (visible()) void check(); }, CHECK_INTERVAL_MS);
            // A completed download must retry after leaving a protected screen,
            // even when the user never switches tabs or changes window focus.
            window.setInterval(() => { if (visible() && nextVersion) void attemptApply(); }, 5000);
        }

        return Object.freeze({
            start,
            check: () => check(true),
            observe,
            resume: () => { void observe(); void attemptApply(); },
            authorize: () => { authorized = true; void observe(); },
            status: () => ({ ...state }),
            supported
        });
    }

    window.p8CoreUpdateCandidate = Object.freeze({ create, compareVersions });
})();
