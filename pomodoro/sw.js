const prefix = 'akhil-pomodoro-'
const cacheName = prefix + 'v4'
const base = self.registration.scope
const assets = ['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','OFL.txt','guide/','afterglow.mp3','dawn-notes.mp3','night-ferry.mp3']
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
    if (cached && key.endsWith('.mp3') && req.headers.has('range')) {
      const match = /^bytes=(\d+)-(\d*)$/.exec(req.headers.get('range'))
      if (!match) return cached
      const audio = await cached.blob()
      const start = Number(match[1])
      const end = Math.min(audio.size-1,match[2] ? Number(match[2]) : audio.size-1)
      if (start>end) return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+audio.size}})
      return new Response(audio.slice(start,end+1),{status:206,headers:{
        'Content-Type':'audio/mpeg','Content-Range':'bytes '+start+'-'+end+'/'+audio.size,
        'Content-Length':String(end-start+1),'Accept-Ranges':'bytes'
      }})
    }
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

let pending = Promise.resolve()
function sessionNotice(deadline,body){
  if(!Number.isSafeInteger(deadline)||!body)return Promise.resolve()
  pending=pending.catch(()=>{}).then(async()=>{
    const cache=await caches.open(cacheName)
    const key=base+'last-session-notice'
    const last=await cache.match(key)
    if(last&&Number(await last.text())===deadline)return
    await self.registration.showNotification('Pomodoro Timer',{
      tag:'pomodoro-end-'+deadline,body,icon:base+'icon-192.png',timestamp:deadline
    })
    await cache.put(key,new Response(String(deadline)))
  })
  return pending
}
self.addEventListener('push',event=>{
  const data=event.data?.json()
  if(data)event.waitUntil(sessionNotice(data.deadline,data.mode===0?
    'Focus complete. Time for a break.':'Break finished. Ready to focus?'))
})
self.addEventListener('message',event=>{
  const data=event.data
  if(event.source?.url.startsWith(base)&&data?.type==='session-end'){
    event.waitUntil(sessionNotice(data.deadline,data.text))
  }
})
