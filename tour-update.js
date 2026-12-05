/* Kroatien 2027 – Update: Touren-Illustrationen, Ziele-Filter, Zuletzt gehört, dauerhaftes GPS */
(()=>{
'use strict';
const LS=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}};
const SV=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const HK='kroatien2027-hoerliste',GK='kroatien2027-gps-an',WK='kroatien2027-bildschirm-an';
const IMG={novistadt:'novistadt',novihafen:'novihafen',novilisanj:'novilisanj',motelvratnik:'motelvratnik',utvrdavratnik:'utvrdavratnik',gradina:'gradina',svetijuraj:'svetijuraj',grizane:'grizane'};
PLACES.forEach(p=>{if(IMG[p.id])p.image=IMG[p.id]});
const WO={gradina:'bei Ledenice',svetijuraj:'bei Senj',motelvratnik:'auf dem Weg nach Senj (Vratnik-Pass)',utvrdavratnik:'auf dem Weg nach Senj (Vratnik-Pass)',grizane:'bei Bribir'};
window.placeTag=p=>{const n=p.tour.slice(1);return p.required?`<span class="tag-t tag-${p.tour}">Tour ${n}</span> Pflichtziel`:`<span class="tag-t tag-${p.tour}">Tour ${n}</span> Optional${WO[p.id]?' · '+h(WO[p.id]):''}`};
window.pinNo=p=>{if(!p.required)return '+';const t=tourById(p.tour);const i=t?t.stops.indexOf(p.id):-1;return i>=0?String(i+1):'●'};
window.drawTourLine=m=>{for(const t of TRAVEL.tours){if(mapFilter!=='all'&&mapFilter!==t.id)continue;const pts=t.stops.map(id=>byId(id)).filter(p=>p&&Number.isFinite(p.lat)).map(p=>[p.lat,p.lon]);if(pts.length>1)L.polyline(pts,{color:colorByTour[t.id],weight:3,opacity:.55,dashArray:'6 8'}).addTo(m)}};
/* ---- Start ---- */
function heroTour(){const td=travelToday();const ts=TRAVEL.tours.slice().sort((a,b)=>(state.dates[a.id]||a.date).localeCompare(state.dates[b.id]||b.date));return ts.find(t=>(state.dates[t.id]||t.date)>=td)||ts[0]}
const _home=renderHome;
renderHome=function(){
 let s=_home();const t=heroTour();
 s=s.replace('assets/senj-illustration.jpg" alt="Mediterrane Reiseillustration der Adriaküste"',`assets/tour-${t.id}.jpg" alt="Illustration: ${attr(t.name)}"`);
 s=s.replace('<p>Burgen · Geschichte · Meerblicke</p>',`<p>${h(t.name)}</p>`);
 s=s.replace('Deine drei Ausflüge','Deine vier Touren').replace(/Drei Ausflüge, ein Rundgang durch Novi und zwei freie Tage/,'Vier Touren in acht Tagen');
 s=s.replace('<div class="three-col">','<div class="tour-grid">');
 s=s.replace('<div class="home-tools">',gpsCard()+'<div class="home-tools">');
 return s;
};
tourCard=function(t){return `<article class="card tour-card"><div class="relative"><img class="card-img" src="assets/tour-${t.id}.jpg" alt="Illustration zur Tour ${attr(t.name)}" loading="lazy"><span class="photo-tag">Illustration</span></div>
 <div class="card-pad tour-pad" style="border-top:5px solid ${colorByTour[t.id]}"><div class="kicker">Tour ${t.id.slice(1)} · ${h(dayLabel(state.dates[t.id]||t.date))}</div>
 <h3>${h(t.name)}</h3><p>${h(t.subtitle)}</p>
 <p class="tour-stops">${t.stops.length>4?t.stops.length+' Stationen zu Fuß':t.stops.map(id=>h(byId(id)?.name)).join(' · ')}</p>
 ${btn('Tour öffnen','tour',t.id,'primary full')}</div></article>`};
