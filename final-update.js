/* Finale Verbesserungen: nur Amala-MP3, SVG-Player, Hörposition, Unterwegs-Modus, Parkplatz, Lockscreen. */
(function(){
'use strict';
const POS_KEY='kroatien2027-hoerposition';
const PARK_KEY='kroatien2027-parkplatz';
const lsGet=(k,d)=>{try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch{return d}};
const lsSet=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const $=s=>document.querySelector(s);
const ICON={
 prev:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5v14M19 5v14l-10-7z" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg>',
 next:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 5v14M5 5v14l10-7z" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg>',
 play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>',
 pause:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor"/></svg>',
 stop:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="1.5" fill="currentColor"/></svg>',
 back15:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5a8 8 0 1 1-7.5 5.2M12 5V1.5L8 5l4 3.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><text x="12" y="16.2" font-size="7.5" font-weight="700" text-anchor="middle" fill="currentColor">15</text></svg>',
 fwd15:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5a8 8 0 1 0 7.5 5.2M12 5V1.5L16 5l-4 3.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><text x="12" y="16.2" font-size="7.5" font-weight="700" text-anchor="middle" fill="currentColor">15</text></svg>',
 gear:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 8.6a3.4 3.4 0 1 0 0 6.8 3.4 3.4 0 0 0 0-6.8z" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M10.4 2.8h3.2l.5 2.4c.6.2 1.1.5 1.6.9l2.3-.8 1.6 2.8-1.8 1.6c.1.6.1 1.2 0 1.8l1.8 1.6-1.6 2.8-2.3-.8c-.5.4-1 .7-1.6.9l-.5 2.4h-3.2l-.5-2.4c-.6-.2-1.1-.5-1.6-.9l-2.3.8-1.6-2.8 1.8-1.6a5.600 5.600 0 0 1 0-1.8L4.400 8.100 6 5.300l2.300.8c.5-.4 1-.7 1.600-.9z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>'
};
const fmt=s=>{if(!Number.isFinite(s)||s<0)s=0;s=Math.floor(s);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const hasMp3=(place,idx,type)=>{try{return !!KATRIN_MP3[type+':'+place+':'+idx]?.url}catch{return false}};

/* ---------- Zahnrad im Kopf ---------- */
function setGear(){const b=$('.icon-btn[data-action="settings"]');if(b)b.innerHTML=ICON.gear}

/* ---------- Schlüssel für Vor-Ort-Stationen ---------- */
katrinTrackKey=function(){
 if(!player.place)return null;
 if(player.walkStepId){const [pl,ix]=player.walkStepId.split(':');return 'walk:'+pl+':'+ix}
 const p=byId(player.place);if(!p)return null;
 if(player.index<p.audio.length)return 'main:'+player.place+':'+player.index;
 return 'spot:'+player.place+':'+(player.index-p.audio.length);
};

/* ---------- Nur Amala: keine Browser-/Computerstimme ---------- */
playSegment=function(generation){
 if(katrinStart(generation))return;
 player.active=false;player.paused=false;
 if(typeof walkState!=='undefined'&&walkState.status==='playing')walkState.status='waiting';
 updateDock();
 notice('Für dieses Kapitel liegt noch keine Amala-Aufnahme vor. Du kannst den Text lesen.');
};
walkSpeak=function(){};
try{window.speechSynthesis&&speechSynthesis.cancel()}catch{}

/* ---------- Player ---------- */
updateDock=function(){
 const el=$('#audioDock');document.body.classList.toggle('has-player',!!player.place);
 if(!el)return;
 if(!player.place){el.hidden=true;return}
 const p=byId(player.place),ch=chaptersFor(p)[player.index];
 const title=player.walkStepId?(walkCurrent()?.label):ch?.title;
 const playing=player.active&&!player.paused;
 const a=katrinCurrentAudio,dur=a&&Number.isFinite(a.duration)?a.duration:0,cur=a?a.currentTime:0;
 const keepSeek=el.querySelector('#dockSeek');const dragging=keepSeek&&keepSeek.dataset.drag==='1';
 el.hidden=false;
 el.innerHTML=`<div class="audio-meta"><span class="minititle">${h(p.name)} · ${h(title||'Audioguide')}</span><button class="dock-close" type="button" data-action="hide-player" aria-label="Audioplayer schließen">✕</button></div>
 <div class="seek-row"><span id="dockCur" class="seek-time">${fmt(cur)}</span><input id="dockSeek" type="range" min="0" max="${dur?Math.floor(dur):100}" step="1" value="${Math.floor(cur)}" aria-label="Position im Kapitel"><span id="dockDur" class="seek-time">${dur?fmt(dur):'–:––'}</span></div>
 <div class="audio-controls">
  <button type="button" data-action="audio-prev" aria-label="Vorheriges Kapitel">${ICON.prev}</button>
  <button type="button" data-action="audio-back15" aria-label="15 Sekunden zurück">${ICON.back15}</button>
  <button class="main" type="button" data-action="audio-toggle" aria-label="${playing?'Pause':'Abspielen'}">${playing?ICON.pause:ICON.play}</button>
  <button type="button" data-action="audio-fwd15" aria-label="15 Sekunden vor">${ICON.fwd15}</button>
  <button type="button" data-action="audio-next" aria-label="Nächstes Kapitel">${ICON.next}</button>
 </div>
 <div class="audio-extra"><button type="button" class="stop-btn" data-action="audio-stop" aria-label="Stopp">${ICON.stop}<span>Stopp</span></button>
 <label for="dockSpeed" class="audio-speed-label">Tempo</label><select id="dockSpeed" aria-label="Geschwindigkeit">${[.75,.85,.92,1,1.15,1.3].map(x=>`<option value="${x}" ${x===state.speed?'selected':''}>${x.toLocaleString('de-DE')}×</option>`).join('')}</select></div>`;
 void dragging;
 mediaMeta();
};
katrinSyncProgress=function(){
 const a=katrinCurrentAudio;if(!a)return;
 if(player.total&&Number.isFinite(a.duration)&&a.duration>0)player.spoken=Math.round(player.total*Math.min(1,a.currentTime/a.duration));
 const s=$('#dockSeek');
 if(s){
  if(Number.isFinite(a.duration)&&a.duration>0&&Number(s.max)!==Math.floor(a.duration)){s.max=Math.floor(a.duration);const d=$('#dockDur');if(d)d.textContent=fmt(a.duration)}
  if(s.dataset.drag!=='1')s.value=Math.floor(a.currentTime);
  const c=$('#dockCur');if(c&&s.dataset.drag!=='1')c.textContent=fmt(a.currentTime);
 }
 positionState();
};
function seekBy(sec){const a=katrinCurrentAudio;if(!a){notice('Zum Springen zuerst ein Kapitel starten.');return}
 const d=Number.isFinite(a.duration)?a.duration:Infinity;a.currentTime=Math.max(0,Math.min(d-0.5,a.currentTime+sec));katrinSyncProgress()}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-action]');if(!b)return;
 const act=b.dataset.action;
 if(act==='audio-back15'){e.stopPropagation();seekBy(-15)}
 else if(act==='audio-fwd15'){e.stopPropagation();seekBy(15)}
 else if(act==='onroad-park-save'){e.stopPropagation();parkSave()}
 else if(act==='onroad-park-back'){e.stopPropagation();parkBack()}
 else if(act==='onroad-park-clear'){e.stopPropagation();lsSet(PARK_KEY,null);render()}
 else if(act==='onroad-resume'){e.stopPropagation();resumeLast()}
 else if(act==='offline-tour'){e.stopPropagation();offlineTour(b.dataset.value)}
},true);
document.addEventListener('input',e=>{
 if(e.target.id!=='dockSeek')return;
 e.target.dataset.drag='1';const c=$('#dockCur');if(c)c.textContent=fmt(Number(e.target.value));
});
document.addEventListener('change',e=>{
 if(e.target.id!=='dockSeek')return;
 const a=katrinCurrentAudio;if(a)a.currentTime=Number(e.target.value);
 e.target.dataset.drag='0';katrinSyncProgress();
});

