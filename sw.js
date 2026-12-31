self.addEventListener("push", event => {
  const data = event.data ? event.data.json() : {};
  event.waitUntil(self.registration.showNotification(data.body || "there is a new entry ♥", {
    icon: "icon.png"
  }));
});
self.addEventListener("notificationclick", event => {
  event.notification.close();
  event.waitUntil(clients.openWindow("./"));
});
// use the new version straight away
self.addEventListener("install", () => self.skipWaiting());
