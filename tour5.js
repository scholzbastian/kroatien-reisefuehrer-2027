/* Kroatien 2027 – fünf Touren ohne feste Tage, Erledigt-Haken, Extras (Essen, Café, Regen, Feste), Links an den Orten */
(()=>{
'use strict';
const e=s=>h(String(s==null?'':s));
/* ---- Touren-Seite ---- */
window.renderToursPage=function(){
 return `<div class="page"><div class="eyebrow">Fünf Touren · du entscheidest, wann</div><h1>Meine Touren</h1>
 <p class="muted">Jede Tour zeigt die Gesamtzeit mit Fahrt und Mittag. Such dir die passende für den Tag aus und hake sie danach ab.</p>
 <div class="tour-grid">${TRAVEL.tours.map(t=>tourCard(t)).join('')}</div>
 <div class="notice sand"><p>Die Fahrzeiten sind Schätzungen aus den Entfernungen, keine Live-Verkehrsdaten. Im Hochsommer lieber Puffer einplanen.</p></div></div>`;
};
/* ---- Tour-Detail ---- */
window.renderTour=function(id){
 const t=tourById(id)||TRAVEL.tours[0],fixed=t.stops.map(byId);
 return `<div class="page tour-detail"><div class="page-header"><div class="eyebrow">Tour ${t.id.slice(1)}</div><h1>${e(t.name)}</h1><p class="muted">${e(t.subtitle)}</p></div>
 <div class="detail-hero"><img src="assets/tour-${t.id}.jpg" alt="Illustration zur Tour"><div class="detail-hero-text"><span class="pill">${e(t.duration)}</span><h2>${e(t.id==='t4'?t.stops.length+' Orte zu Fuß':t.stops.map(i=>byId(i)?.name).join(' · '))}</h2></div></div>
 <div class="time-box"><strong>${e(t.duration)}</strong><span>${e(t.breakdown)}</span></div>
 <div class="stats"><span class="stat">🚗 ${e(t.drive)}</span><span class="stat">${t.stops.length} ${t.stops.length===1?'Ziel':'Ziele'}</span></div>
 ${doneBox(t.id)}
 <div class="actions tour-primary-actions">${routeSegments(t).map((r,i)=>`<a class="btn ${i===0?'primary':'soft'}" href="${attr(r.url)}" target="_blank" rel="noopener noreferrer">↗ ${e(r.label)}</a>`).join('')}${btn('Alle Ziele auf echter Karte','map-tour',t.id,'ghost')}${btn('Erstes Ziel öffnen','place',t.stops[0],'ghost')}</div>
 ${routeSegments(t).length>1?'<p class="fine">Google Maps begrenzt Zwischenziele im mobilen Browser; deshalb ist die Route in zwei Abschnitte geteilt. Nach Teil 1 Teil 2 öffnen.</p>':''}
 <h2 class="subheading">Ziele in Reihenfolge</h2><div class="two-col">${fixed.map(p=>pCard(p,true)).join('')}</div>
 <details class="content-fold" style="margin-top:22px"><summary>Zeitplan und Fahrzeiten</summary>
 <div class="timeline">${t.schedule.map(([time,desc])=>`<div class="timeline-item"><div class="timeline-time">${e(time)}</div><div class="timeline-desc">${e(desc)}</div></div>`).join('')}</div>
 <p class="fine">Fahrzeiten sind Schätzungen, keine Live-Verkehrsdaten. Bei Stau, besonders an der Krk-Brücke oder Richtung Rijeka, mehr Zeit einplanen.</p></details>
 <div class="actions">${btn('Zur Tourenübersicht','tab','tours','ghost')}</div></div>`;
};
/* ---- Extras ---- */
const CATS=[['essen','Essen'],['cafe','Café · Eis'],['regen','Regen'],['feste','Feste · Märkte'],['schiff','Schiff']];
const INTRO={essen:'Kroatische Lokale rund um Novi. Bewertungen und Preisklasse stammen von Tripadvisor (Stand 05.12.2026). Fast alle Lokale liegen in der mittleren Preisklasse; ein Restaurant ist also nicht automatisch teuer. Ćevapčići, Ražnjići oder Oktopus bitte in der Karte vor Ort suchen.',cafe:'Cafés, Bars und Eisdielen aus deinem Entdeckerkatalog.',regen:'Museen und Indoor-Ziele für Regentage. Fahrzeiten ab Novi, teils geschätzt. Öffnung für August 2027 vorab prüfen.',feste:'Veranstaltungen für August 2027 stehen oft noch nicht fest. Datum prüfen, bevor du planst.',schiff:'Nur bei passendem Wetter und ruhiger See, nicht als Regenprogramm.'};
let exCat='essen';
const TK='kroatien2027-termine';
let TERM=null,TERM_LIVE=false;
try{TERM=JSON.parse(localStorage.getItem(TK))}catch{}
if(!TERM||!TERM.items)TERM=typeof TERMINE_BASE!=='undefined'?TERMINE_BASE:{stand:'',items:{}};
const fmtD=d=>{const m=String(d||'').match(/^(\d{4})-(\d\d)-(\d\d)/);return m?`${m[3]}.${m[2]}.${m[1]}`:''};
function loadTermine(){try{fetch('termine.json?t='+Date.now(),{cache:'no-store'}).then(r=>r.ok?r.json():Promise.reject()).then(j=>{if(j&&j.items){TERM=j;TERM_LIVE=true;try{localStorage.setItem(TK,JSON.stringify(j))}catch{}if(state.page==='discover')render()}}).catch(()=>{})}catch{}}
loadTermine();
function exCard(x){
 return `<article class="card ex-card"><div class="card-pad"><div class="tools-row"><span class="pill">${e(x.grp)}</span>${x.dist?`<span class="pill">🚗 ${e(x.dist)}</span>`:''}</div>
 <h3>${e(x.name)}</h3><p class="fine ex-tag">${e(x.tag)}</p><p>${e(x.text)}</p>
 ${x.rating?`<p class="ex-rating">★ ${e(x.rating)}${x.preis?` · Preis ${e(x.preis)} (mittel)`:''}</p>`:''}${(()=>{const it=TERM.items[x.name];if(!it)return '';const v=[it.termin,it.zeiten,it.note].filter(Boolean).join(' · ');return v?`<p class="ex-term">📅 ${e(v)} <small>(Stand ${e(fmtD(it.stand||TERM.stand))})</small></p>`:''})()}${x.hint?`<p class="fine"><b>Hinweis:</b> ${e(x.hint)}</p>`:''}${x.tel?`<p class="fine">Telefon: <a href="tel:${attr(x.tel.replace(/[^+\d]/g,''))}">${e(x.tel)}</a></p>`:''}
 <div class="link-row">${x.links.map(([a,u])=>`<a class="btn small ghost" href="${attr(u)}" target="_blank" rel="noopener noreferrer">${e(a)}</a>`).join('')}</div></div></article>`;
}
window.renderDiscover=function(){
 const list=(typeof EXTRAS!=='undefined'?EXTRAS:[]).filter(x=>x.cat===exCat);const groups=[...new Set(list.map(x=>x.grp))];
 return `<div class="page"><div class="page-header"><div class="eyebrow">Mehr entdecken</div><h1>Extras</h1><p class="muted">Essen, Café und Eis, Ideen für Regentage, Feste und Schiffsausflüge. Die Links brauchen Internet.</p></div>
 <div class="filter-bar">${CATS.map(([k,n])=>btn(n,'ex-cat',k,exCat===k?'primary small':'ghost small')).join('')}</div>
 <div class="notice sand"><p>${e(INTRO[exCat])}</p></div>
 ${['feste','regen','schiff'].includes(exCat)?`<p class="fine">Termine und Öffnungszeiten: Stand ${e(fmtD(TERM.stand))}. ${TERM_LIVE?'Heute online aktualisiert.':'Die App holt beim Öffnen mit Internet neue Angaben, sobald sie veröffentlicht sind.'}</p>`:''}
 ${groups.map(g=>`<h2 class="subheading">${e(g)}</h2><div class="two-col">${list.filter(x=>x.grp===g).map(exCard).join('')}</div>`).join('')}
 <details class="content-fold" style="margin-top:22px"><summary>Orte in meiner Nähe (GPS)</summary><div class="actions">${btn('◎ GPS-Standort einmalig abfragen','near','','primary')}${btn('Alle Orte auf Karte','tab','map','ghost')}</div><div style="margin:14px 0">${nearbyList()}</div></details></div>`;
};
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-action="ex-cat"]');if(!b)return;exCat=b.dataset.value;render();window.scrollTo({top:0})});

/* ---- Orte: alphabetische Textliste (nur Text und Bilder) ---- */
const NOVI=['novistadt','novihafen','novilisanj'];
let readMode=false,orteSuche='';
function ortRows(){
 const rows=PLACES.filter(p=>!NOVI.includes(p.id)).map(p=>({id:p.id,name:p.name,tour:p.tour,desc:p.label,min:p.min,hay:[p.name,p.label,p.intro,...p.sights.map(s=>s.name)].join(' ')}));
 const n=NOVI.map(byId).filter(Boolean);
 if(n.length)rows.push({id:'novi',name:'Novi Vinodolski',tour:'t4',desc:'Dein Urlaubsort: Altstadt, Hafen und Lišanj mit allen Sehenswürdigkeiten',min:n.reduce((a,p)=>a+p.min,0),hay:'Novi Vinodolski '+n.map(p=>[p.name,p.label,p.intro,...p.sights.map(s=>s.name)].join(' ')).join(' ')});
 return rows.sort((a,b)=>a.name.localeCompare(b.name,'de'));
}
const fmtMin=m=>m>=120?'ca. '+(Math.round(m/6)/10).toString().replace('.',',')+' Std.':`ca. ${m} Min.`;
window.renderPlaces=function(){
 const q=orteSuche.trim().toLowerCase();const rows=ortRows().filter(r=>!q||r.hay.toLowerCase().includes(q));
 return `<div class="page"><div class="page-header"><div class="eyebrow">Nachschlagen</div><h1>Orte</h1><p class="muted">Alle Orte von A bis Z mit Text und Bildern. Gehführung und Audio findest du in der jeweiligen Tour.</p></div>
 <input class="search" id="placeSearch" type="search" placeholder="Ort suchen" value="${attr(orteSuche)}" aria-label="Orte suchen">
 <div class="ort-list">${rows.length?rows.map(r=>`<button type="button" class="ort-row" data-action="place-read" data-value="${attr(r.id)}"><span class="ort-main"><strong>${e(r.name)}</strong><span class="ort-desc">${e(r.desc)}</span></span><span class="ort-side"><span class="tag-t tag-${r.tour}">Tour ${r.tour.slice(1)}</span><small>${e(fmtMin(r.min))}</small></span></button>`).join(''):'<div class="empty">Kein Ort gefunden.</div>'}</div></div>`;
};
function sightBlock(p){return p.sights.map((s,i)=>`<div class="read-sight"><h3><span class="sight-number">${i+1}</span> ${e(s.name)}</h3><p>${e(s.text)}</p><div class="look"><strong>Das erkennst du hier</strong><p>${e(s.look)}</p></div>${sightPhotos(p.id,i)}</div>`).join('')}
function readPlace(id){
 const ids=id==='novi'?NOVI:[id];const ps=ids.map(byId).filter(Boolean);if(!ps.length)return renderPlaces();
 const first=ps[0],multi=ps.length>1,tour=first.tour;
 return `<div class="page place-detail read-view"><div class="backline">${btn('← Orte','tab','places','ghost small')}<span class="tag-t tag-${tour}">Tour ${tour.slice(1)}</span></div>
 <div class="page-header"><div class="eyebrow">${e(tourById(tour).name)}</div><h1>${multi?'Novi Vinodolski':e(first.name)}</h1><p class="muted">${multi?'Dein Urlaubsort in drei Teilen: Altstadt, Hafen und Lišanj.':e(first.label)}</p></div>
 ${ps.map(p=>`${multi?`<h2 class="subheading">${e(p.name)}</h2>`:''}<p class="place-lead">${e(p.intro)}</p><h2 class="subheading">Sehenswürdigkeiten</h2>${sightBlock(p)}<details class="content-fold"><summary>Geschichte${multi?': '+e(p.name):' des Ortes'}</summary><div class="prose">${p.history.map(x=>`<p>${e(x)}</p>`).join('')}</div></details>`).join('')}
 <div class="actions" style="margin-top:20px">${btn('In der Tour öffnen (Gehführung und Audio)','tour',tour,'primary')}${btn('← Zurück zu den Orten','tab','places','ghost')}</div></div>`;
}
const _rp2=renderPlace;
renderPlace=function(id){if(readMode||id==='novi')return readPlace(id);return _rp2(id)};
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-action]');if(!b)return;const a=b.dataset.action;
 if(a==='place-read'){ev.stopImmediatePropagation();ev.preventDefault();readMode=true;go('place',b.dataset.value)}
 else if(a==='place'||a==='tab'||a==='tour'||a==='walk-start'){readMode=false}
},true);
document.addEventListener('input',ev=>{if(ev.target.id==='placeSearch'&&state.page==='places'){orteSuche=ev.target.value;const pos=ev.target.selectionStart;render();const i=document.getElementById('placeSearch');if(i){i.focus();try{i.setSelectionRange(pos,pos)}catch{}}}},true);
try{render()}catch(err){console.warn(err)}
})();
