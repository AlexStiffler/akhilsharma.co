const prefix = 'akhil-pomodoro-'
const cacheName = prefix + 'v2'
const base = self.registration.scope
const assets = ['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','OFL.txt']
  .map(path => new URL(path, base).href)

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName)
    await cache.addAll(assets.map(url => new Request(url, {cache:'reload'})))
    await self.skipWaiting()
  })())
})
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith(prefix) && key !== cacheName) await caches.delete(key)
    }
    await self.clients.claim()
  })())
})
self.addEventListener('fetch', event => {
  const req = event.request
  if (req.method !== 'GET' || !req.url.startsWith(base)) return
  const url = new URL(req.url)
  url.search = ''
  const key = url.href === base + 'index.html' ? base : url.href
  if (!assets.includes(key)) return
  event.respondWith((async () => {
    const cache = await caches.open(cacheName)
    const cached = await cache.match(key)
    if (cached && (key !== base || !self.navigator.onLine)) return cached
    try {
      const response = await fetch(req)
      if (response.ok && !response.redirected) {
        try { await cache.put(key, response.clone()) } catch {}
        return response
      }
      return cached || response
    } catch (error) {
      if (cached) return cached
      throw error
    }
  })())
})

self.addEventListener('notificationclick', event => {
  event.notification.close()
  event.waitUntil((async () => {
    const pages = await self.clients.matchAll({type:'window',includeUncontrolled:true})
    const page = pages.find(client => client.url.startsWith(base))
    if (page) {
      await page.focus()
      page.postMessage('open-timer')
    } else {
      await self.clients.openWindow(base + '#timer')
    }
  })())
})
