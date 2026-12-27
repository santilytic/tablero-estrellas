// Guarda el tablero en el aparato para usarlo sin internet.
// Abre siempre la copia guardada y busca cambios de fondo: una versión nueva se ve al abrir de nuevo.
const PREFIJO='tablero-estrellas-',CACHE=PREFIJO+'1';
const ARCHIVOS=['./','manifest.webmanifest','icono-192.png','icono-512.png'];
const pedir=a=>new Request(a,{cache:'reload'});
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ARCHIVOS.map(pedir))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith(PREFIJO)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const base=self.registration.scope,url=new URL(e.request.url);
  const clave=e.request.mode==='navigate'?base:url.origin+url.pathname;
  if(!ARCHIVOS.some(a=>new URL(a,base).href===clave))return;
  const nueva=caches.open(CACHE).then(async c=>{const r=await fetch(pedir(clave));if(r.ok)await c.put(clave,r.clone());return r});
  e.waitUntil(nueva.catch(()=>{}));
  e.respondWith(caches.open(CACHE).then(c=>c.match(clave)).then(g=>g||nueva));
});
