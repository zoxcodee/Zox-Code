/* Zox Code • Service Worker — recebe as notificações push e mostra no celular/PC, mesmo com o site fechado. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });

self.addEventListener('push', function (e) {
  var d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = { title: 'Zox Code', body: e.data ? e.data.text() : '' }; }
  var venda = d.topic === 'vendas';
  e.waitUntil(self.registration.showNotification(d.title || 'Zox Code', {
    body: d.body || '',
    icon: 'icon-192.png',
    badge: 'badge-96.png',
    tag: d.tag || undefined,          // mesmo pedido/ticket não empilha várias vezes
    renotify: !!d.tag,                // mas ainda toca/vibra quando chega algo novo nele
    vibrate: venda ? [200, 100, 200, 100, 400] : [150, 80, 150],
    requireInteraction: venda,        // venda fica na tela até você ver (no PC)
    timestamp: Date.now(),
    data: { url: d.url || 'zoxcode.html' }
  }));
});

self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  var alvo = new URL((e.notification.data && e.notification.data.url) || 'zoxcode.html', self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
    for (var i = 0; i < list.length; i++) {
      if (list[i].url.split('#')[0] === alvo.split('#')[0] && 'focus' in list[i]) return list[i].focus();
    }
    return self.clients.openWindow(alvo);
  }));
});