/* ---- Zuletzt gehört ---- */
const _sel=selectChapter;
selectChapter=function(id,index,...r){const res=_sel(id,index,...r);try{const p=byId(id),ch=p&&chaptersFor(p)[index];if(ch){let l=(LS(HK)||[]).filter(e=>!(e.place===id&&e.index===index));l.unshift({place:id,index,title:ch.title});SV(HK,l.slice(0,5))}}catch{}return res};
function histList(){let l=LS(HK)||[];if(!l.length&&state.audioHistory){try{const p=byId(state.audioHistory.place),ch=chaptersFor(p)[state.audioHistory.index];l=[{place:p.id,index:state.audioHistory.index,title:ch.title}]}catch{}}return l.filter(e=>byId(e.place))}
const _aud=renderAudioPage;
renderAudioPage=function(){
 let s=_aud();s=s.replace(/<div class="today-card"><div class="eyebrow">Zuletzt gehört<\/div>[\s\S]*?<\/button><\/div>/,'');
 const l=histList();
 const card=l.length?`<div class="today-card hist-card"><div class="eyebrow">Zuletzt gehört · die letzten ${l.length}</div>${l.map((e,i)=>`<div class="compact-destination"><span><strong>${h(e.title)}</strong><small>${h(byId(e.place).name)}</small></span><div>${btn('▶','play-chapter',e.place+':'+e.index,'primary small','aria-label="Abspielen"')}${btn('✕','hist-del',String(i),'ghost small','aria-label="Eintrag löschen"')}</div></div>`).join('')}<div class="actions" style="margin-top:10px">${btn('Liste leeren','hist-reset','','ghost small')}</div></div>`:'';
 return s.replace('<div class="compact-destinations audio-destinations">',card+'<div class="compact-destinations audio-destinations">');
};
function clearLast(){try{localStorage.removeItem('kroatien2027-hoerposition-last')}catch{}state.audioHistory=null;persist()}
/* ---- GPS dauerhaft ---- */
let wake=null,liveMk=null;
const gpsOn=()=>!!LS(GK);
window.gpsCard=()=>`<div class="notice sand gps-card"><strong>📍 Standort</strong>
 <label class="switch-row"><input type="checkbox" id="gpsPersist" ${gpsOn()?'checked':''}> <span>Standort mitlaufen lassen</span></label>
 <label class="switch-row"><input type="checkbox" id="wakePersist" ${LS(WK)?'checked':''}> <span>Bildschirm anlassen</span></label>
 <p class="fine gps-status">${gpsStatus()}</p></div>`;
