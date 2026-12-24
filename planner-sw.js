/* Fresh Planner · the reminder notifications on a phone (planner-remind.js registers this for planner.html only).
   A phone's browser lets only a service worker show a notification. That is all this file does: it has no fetch
   handler and keeps no cache, so pages load exactly as they did without it. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));
// a tap on the notification brings the Planner to the front, or opens it
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((tabs) => {
    const tab = tabs.find((t) => /\/planner\.html/.test(t.url));
    return tab ? tab.focus() : self.clients.openWindow('planner.html');
  }));
});
