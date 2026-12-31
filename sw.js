// Keeps a copy of Blox on the phone so it plays offline.
// The game page is fetched fresh when online; if you change any other file, raise the number below.
const CACHE='blox-1';
const FILES=["./", "index.html", "three.min.js", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "barlow-latin-500-normal.woff2", "barlow-latin-600-normal.woff2", "barlow-latin-700-normal.woff2", "oxanium-latin-600-normal.woff2", "oxanium-latin-700-normal.woff2", "oxanium-latin-800-normal.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('blox-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 if(r.mode==='navigate')e.respondWith(fetch(r).then(a=>{if(a.ok){const b=a.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put('./',b)))}return a}).catch(()=>caches.match('./')));
 else e.respondWith(caches.match(r).then(a=>a||fetch(r)))});