/* ---------- Hörposition merken ---------- */
const posStore=()=>lsGet(POS_KEY,{});
function savePos(){
 const a=katrinCurrentAudio,k=katrinCurrentKey;if(!a||!k||!Number.isFinite(a.currentTime))return;
 if(!(a.duration>0)||a.currentTime<5||a.duration-a.currentTime<5)return;
 const s=posStore();s[k]=Math.floor(a.currentTime);lsSet(POS_KEY,s);
 lsSet(POS_KEY+'-last',{key:k,place:player.place,index:player.index,t:Math.floor(a.currentTime)});
}
function clearPos(k){const s=posStore();delete s[k];lsSet(POS_KEY,s)}
const _start=katrinStart;
katrinStart=function(generation){
 const before=katrinCurrentAudio;
 const ok=_start(generation);
 const a=katrinCurrentAudio;
 if(ok&&a&&a!==before){
  const k=katrinCurrentKey;const want=posStore()[k];
  a.addEventListener('loadedmetadata',()=>{if(want&&a.duration>want+10){a.currentTime=want;notice('Weiter bei '+fmt(want)+'.')}},{once:true});
  a.addEventListener('timeupdate',()=>{if(Math.floor(a.currentTime)%5===0)savePos()});
  a.addEventListener('pause',savePos);
  a.addEventListener('ended',()=>clearPos(k));
  a.addEventListener('play',()=>{updateDock();mediaState()});
  a.addEventListener('pause',()=>{mediaState()});
 }
 return ok;
};
window.addEventListener('pagehide',savePos);
document.addEventListener('visibilitychange',()=>{if(document.hidden)savePos()});
function resumeLast(){
 const l=lsGet(POS_KEY+'-last',null)||state.audioHistory;
 if(!l||!l.place){notice('Es gibt noch nichts zum Fortsetzen. Wähle ein Kapitel.');return}
 selectChapter(l.place,l.index||0,true,false);
}

