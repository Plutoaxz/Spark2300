'use strict';
/* Spark 2300 · Service Worker
 * app shell 预缓存；页面与静态资源网络优先、离线回退缓存；
 * 音频预缓存整文件，并对 Range 请求返回 206 片段，保证离线拖动/跳词。
 */
var VERSION = 'v4';
var CACHE = 'spark2300-' + VERSION;
var BASE = new URL('./', self.location.href).href;
var SHELL = [
  '',
  'index.html',
  'styles.css',
  'app.js',
  'data.js',
  'manifest.webmanifest',
  'icons/icon.svg',
  'icons/icon-maskable.svg',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-192.png',
  'icons/icon-maskable-512.png',
  'audio/d1g1.m4a',
  'audio/d1g2.m4a',
  'audio/d2g1.m4a',
  'audio/d2g2.m4a',
  'audio/d3g1.m4a',
  'audio/d3g2.m4a',
  'audio/d4g1.m4a',
  'audio/d4g2.m4a',
  'audio/d5g1.m4a',
  'audio/d5g2.m4a',
  'audio/d6g1.m4a',
  'audio/d6g2.m4a',
  'audio/d7g1.m4a',
  'audio/d7g2.m4a',
  'audio/d8g1.m4a',
  'audio/d8g2.m4a',
  'audio/d9g1.m4a',
  'audio/d9g2.m4a',
  'audio/d10g1.m4a',
  'audio/d10g2.m4a',
  'audio/d11g1.m4a',
  'audio/d11g2.m4a',
  'audio/d12g1.m4a',
  'audio/d12g2.m4a',
  'audio/d13g1.m4a',
  'audio/d13g2.m4a',
  'audio/d14g1.m4a',
  'audio/d14g2.m4a',
  'audio/d15g1.m4a',
  'audio/d15g2.m4a'
].map(function (p) { return BASE + p; });

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return Promise.all(SHELL.map(function (url) {
        return fetch(url, { cache: 'reload' }).then(function (res) {
          if (res && res.ok) return cache.put(url, res);
        }).catch(function () {});
      }));
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (key) {
        return key.indexOf('spark2300-') === 0 && key !== CACHE;
      }).map(function (key) {
        return caches.delete(key);
      }));
    }).then(function () {
      return self.clients.claim();
    })
  );
});

function networkFirst(request, nav) {
  return fetch(request).then(function (res) {
    if (res && res.status === 200 && res.type !== 'opaque') {
      var copy = res.clone();
      caches.open(CACHE).then(function (cache) {
        return cache.put(request, copy);
      }).catch(function () {});
    }
    return res;
  }).catch(function () {
    return caches.match(request, { ignoreSearch: true }).then(function (cached) {
      if (cached) return cached;
      if (nav) {
        return caches.match(BASE + 'index.html').then(function (c) {
          return c || caches.match(BASE);
        });
      }
      return Response.error();
    });
  });
}

function parseRange(header, total) {
  // 仅处理单段 bytes=start-end；音频播放不会发多段
  var m = /^bytes=(\d*)-(\d*)$/.exec(String(header || '').trim());
  if (!m) return null;
  var start, end;
  if (m[1] === '' && m[2] === '') return null;
  if (m[1] === '') {
    // 后缀范围：最后 N 字节
    var n = parseInt(m[2], 10);
    start = Math.max(0, total - n);
    end = total - 1;
  } else {
    start = parseInt(m[1], 10);
    end = m[2] === '' ? total - 1 : parseInt(m[2], 10);
  }
  if (!isFinite(start) || !isFinite(end) || start > end || start >= total) return null;
  end = Math.min(end, total - 1);
  return { start: start, end: end };
}

async function audioFirst(request, url) {
  var cache = await caches.open(CACHE);
  var cached = await cache.match(url.href, { ignoreSearch: true });
  if (!cached) {
    // 首次遇到未缓存的音频：拉完整文件再按 Range 服务，避免把 206 缓存成整段
    var fetched = await fetch(url.href, { credentials: 'same-origin' }).catch(function () { return null; });
    if (fetched && fetched.status === 200) {
      await cache.put(url.href, fetched.clone()).catch(function () {});
      cached = fetched.clone();
    } else if (fetched) {
      return fetched;
    }
  }
  if (!cached) return Response.error();

  var range = request.headers.get('range');
  if (!range) {
    var headers = new Headers(cached.headers);
    headers.set('Accept-Ranges', 'bytes');
    return new Response(cached.body, {
      status: cached.status, statusText: cached.statusText, headers: headers
    });
  }
  var buf = await cached.arrayBuffer();
  var total = buf.byteLength;
  var r = parseRange(range, total);
  if (!r) {
    return new Response(null, {
      status: 416,
      headers: { 'Content-Range': 'bytes */' + total, 'Accept-Ranges': 'bytes' }
    });
  }
  var body = buf.slice(r.start, r.end + 1);
  var rh = new Headers();
  rh.set('Content-Type', cached.headers.get('Content-Type') || 'audio/mp4');
  rh.set('Accept-Ranges', 'bytes');
  rh.set('Content-Range', 'bytes ' + r.start + '-' + r.end + '/' + total);
  rh.set('Content-Length', String(body.byteLength));
  return new Response(body, { status: 206, statusText: 'Partial Content', headers: rh });
}

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;
  var url;
  try { url = new URL(req.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return;

  if (url.pathname.indexOf('/audio/') !== -1 || req.destination === 'audio') {
    event.respondWith(audioFirst(req, url));
    return;
  }
  if (req.mode === 'navigate') {
    event.respondWith(networkFirst(req, true));
    return;
  }
  event.respondWith(networkFirst(req, false));
});
