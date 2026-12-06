/*
HTG Maps service worker
Structured source edition

SW-01  Cache identity and app shell
SW-02  Install and activation
SW-03  Fetch strategy
*/

// ============================================================================
// [SW-01] VERSIONED, ATOMIC APP SHELL
// ============================================================================
const CACHE_PREFIX = "halloween-escape-map-";
const CACHE_NAME = "halloween-escape-map-v1.4.1-automatic-updates";
const APP_SHELL = [
    "./",
    "./index.html",
    "./styles.css",
    "./app.js",
    "./app-config.js",
    "./data/maps.js",
    "./data/wiki.js",
    "./wiki.js",
    "./manifest.webmanifest",
    "./core/p8riot-core.css",
    "./core/p8riot-core.js",
    "./core/modules/p8riot-storage.js",
    "./core/modules/p8riot-dialog.css",
    "./core/modules/p8riot-dialog.js",
    "./core/modules/p8riot-pwa.js",
    "./assets/icons/escape-door.svg",
    "./assets/icons/car.svg",
    "./assets/icons/storm-drain.svg",
    "./assets/icons/vehicle-route.svg",
    "./assets/icons/supply.svg",
    "./assets/icons/search-source.svg",
    "./assets/icons/bicycle.svg",
    "./assets/icons/station-wagon.svg",
    "./assets/icons/cb-radio.svg",
    "./assets/icons/game/game-cellar.png",
    "./assets/icons/game/game-gate.png",
    "./assets/icons/game/game-storm-drain.png",
    "./assets/icons/game/game-car.png",
    "./assets/icons/game/item-sedan-key.png",
    "./assets/icons/game/item-gas-can.png",
    "./assets/icons/game/item-repair-kit.png",
    "./assets/icons/game/item-bolt-cutters.png",
    "./assets/icons/game/item-fuse.png",
    "./assets/app/icon-192.png",
    "./assets/app/icon-512.png",
    "./assets/app/apple-touch-icon.png",
    "./assets/app/favicon-1.0.7.png",
    "./assets/maps/east-haddonfield.jpg",
    "./assets/maps/tower-farm-paper.webp",
    "./assets/maps/tower-farm-realistic.webp",
    "./assets/maps/orange-grove-estates-paper.webp",
    "./assets/maps/orange-grove-estates-realistic.webp",
    "./assets/maps/haddonfield-town-center-paper.webp",
    "./assets/maps/haddonfield-town-center-realistic.webp",
    "./assets/maps/haddonfield-heights-paper.webp",
    "./assets/maps/haddonfield-heights-realistic.webp",
    "./assets/maps/east-haddonfield-paper.webp",
    "./assets/maps/east-haddonfield-realistic.webp",
    "./assets/maps/haddonfield-heights.jpg",
    "./assets/maps/haddonfield-town-center.jpg",
    "./assets/maps/orange-grove-estates.jpg"
];

// ============================================================================
// [SW-02] INSTALL AND ACTIVATE THE NEW VERSION WITHOUT WAITING FOR OLD TABS
// ============================================================================
self.addEventListener("install", (event) => {
    event.waitUntil((async () => {
        const cache = await caches.open(CACHE_NAME);
        // GitHub Pages and the browser can keep old URL responses cached.
        // Fetch each complete release asset anew, then activate atomically.
        const freshAssets = APP_SHELL.map((url) => new Request(
            new URL(url, self.registration.scope),
            { cache: "reload" }
        ));
        await cache.addAll(freshAssets);
        await self.skipWaiting();
    })());
});

self.addEventListener("activate", (event) => {
    event.waitUntil((async () => {
        const cacheNames = await caches.keys();
        const previousVersion = cacheNames.some((name) =>
            name.startsWith(CACHE_PREFIX) && name !== CACHE_NAME
        );
        await Promise.all(cacheNames
            .filter((name) => name.startsWith(CACHE_PREFIX) && name !== CACHE_NAME)
            .map((name) => caches.delete(name)));

        await self.clients.claim();
        if (previousVersion) {
            // Even a page that still runs the old app.js gets a fresh load.
            // No redirect on first installation or an offline restart.
            const windows = await self.clients.matchAll({
                type: "window", includeUncontrolled: true
            });
            await Promise.all(windows.map(async (client) => {
                try {
                    if (client.url.startsWith(self.registration.scope) &&
                        typeof client.navigate === "function") {
                        await client.navigate(client.url);
                    }
                } catch (error) {
                    // The user can still refresh manually if a browser blocks navigation.
                }
            }));
        }
    })());
});

// ============================================================================
// [SW-03] CONSISTENT RELEASE SHELL, SEPARATE UPDATE CHECKS
// ============================================================================
// The PWA helper checks sw.js for updates. Only a successfully precached new
// worker activates a new release. An active worker must not overwrite its own
// code/data with newer HTTP responses while it still serves older artwork.
const SHELL_URLS = new Map(APP_SHELL.map((path) => {
    const url = new URL(path, self.registration.scope);
    return [url.pathname, url.href];
}));

self.addEventListener("fetch", (event) => {
    const request = event.request;
    if (request.method !== "GET") return;

    const url = new URL(request.url);
    if (url.origin !== self.location.origin) return;
    // Only intercept known release files; other URLs are normal browser requests.
    const shellUrl = SHELL_URLS.get(url.pathname);
    if (!shellUrl) return;

    event.respondWith((async () => {
        const cache = await caches.open(CACHE_NAME);
        const cached = await cache.match(shellUrl);
        if (cached) return cached;
        // Rare cache eviction or storage recovery: try the network without
        // inserting a potentially newer response into the active release cache.
        try {
            return await fetch(request, { cache: "no-cache" });
        } catch (error) {
            return Response.error();
        }
    })());
});
