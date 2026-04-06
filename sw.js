const CACHE_NAME = "momentum-v1";

const urlsToCache = [
  "/",
  "/index.html",
  "/calendar.html",
  "/journal.html",
  "/todo.html",
  "/habits.html",
  "/finance.html",
  "/meal.html",
  "/study.html",
  "/workout.html",
  "/periods.html",
  "/List.html",
  "/pomodoro.html",
  "/class-schedule.html",
  "/Body.html",
  "/style.css",
  "/manifest.json",
  "/icon-192.png",
  "/icon-512.png",
  "/offline.html"
];

// Install → cache important files
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

// Fetch → serve from cache or fallback to offline page
self.addEventListener("fetch", event => {
  event.respondWith(
    fetch(event.request)
      .then(response => response)
      .catch(() => {
        return caches.match(event.request)
          .then(response => {
            return response || caches.match("/offline.html");
          });
      })
  );
});