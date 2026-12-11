/* Offline PWA. Kein Tracking, kein Push, keine Server-Standortübermittlung. */
const VERSION='kroatien2027-cache-final-204h-20261211a';
const CORE=['./','./index.html','./styles.css','./data.js','./bonus-audio.js','./editorial-master.js','./story-audio.js','./app.js','./walking-guide.js','./katrin-audio.js','./katrin-player.js','./amala-offline.js','./final-update.js','./tour-update.js','./extras-data.js','./tour5.js','./packliste.js','./packliste-app.js','./assets/tour-t5.jpg','./fotos.js','./fotos/novistadt-0-1.jpg','./fotos/novistadt-0-2.jpg','./fotos/novistadt-0-3.jpg','./fotos/novistadt-1-1.jpg','./fotos/novistadt-1-2.jpg','./fotos/novistadt-2-1.jpg','./fotos/novistadt-2-2.jpg','./fotos/novistadt-2-3.jpg','./fotos/novistadt-3-1.jpg','./fotos/novihafen-0-1.jpg','./fotos/novihafen-1-1.jpg','./fotos/novihafen-1-2.jpg','./fotos/novihafen-1-3.jpg','./fotos/novilisanj-0-1.jpg','./fotos/novilisanj-0-2.jpg','./fotos/novilisanj-0-3.jpg','./fotos/novilisanj-1-1.jpg','./fotos/novilisanj-1-2.jpg','./fotos/novilisanj-1-3.jpg','./fotos/novilisanj-5-1.jpg','./fotos/novilisanj-5-2.jpg','./fotos/senj-0-1.jpg','./fotos/senj-0-2.jpg','./fotos/senj-1-1.jpg','./fotos/senj-1-2.jpg','./fotos/senj-2-1.jpg','./fotos/nehaj-0-1.jpg','./fotos/nehaj-0-2.jpg','./fotos/nehaj-0-3.jpg','./fotos/senj-3-1.jpg','./fotos/senj-3-2.jpg','./fotos/senj-3-3.jpg','./fotos/senj-4-1.jpg','./fotos/senj-4-2.jpg','./fotos/senj-4-3.jpg','./fotos/nehaj-1-1.jpg','./fotos/nehaj-1-2.jpg','./fotos/nehaj-1-3.jpg','./fotos/nehaj-4-1.jpg','./fotos/nehaj-4-2.jpg','./fotos/nehaj-3-1.jpg','./fotos/nehaj-3-2.jpg','./fotos/nehaj-3-3.jpg','./fotos/ledenice-0-1.jpg','./fotos/ledenice-2-1.jpg','./fotos/ledenice-2-2.jpg','./fotos/gradina-1-1.jpg','./fotos/gradina-1-2.jpg','./fotos/gradina-1-3.jpg','./fotos/gradina-4-1.jpg','./fotos/gradina-4-2.jpg','./fotos/gradina-4-3.jpg','./fotos/gradina-2-1.jpg','./fotos/svetijuraj-0-1.jpg','./fotos/svetijuraj-0-2.jpg','./fotos/svetijuraj-0-3.jpg','./fotos/motelvratnik-0-1.jpg','./fotos/motelvratnik-0-2.jpg','./fotos/motelvratnik-0-3.jpg','./fotos/motelvratnik-1-1.jpg','./fotos/utvrdavratnik-0-1.jpg','./fotos/utvrdavratnik-0-2.jpg','./fotos/bribir-0-1.jpg','./fotos/bribir-2-1.jpg','./fotos/bribir-1-1.jpg','./fotos/drivenik-0-1.jpg','./fotos/drivenik-1-1.jpg','./fotos/drivenik-1-2.jpg','./fotos/drivenik-2-1.jpg','./fotos/drivenik-3-1.jpg','./fotos/drivenik-3-2.jpg','./fotos/grizane-0-1.jpg','./fotos/grizane-0-2.jpg','./fotos/grizane-0-3.jpg','./fotos/grizane-1-1.jpg','./fotos/grizane-1-2.jpg','./fotos/grobnik-0-1.jpg','./fotos/grobnik-0-2.jpg','./fotos/grobnik-0-3.jpg','./fotos/grobnik-3-1.jpg','./fotos/grobnik-1-1.jpg','./fotos/grobnik-4-1.jpg','./fotos/grobnik-4-2.jpg','./fotos/haludovo-0-1.jpg','./fotos/haludovo-0-2.jpg','./fotos/haludovo-0-3.jpg','./fotos/haludovo-1-1.jpg','./fotos/haludovo-2-1.jpg','./fotos/haludovo-2-2.jpg','./fotos/haludovo-3-1.jpg','./fotos/haludovo-3-2.jpg','./manifest.webmanifest','./assets/gradina-illustration.jpg','./assets/grizane-illustration.jpg','./assets/motelvratnik-illustration.jpg','./assets/novihafen-illustration.jpg','./assets/novilisanj-illustration.jpg','./assets/novistadt-illustration.jpg','./assets/svetijuraj-illustration.jpg','./assets/tour-t1.jpg','./assets/tour-t2.jpg','./assets/tour-t3.jpg','./assets/tour-t4.jpg','./assets/utvrdavratnik-illustration.jpg','./assets/icon.svg','./assets/icon-192.png','./assets/icon-512.png','./assets/hero-illustration.jpg','./assets/senj-illustration.jpg','./assets/nehaj-illustration.jpg','./assets/ledenice-illustration.jpg','./assets/bribir-illustration.jpg','./assets/drivenik-illustration.jpg','./assets/grobnik-illustration.jpg','./assets/haludovo-illustration.jpg','./assets/sea-illustration.jpg'];
self.addEventListener('install',event=>{event.waitUntil(caches.open(VERSION).then(cache=>cache.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('kroatien2027-cache-')&&k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',event=>{
 const request=event.request;if(request.method!=='GET')return;
 const url=new URL(request.url);if(url.origin!==self.location.origin)return; if(url.pathname.endsWith('/termine.json'))return; // Externe Bilder/Maps nicht als offline garantiert.
 // Safari-Audio verlangt häufig HTTP-Teilbereiche (Range: bytes=...).
 // Bei offline gespeicherten vollständigen MP3s selbst korrekte 206-Antworten liefern.
 if(url.pathname.toLowerCase().endsWith('.mp3')){
  event.respondWith((async()=>{
   const cache=await caches.open(VERSION);
   const cached=await cache.match(url.href);
   const requestedRange=request.headers.get('range');
   if(cached&&requestedRange){
    const match=/^bytes=(\d*)-(\d*)$/.exec(requestedRange.trim());
    if(match){
     const full=await cached.blob();
     const length=full.size;
     let start=match[1]?Number(match[1]):0;
     let end=match[2]?Number(match[2]):length-1;
     if(!match[1]&&match[2]){const last=Number(match[2]);start=Math.max(0,length-last);end=length-1;}
     if(Number.isSafeInteger(start)&&Number.isSafeInteger(end)&&start>=0&&start<length&&end>=start){
      end=Math.min(end,length-1);
      return new Response(full.slice(start,end+1,'audio/mpeg'),{status:206,headers:{'Content-Type':'audio/mpeg','Accept-Ranges':'bytes','Content-Range':`bytes ${start}-${end}/${length}`,'Content-Length':String(end-start+1)}});
     }
     return new Response('',{status:416,headers:{'Content-Range':`bytes */${length}`}});
    }
   }
   if(cached)return cached;
   try{const response=await fetch(request);if(!requestedRange&&response.ok&&response.status===200)cache.put(url.href,response.clone());return response;}catch{return Response.error();}
  })());return;
 }
 if(request.mode==='navigate'){event.respondWith((async()=>{try{const resp=await fetch(request);if(resp.ok){try{await (await caches.open(VERSION)).put('./index.html',resp.clone())}catch{}}return resp}catch{return await caches.match('./index.html')||Response.error()}})());return}
 event.respondWith(caches.match(request).then(cached=>cached||fetch(request).then(resp=>{if(resp.ok)caches.open(VERSION).then(cache=>cache.put(request,resp.clone()));return resp})))
});