/* ---------- Media Session (Sperrbildschirm) ---------- */
const MS='mediaSession' in navigator;
function mediaMeta(){
 if(!MS||!player.place)return;
 try{
  const p=byId(player.place),ch=chaptersFor(p)[player.index];
  navigator.mediaSession.metadata=new MediaMetadata({title:(player.walkStepId?walkCurrent()?.label:ch?.title)||'Audioguide',artist:'Amala · '+p.name,album:'Kroatien 2027',artwork:[{src:'assets/icon-192.png',sizes:'192x192',type:'image/png'},{src:'assets/icon-512.png',sizes:'512x512',type:'image/png'}]});
 }catch{}
}
function mediaState(){if(!MS)return;try{const a=katrinCurrentAudio;navigator.mediaSession.playbackState=a?(a.paused?'paused':'playing'):'none'}catch{}}
function positionState(){
 if(!MS)return;const a=katrinCurrentAudio;
 try{if(a&&a.duration>0&&navigator.mediaSession.setPositionState)navigator.mediaSession.setPositionState({duration:a.duration,playbackRate:a.playbackRate||1,position:Math.min(a.currentTime,a.duration)})}catch{}
}
if(MS){
 const set=(n,f)=>{try{navigator.mediaSession.setActionHandler(n,f)}catch{}};
 set('play',()=>{if(katrinCurrentAudio&&katrinCurrentAudio.paused)playPause()});
 set('pause',()=>{if(katrinCurrentAudio&&!katrinCurrentAudio.paused)playPause()});
 set('seekbackward',d=>seekBy(-(d&&d.seekOffset||15)));
 set('seekforward',d=>seekBy(d&&d.seekOffset||15));
 set('previoustrack',()=>stepAudio(-1));
 set('nexttrack',()=>stepAudio(1));
 set('seekto',d=>{if(katrinCurrentAudio&&d&&Number.isFinite(d.seekTime)){katrinCurrentAudio.currentTime=d.seekTime;katrinSyncProgress()}});
 set('stop',()=>audioStop(true));
}

