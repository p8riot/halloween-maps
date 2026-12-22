/*
 * Haddonfield Streets product update policy.
 * The coordinator verifies the installed worker; this adapter decides when
 * leaving the current map or Wiki session is safe. No saved data is migrated.
 */
(function () {
    "use strict";

    // [UPDATES-01] Preference and session protection
    var MODES = ["automatic", "notify", "manual"];
    var MODE_KEY = "update-mode-v1";
    var IDLE_MS = 15000;
    var APPROVAL_MS = 30000;

    function create(options) {
        var manager = null;
        var mode = "automatic";
        var activityAt = Date.now();
        var epoch = 0;
        var approval = null;
        var modeControl = document.getElementById("updateMode");
        var checkButton = document.getElementById("checkUpdatesButton");
        var applyButton = document.getElementById("applyUpdateButton");
        var status = document.getElementById("updateCheckStatus");
        var settingsNav = document.querySelector('[data-app-view="settings"]');
        var lastAnnouncement = null;

        function activity() {
            activityAt = Date.now();
            epoch++;
            approval = null;
        }

        function approved() {
            return approval && approval.epoch === epoch && Date.now() < approval.until &&
                options.context().view === "settings";
        }

        function safeToReload() {
            var context = options.context();
            var focused = document.activeElement;
            var editing = focused && (focused.isContentEditable ||
                /^(INPUT|SELECT|TEXTAREA)$/.test(String(focused.tagName).toUpperCase()));
            if (document.visibilityState !== "visible" || context.blocked || editing ||
                !options.storageSafe() || document.querySelector("dialog[open], [data-p8-dialog-open]")) return false;
            if (approved()) return true;
            return mode === "automatic" && context.view === "maps" && context.mapClean &&
                context.wikiClean && Date.now() - activityAt >= IDLE_MS;
        }

        function lease() {
            return safeToReload() ? { epoch: epoch, approval: approval } : null;
        }

        function consume(value) {
            return !!value && value.epoch === epoch && value.approval === approval && safeToReload();
        }

        // [UPDATES-02] Existing Settings surface
        function render(state) {
            var ready = state.phase === "ready";
            var version = state.version ? "Version " + state.version : "The update";
            var messages = {
                idle: "Updates are checked when the app is online.",
                unsupported: "Automatic updates need the hosted HTTPS app or localhost. Downloaded files can be opened normally; replace them manually to update.",
                offline: "You're offline. Your installed files remain available. Reconnect to check for updates.",
                checking: "Checking for updates…",
                current: "You're using the latest checked version.",
                waiting: version + " is available, but the complete release is not ready yet. Your current page remains open.",
                unavailable: "Couldn't verify the latest release. Try again when the connection is stable.",
                ready: version + " is ready. Apply it here, or reopen the app when you finish. Applying returns to the default map view; saved preferences stay.",
                applying: "Applying " + version.toLowerCase() + "…"
            };
            if (ready && !options.storageSafe()) messages.ready = version + " is ready, but local saving is unavailable. Your current session will not be refreshed automatically.";
            if (ready && mode === "automatic" && options.storageSafe()) messages.ready += " Automatic mode also applies it after an idle, untouched default map view.";
            var message = messages[state.phase] || messages.idle;
            if (status && status.textContent !== message) status.textContent = message;
            if (checkButton) checkButton.disabled = state.phase === "checking" || state.phase === "applying" || state.phase === "unsupported";
            if (applyButton) {
                applyButton.hidden = !ready;
                applyButton.disabled = !ready || !options.storageSafe();
            }
            if (modeControl) modeControl.disabled = state.phase === "unsupported";
            if (settingsNav) {
                if (ready) {
                    settingsNav.setAttribute("data-update-available", "");
                    settingsNav.setAttribute("aria-label", "Settings, update ready");
                    settingsNav.setAttribute("title", "An app update is ready");
                } else {
                    settingsNav.removeAttribute("data-update-available");
                    settingsNav.removeAttribute("aria-label");
                    settingsNav.removeAttribute("title");
                }
            }
            if (ready && lastAnnouncement !== state.version) {
                lastAnnouncement = state.version;
                options.announce(version + " is ready. Open Settings to apply it.");
            }
        }

        function start() {
            if (!modeControl || !window.p8CoreUpdateCandidate) return;
            var saved = options.readMode(MODE_KEY);
            if (MODES.indexOf(saved) !== -1) mode = saved;
            modeControl.value = mode;
            // Any new activity invalidates an in-flight reload lease, including
            // scrolling, changing views and starting a new map gesture.
            ["pointerdown", "pointermove", "touchstart", "touchmove", "pointerup", "touchend", "keydown", "keyup", "focusin", "input", "change", "wheel", "click", "scroll"].forEach(function (name) {
                document.addEventListener(name, activity, {capture: true, passive: true});
            });
            document.addEventListener("visibilitychange", activity);
            window.addEventListener("pagehide", activity);
            window.addEventListener("blur", activity);
            manager = window.p8CoreUpdateCandidate.create({
                version: options.version,
                productId: "haddonfield-streets",
                workerPath: "sw.js",
                mode: function () { return mode; },
                safeToReload: safeToReload,
                prepareReload: function () { return lease(); },
                consumeReload: consume,
                reload: function () { window.location.reload(); },
                onState: render
            });
            modeControl.addEventListener("change", function () {
                activity();
                if (MODES.indexOf(modeControl.value) === -1) return;
                mode = modeControl.value;
                options.writeMode(MODE_KEY, mode);
                render(manager.status());
                if (mode !== "manual") manager.check();
            });
            checkButton.addEventListener("click", function () { manager.check(); });
            applyButton.addEventListener("click", function () {
                if (manager.status().phase !== "ready" || !options.storageSafe() ||
                    options.context().view !== "settings" || options.context().blocked) return;
                if (!window.confirm("Apply the update now? This returns to the default map and Wiki view. Saved preferences will be kept.")) return;
                approval = {epoch: epoch, until: Date.now() + APPROVAL_MS};
                manager.authorize();
            });
            render(manager.status());
            manager.start();
        }

        return Object.freeze({start: start});
    }

    window.haddonfieldUpdates = Object.freeze({create: create});
})();
