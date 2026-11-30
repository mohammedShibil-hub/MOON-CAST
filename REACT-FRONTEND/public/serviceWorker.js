
const CACHE_NAME = "moon-cast-v1";

const OFFLINE_ASSETS = [
    "/images/banner/desert offline background.png",
    "/images/icons/stacked tyre.png",
    "/images/icons/colour van only.png"
];

// Store images when the website is first installed
self.addEventListener("install", (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(async (cache) => {
            await Promise.all(
                OFFLINE_ASSETS.map(async (asset) => {
                    try {
                        await cache.add(asset);
                    } catch (error) {
                        console.error("Failed to cache:", asset);
                    }
                })
            );
        })
    );

    self.skipWaiting();
});

// Activate the service worker
self.addEventListener("activate", (event) => {
    event.waitUntil(
        caches.keys().then((keys) =>
            Promise.all(
                keys
                    .filter((key) => key !== CACHE_NAME)
                    .map((key) => caches.delete(key))
            )
        )
    );

    self.clients.claim();
});

// Load cached images when offline
self.addEventListener("fetch", (event) => {
    const request = event.request;

    if (
        request.method === "GET" &&
        request.destination === "image"
    ) {
        event.respondWith(
            caches.match(request).then((cachedResponse) => {
                return cachedResponse ||
                    fetch(request).then((response) => {
                        if (response.ok) {
                            const copy = response.clone();

                            caches.open(CACHE_NAME).then((cache) => {
                                cache.put(request, copy);
                            });
                        }

                        return response;
                    });
            })
        );
    }
});
