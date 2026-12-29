// Guarda el tablero en el aparato para usarlo sin internet y lo mantiene al día.
// Al abrir pide la última versión; si internet tarda o no hay, usa la copia guardada.
// Con la app abierta, la página pide revisar cada tanto y se recarga sola si hay algo nuevo.
const PREFIJO='tablero-estrellas-',CACHE=PREFIJO+'1',ESPERA=3000;
const ARCHIVOS=['./','manifest.webmanifest','icono-192.png','icono-512.png'];
const pedir=a=>new Request(a,{cache:'reload'});
const inicio=()=>self.registration.scope;
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ARCHIVOS.map(pedir))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith(PREFIJO)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));

// Trae la página. Solo la guarda si es el tablero completo y no es más vieja que la guardada:
// así no la reemplaza la pantalla de ingreso de un wifi ni una copia atrasada del servidor.
async function traer(){
  const r=await fetch(pedir(inicio()));
  if(!r.ok||r.redirected)throw new Error('respuesta');
  const texto=await r.clone().text();
  if(!texto.includes('<script id="logica">')||!texto.trimEnd().endsWith('</html>'))throw new Error('contenido');
  const c=await caches.open(CACHE),g=await c.match(inicio()),fecha=x=>Date.parse(x?.headers.get('last-modified'))||0;
  if(g&&fecha(r)<fecha(g))return{r:g,cambio:false};
  const cambio=!g||await g.text()!==texto;
  if(cambio)await c.put(inicio(),r.clone());
  return{r,cambio}}
async function avisar(){for(const c of await self.clients.matchAll({type:'window',includeUncontrolled:true}))c.postMessage('nueva')}

// La página manda su fecha. Aunque no haya nada nuevo en internet, puede estar más atrasada que la copia guardada.
self.addEventListener('message',e=>{const suya=e.data?.revisar;if(e.data!=='revisar'&&!suya)return;
  e.waitUntil(traer().catch(()=>({cambio:false})).then(async x=>{
    if(x.cambio)return avisar();
    const g=await(await caches.open(CACHE)).match(inicio());
    if(suya&&Date.parse(g?.headers.get('last-modified'))>suya)e.source?.postMessage('nueva')}))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const url=new URL(e.request.url),clave=url.origin+url.pathname;
  if(e.request.mode==='navigate'){
    let tarde=false;
    const red=traer().then(async x=>{if(tarde&&x.cambio)await avisar();return x.r});
    e.waitUntil(red.catch(()=>{}));
    e.respondWith((async()=>{
      const g=await(await caches.open(CACHE)).match(inicio());
      if(!g)return red.catch(()=>fetch(e.request));
      return Promise.race([red.catch(()=>g),new Promise(r=>setTimeout(()=>{tarde=true;r(g)},ESPERA))])})());
    return}
  if(clave===inicio()||!ARCHIVOS.some(a=>new URL(a,inicio()).href===clave))return;
  const nueva=caches.open(CACHE).then(async c=>{const r=await fetch(pedir(clave));if(r.ok)await c.put(clave,r.clone());return r});
  e.waitUntil(nueva.catch(()=>{}));
  e.respondWith(caches.open(CACHE).then(c=>c.match(clave)).then(g=>g||nueva));
});