/* ---------- Einstellungen ohne Stimmenwahl ---------- */
const _settings=renderSettings;
renderSettings=function(){
 _settings();
 const root=$('#settingsContent');if(!root)return;
 const v=root.querySelector('.voice-setting');
 if(v)v.outerHTML=`<div class="setting"><div class="eyebrow">Audioguide · Sprecherin</div><h3>Amala</h3><p class="muted" style="font-size:.88rem;margin:5px 0 0">Alle 204 Hörkapitel sind als Amala-Aufnahme in der App. Es wird keine Computerstimme verwendet. Fehlt eine Aufnahme, bleibt der Text zum Lesen.</p></div><div class="setting"><div class="eyebrow">Offline</div><p class="muted" style="font-size:.88rem;margin:5px 0 10px">Speichere die Hörkapitel auf dein iPhone, solange du WLAN hast.</p><div class="actions"><button type="button" class="btn coral" data-action="offline-all">204 MP3s offline speichern</button></div><small id="amala-offline-status"></small></div>`;
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-action="offline-all"]');if(b&&typeof amalaOfflineSave==='function'){e.stopPropagation();amalaOfflineSave()}},true);

/* ---------- Verfügbarkeit + Offline-Kontrolle ---------- */
async function cachedSet(){
 const s=new Set();
 try{if(!('caches' in window))return s;const c=await caches.open(AMALA_OFFLINE_CACHE);for(const r of await c.keys())s.add(new URL(r.url).pathname.split('/').pop())}catch{}
 return s;
}
function urlName(u){return String(u||'').split('/').pop()}
async function decorate(){
 const btns=document.querySelectorAll('.chapter-btn[data-action="play-chapter"]');
 if(btns.length){
  const cached=await cachedSet();
  btns.forEach(b=>{
   if(b.querySelector('.avail'))return;
   const [pid,i]=String(b.dataset.value).split(':');const idx=Number(i);
   const p=byId(pid);if(!p)return;
   const c=chaptersFor(p)[idx];if(!c)return;
   const key=c.spot?'spot:'+pid+':'+(idx-p.audio.length):'main:'+pid+':'+idx;
   const f=KATRIN_MP3[key];
   const tag=document.createElement('span');tag.className='avail';
   if(!f){tag.textContent='Text';tag.classList.add('miss');tag.title='Noch keine Aufnahme'}
   else if(cached.has(urlName(f.url))){tag.textContent='offline';tag.classList.add('off')}
   else{tag.textContent='online';tag.classList.add('on')}
   b.querySelector('.chapter-play')?.before(tag);
  });
 }
 const tp=$('.tour-offline');
 if(tp&&!tp.dataset.done){
  tp.dataset.done='1';
  const ids=tp.dataset.places.split(',').filter(Boolean);
  const files=[];
  ids.forEach(pid=>Object.keys(KATRIN_MP3).forEach(k=>{if(k.split(':')[1]===pid&&!files.includes(KATRIN_MP3[k].url))files.push(KATRIN_MP3[k].url)}));
  const cached=await cachedSet();
  const have=files.filter(u=>cached.has(urlName(u))).length;
  tp.querySelector('.off-count').textContent=files.length?`${have} von ${files.length} Hörkapiteln dieser Tour liegen offline auf dem iPhone.`:'Für diese Tour gibt es keine MP3s.';
  tp.querySelector('.off-bar').style.width=(files.length?have/files.length*100:0)+'%';
  tp.classList.toggle('ok',files.length&&have===files.length);
 }
}
async function offlineTour(tourId){
 const t=tourById(tourId);if(!t)return;
 const st=$('.tour-offline .off-count');const say=s=>{if(st)st.textContent=s};
 if(!('caches' in window)||!window.isSecureContext){say('Offline-Speichern geht nur auf der veröffentlichten https-Seite.');return}
 const ids=routePlaces(t).map(p=>p.id);
 const files=[];ids.forEach(pid=>Object.keys(KATRIN_MP3).forEach(k=>{if(k.split(':')[1]===pid&&!files.includes(KATRIN_MP3[k].url))files.push(KATRIN_MP3[k].url)}));
 try{
  const cache=await caches.open(AMALA_OFFLINE_CACHE);let n=0,fail=0;
  for(const u of files){
   try{if(!(await cache.match(u))){const r=await fetch(u,{cache:'reload'});if(r.ok||r.status===206)await cache.put(u,r.status===206?new Response(await r.blob(),{status:200,headers:r.headers}):r);else fail++}}catch{fail++}
   n++;say(`Speichere … ${n} von ${files.length}`);
  }
  say(fail?`${files.length-fail} gespeichert, ${fail} fehlgeschlagen. Bitte WLAN prüfen und nochmal tippen.`:'Fertig. Diese Tour funktioniert jetzt offline.');
 }catch{say('Speichern fehlgeschlagen.')}
 const tp=$('.tour-offline');if(tp)delete tp.dataset.done;decorate();
}

