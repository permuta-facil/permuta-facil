/*
 * PERMUTA FÁCIL — service worker
 * - recebe as notificações push do Firebase (mesmo com o aplicativo fechado)
 * - abre o aplicativo ao tocar na notificação
 * - guarda uma cópia da tela inicial para abrir mesmo com internet ruim
 */
/*
 * Tocar na notificação: abre o aplicativo direto no que foi notificado.
 * Fica ANTES do Firebase para ser este código que decide para onde ir.
 */
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  e.stopImmediatePropagation();
  var dados = e.notification.data || {};
  var fcm = dados.FCM_MSG || {};
  var destino = (fcm.data && fcm.data.destino) || dados.destino || '';
  var escopo = self.registration.scope;
  var url = escopo + (destino ? '?ir=' + encodeURIComponent(destino) : '');
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (lista) {
    for (var i = 0; i < lista.length; i++) {
      var c = lista[i];
      if (c.url.indexOf(escopo) === 0 && 'focus' in c) {
        if (destino) c.postMessage({ pfIr: destino });
        return c.focus();
      }
    }
    return self.clients.openWindow(url);
  }));
});

importScripts('config.js');

var FB_VERSAO = '10.12.2';
var CFG = self.PERMUTA_CONFIG || {};
if (CFG.firebase && CFG.firebase.apiKey) {
  importScripts(
    'https://www.gstatic.com/firebasejs/' + FB_VERSAO + '/firebase-app-compat.js',
    'https://www.gstatic.com/firebasejs/' + FB_VERSAO + '/firebase-messaging-compat.js'
  );
  firebase.initializeApp(CFG.firebase);
  // As mensagens chegam com "notification": o próprio Firebase mostra a notificação em segundo plano.
  firebase.messaging();
}

var CACHE = 'permuta-facil-v2';
var BASICO = ['./', 'index.html', 'config.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(BASICO); }).catch(function () {}));
  self.skipWaiting();
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

// Sempre busca a versão mais nova na internet; usa a cópia guardada só se estiver sem conexão.
self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(
    fetch(req).then(function (r) {
      var copia = r.clone();
      caches.open(CACHE).then(function (c) { c.put(req, copia); }).catch(function () {});
      return r;
    }).catch(function () {
      return caches.match(req).then(function (r) { return r || caches.match('./'); });
    })
  );
});

