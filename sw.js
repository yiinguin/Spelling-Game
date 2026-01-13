self.addEventListener("install", event => {
  event.waitUntil(
    caches.open("spelling-cache").then(cache =>
      cache.addAll([
        "index.html",
        "manifest.json"
      ])
    )
  );
});