function gpsStatus(){if(!gpsOn())return 'Aus. Schalte ein, dann zeigt die Karte deinen Punkt laufend und die App meldet Orte in deiner Nähe.';return state.nearby?'✓ Standort läuft. Das iPhone pausiert ihn bei gesperrtem Bildschirm oder wenn du die App wechselst – beim Zurückkommen läuft er von selbst weiter.':'Standort wird gesucht … bitte Freigabe erlauben.'}
function refreshGps(){document.querySelectorAll('.gps-status').forEach(e=>e.textContent=gpsStatus());document.querySelectorAll('#gpsPersist').forEach(e=>e.checked=gpsOn())}
async function lock(){try{if('wakeLock' in navigator&&LS(WK)&&!wake){wake=await navigator.wakeLock.request('screen');wake.addEventListener('release',()=>{wake=null})}}catch{}}
function updateLive(pos){const c=pos.coords;if(!window.L||!leafletMap)return;const ll=[c.latitude,c.longitude];if(liveMk&&liveMk._map===leafletMap)liveMk.setLatLng(ll);else liveMk=L.circleMarker(ll,{radius:8,color:'#fff',weight:3,fillColor:'#e67a49',fillOpacity:1}).addTo(leafletMap).bindTooltip('Dein Standort')}
function onPos(pos){state.nearby=pos;checkClose(pos);if(state.page==='map')updateLive(pos);else if(state.page==='discover')render();refreshGps()}
function startWatch(){if(!navigator.geolocation||!isSecureContext)return false;if(geoWatch!==null)navigator.geolocation.clearWatch(geoWatch);geoWatch=navigator.geolocation.watchPosition(onPos,err=>{if(err.code===1){SV(GK,false);state.gpsEnabled=false;notice('Standort nicht freigegeben.')}refreshGps()},{enableHighAccuracy:true,maximumAge:5000,timeout:30000});state.gpsEnabled=true;return true}
watchGPS=function(yes){if(yes){if(startWatch()){SV(GK,true);notice('Standort läuft mit, bis du ihn ausschaltest.')}else{SV(GK,false);state.gpsEnabled=false;notice('Standort braucht die https-Seite und deine Freigabe.')}}else{if(geoWatch!==null){navigator.geolocation.clearWatch(geoWatch);geoWatch=null}SV(GK,false);state.gpsEnabled=false;notice('Standort ausgeschaltet.')}refreshGps();try{if(state.page==='settings')renderSettings()}catch{}};
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){if(LS(WK))lock();if(gpsOn()&&geoWatch===null)startWatch()}});
if(gpsOn()){state.gpsEnabled=true;try{navigator.permissions.query({name:'geolocation'}).then(r=>{if(r.state==='granted')startWatch();refreshGps()})}catch{}}
if(LS(WK))lock();
/* ---- Bedienung ---- */
document.addEventListener('click',e=>{const t=e.target.closest('[data-action]');if(!t)return;const a=t.dataset.action;
 if(a==='hist-reset'){SV(HK,[]);clearLast();render();notice('Liste geleert.')}
 else if(a==='hist-del'){const l=histList();l.splice(Number(t.dataset.value),1);SV(HK,l);if(!l.length)clearLast();render()}
});
document.addEventListener('change',e=>{const el=e.target;
 if(el.id==='gpsPersist')watchGPS(el.checked);
 if(el.id==='wakePersist'){SV(WK,el.checked);if(el.checked)lock();else if(wake){wake.release();wake=null}notice(el.checked?'Bildschirm bleibt an, solange die App offen ist.':'Bildschirm darf wieder ausgehen.')}
});
const _rp=renderPlace;
renderPlace=function(id){let s=_rp(id);const p=byId(id);if(!p||typeof sightPhotos!=='function')return s;
 const g=p.sights.map((x,i)=>{const f=sightPhotos(p.id,i);return f?`<h3 class="foto-h">${i+1} · ${h(x.name)}</h3>${f}`:''}).join('');
 if(!g)return s;return s.replace('<p class="place-lead">',`<details class="content-fold foto-fold" open><summary>📷 Das siehst du hier (Fotos)</summary>${g}</details><p class="place-lead">`)};
const _rpl=renderPlaces;
function groupedCatalog(){
 return TRAVEL.tours.map(t=>{const all=PLACES.filter(p=>p.tour===t.id);const main=all.filter(p=>p.required),opt=all.filter(p=>!p.required);
  return `<section class="tour-group" style="--tc:${colorByTour[t.id]}"><h2 class="tg-head"><span class="tag-t tag-${t.id}">Tour ${t.id.slice(1)}</span> ${h(t.name)}</h2>
  <p class="tg-sub">In der Tour (${main.length})</p><div class="two-col">${main.map(p=>pCard(p,true)).join('')}</div>
  ${opt.length?`<div class="tg-opt"><p class="tg-sub opt">➕ Zusätzlich, nicht in der Tour (${opt.length}) · nur wenn Zeit und Lust</p><div class="two-col">${opt.map(p=>pCard(p,true)).join('')}</div></div>`:''}</section>`}).join('')}
renderPlaces=function(){let s=_rpl();
 if(state.filter==='all'&&!state.search.trim()){s=s.replace(/<div id="catalog" class="two-col">[\s\S]*<\/div><\/div>$/,'<div id="catalog">'+groupedCatalog()+'</div></div>')}
 return s};
const _pc=pCard;
pCard=function(p,small){let s=_pc(p,small);if(!p.required){s=s.replace('<article class="card place-card','<article class="card place-card extra-card').replace('<div class="relative">','<div class="relative"><span class="extra-badge">➕ Nicht in der Tour</span>')}return s};
const _map=renderMap;
renderMap=function(){return _map().replace('<div id="realMap"',gpsCard()+'<div id="realMap"')};
try{render()}catch(e){console.warn(e)}
})();