/* ---------- Tourenseite: Offline-Check einfügen ---------- */
function injectTourOffline(){
 if(state.page!=='tour'||$('.tour-offline'))return;
 const t=tourById(state.tour);if(!t)return;
 const ids=routePlaces(t).map(p=>p.id);
 const box=document.createElement('div');box.className='tour-offline';box.dataset.places=ids.join(',');
 box.innerHTML=`<div class="eyebrow">Offline-Kontrolle</div><p class="off-count">Prüfe …</p><div class="off-track"><div class="off-bar"></div></div><div class="actions"><button type="button" class="btn soft small" data-action="offline-tour" data-value="${attr(t.id)}">Diese Tour offline speichern</button></div>`;
 const c=$('#content .page')||$('#content');
 const h1=c.querySelector('h1');
 const hd=c.querySelector('.tour-head');if(hd)hd.parentNode.insertBefore(box,hd.nextSibling);else if(h1&&h1.parentNode)h1.parentNode.insertBefore(box,h1.nextSibling);else c.prepend(box);
}

/* ---------- Unterwegs-Modus + Parkplatz ---------- */
function mapsUrl(lat,lon,label){
 const ios=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
 return ios?`https://maps.apple.com/?daddr=${lat},${lon}&dirflg=w&q=${encodeURIComponent(label||'Parkplatz')}`:`https://www.google.com/maps/dir/?api=1&destination=${lat},${lon}&travelmode=walking`;
}
function parkSave(){
 if(!navigator.geolocation){notice('Dein Gerät meldet keinen Standort.');return}
 notice('Standort wird bestimmt …');
 navigator.geolocation.getCurrentPosition(pos=>{
  lsSet(PARK_KEY,{lat:pos.coords.latitude,lon:pos.coords.longitude,acc:Math.round(pos.coords.accuracy||0),t:Date.now()});
  notice('Parkplatz gespeichert.');render();
 },err=>{notice(err.code===1?'Standortfreigabe fehlt. Bitte in den iPhone-Einstellungen für Safari erlauben.':'Standort nicht gefunden. Gehe ins Freie und versuche es erneut.')},{enableHighAccuracy:true,timeout:15000,maximumAge:0});
}
function parkBack(){
 const p=lsGet(PARK_KEY,null);if(!p){notice('Noch kein Parkplatz gespeichert.');return}
 window.open(mapsUrl(p.lat,p.lon,'Mein Parkplatz'),'_blank');
}
function renderOnroad(){
 const park=lsGet(PARK_KEY,null);const last=lsGet(POS_KEY+'-last',null);
 let lastTxt='Noch nichts gehört.';
 if(last&&last.place){try{const p=byId(last.place),c=chaptersFor(p)[last.index];lastTxt=`${p.name} · ${c?.title||''}${last.t?' · bei '+fmt(last.t):''}`}catch{}}
 const parkTxt=park?`Gespeichert am ${new Date(park.t).toLocaleString('de-DE',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})}${park.acc?` · Genauigkeit ca. ${park.acc} m`:''}`:'Noch nicht gespeichert.';
 return `<div class="page onroad"><div class="page-header"><div class="eyebrow">Einfach · für unterwegs</div><h1>Unterwegs</h1></div>
 <button type="button" class="big-btn" data-action="onroad-resume"><span class="bb-t">Weiterhören</span><span class="bb-s">${h(lastTxt)}</span></button>
 <button type="button" class="big-btn" data-action="tab" data-value="audio"><span class="bb-t">Alle Hörführungen</span><span class="bb-s">Ort wählen und Kapitel starten</span></button>
 <button type="button" class="big-btn" data-action="tab" data-value="map"><span class="bb-t">Karte und Orte</span><span class="bb-s">Wo bin ich, was ist in der Nähe</span></button>
 <div class="park-box"><div class="eyebrow">Parkplatz</div><p class="muted">${h(parkTxt)}</p>
  <button type="button" class="big-btn coral" data-action="onroad-park-save"><span class="bb-t">Parkplatz hier speichern</span></button>
  ${park?`<button type="button" class="big-btn" data-action="onroad-park-back"><span class="bb-t">Zurück zum Auto</span><span class="bb-s">Öffnet die Karten-App mit Fußweg</span></button><button type="button" class="btn ghost small" data-action="onroad-park-clear">Parkplatz löschen</button>`:''}</div>
 <div class="park-box"><div class="eyebrow">Offline-Status</div><p class="muted" id="onroadOffline">Prüfe …</p></div></div>`;
}
async function onroadStatus(){
 const el=$('#onroadOffline');if(!el)return;
 const total=Object.keys(KATRIN_MP3).length;const c=await cachedSet();
 const n=Object.values(KATRIN_MP3).filter(f=>c.has(urlName(f.url))).length;
 el.textContent=`${n} von ${total} Hörkapiteln liegen offline auf dem iPhone.${navigator.onLine?'':' Du bist gerade offline.'}`;
}
const _render=render;
render=function(){
 if(state.page==='onroad'){
  const c=$('#content');if(c){c.innerHTML=renderOnroad()}
  document.querySelectorAll('.tabbar [data-tab]').forEach(b=>b.classList.remove('active'));
  try{updateDock();updateNetwork()}catch{}
  onroadStatus();return;
 }
 _render();
 injectTourOffline();decorate();
};
const _go=go;
go=function(page,id,scroll){
 if(page==='onroad'){state.page='onroad';state.place=null;state.tour=null;try{history.replaceState(null,'','#onroad')}catch{}render();window.scrollTo(0,0);return}
 return _go(page,id,scroll);
};
if(location.hash==='#onroad'){state.page='onroad'}
function injectHomeButton(){
 if(state.page!=='home'||$('.onroad-entry'))return;
 const c=$('#content .page')||$('#content');if(!c)return;
 const d=document.createElement('div');d.className='onroad-entry';
 d.innerHTML='<button type="button" class="big-btn" data-action="tab" data-value="onroad"><span class="bb-t">Unterwegs-Modus</span><span class="bb-s">Weiterhören · Parkplatz · Navigation</span></button>';
 c.insertBefore(d,c.firstChild.nextSibling||null);
}
const _render2=render;
render=function(){_render2();injectHomeButton()};

/* ---------- Start ---------- */
function boot(){setGear();if(state.page==='onroad')render();else{injectHomeButton();decorate()}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
