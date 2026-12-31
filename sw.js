self.addEventListener("push", event => {
  const data = event.data ? event.data.json() : {};
  event.waitUntil(self.registration.showNotification("day by day", {
    body: data.body || "there is a new entry ♥",
    icon: "icon.png",
    data: { entry: data.entry }
  }));
});
self.addEventListener("notificationclick", event => {
  event.notification.close();
  const entry = event.notification.data?.entry;
  event.waitUntil(clients.matchAll({ type: "window", includeUncontrolled: true }).then(async open => {
    if (open.length) {
      await open[0].focus();
      open[0].postMessage({ entry });
    } else {
      await clients.openWindow(entry ? "./?entry=" + entry : "./");
    }
  }));
});
// use the new version straight away
self.addEventListener("install", () => self.skipWaiting());
