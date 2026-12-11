/* Packliste – Anbindung an die Reiseführer-App (Seite "pack", Adresse #packliste, Karte auf der Startseite). */
(function(){
if(typeof PackApp!=='function'||typeof render!=='function')return;
/* Reise-Einstellungen: Startort fürs Wetter, Abreisetag, Speicher-Name */
const PACK_DEFAULT={key:'kroatien2027-packliste',place:{n:'Novi Vinodolski',c:'Kroatien',lat:45.13,lon:14.79},climate:{place:'Novi Vinodolski',m:'adria'},defaultStart:'2027-08-08'};
const cfg=Object.assign({},PACK_DEFAULT,window.PACK_CONFIG||{});
if(!cfg.defaultStart)delete cfg.defaultStart;
const st=document.createElement('style');
st.textContent='.pk-page .pk{color-scheme:light;--pk-top:70px;--pk-bot:calc(80px + env(safe-area-inset-bottom,0px))}.pk-page{max-width:720px;margin:auto}.pack-card{cursor:pointer;margin:14px 0}.pack-card .player-row{display:flex;justify-content:space-between;gap:12px;align-items:center;margin-top:6px}.pack-card .player-text{min-width:0}.pack-card .player-text strong{display:block;font-size:1.1rem}.pack-card .player-text small{display:block;color:var(--muted,#637b7e);font-size:.86rem;line-height:1.35}';
document.head.appendChild(st);
const _render=render;
render=function(){
 if(state.page==='pack'){
  const c=document.getElementById('content');if(!c)return;
  c.innerHTML='<div class="page pk-page"><div class="page-header"><div class="eyebrow">Für jede Reise</div><h1>Packliste</h1></div><div id="pk-root"></div></div>';
  PackApp(document.getElementById('pk-root'),cfg);
  document.querySelectorAll('.tabbar [data-tab]').forEach(b=>b.classList.remove('active'));
  try{updateDock();updateNetwork()}catch(e){}
  return;
 }
 _render();
};
const _go=go;
go=function(page,id,scroll){
 /* nur beim Laden oder Vor/Zurück (Aufruf aus fromHash mit scroll=false) auf der Packliste bleiben */
 if(page==='home'&&scroll===false&&location.hash==='#packliste')page='pack';
 if(page==='pack'){
  state.page='pack';state.place=null;state.tour=null;
  if(location.hash!=='#packliste'){try{history.pushState({},'','#packliste')}catch(e){}}
  render();window.scrollTo({top:0,behavior:'instant'});return;
 }
 return _go.apply(this,arguments);
};
const _home=renderHome;
renderHome=function(){
 const html=_home();
 const card='<div class="today-card pack-card" data-action="tab" data-value="pack"><div class="eyebrow">Vor der Reise</div><div class="player-row"><div class="player-text"><strong>Packliste</strong><small>Abhaken, Wetter am Reiseziel, Gewicht und Rückreise-Abgleich</small></div><button type="button" class="btn primary small" data-action="tab" data-value="pack">Öffnen</button></div></div>';
 let i=html.indexOf('<div class="today-card player-card"');if(i<0)i=html.indexOf('<div class="home-tools"');
 return i>=0?html.slice(0,i)+card+html.slice(i):html+card;
};
const fromPackHash=()=>{if(location.hash==='#packliste'&&state.page!=='pack')go('pack')};
window.addEventListener('popstate',fromPackHash);window.addEventListener('hashchange',fromPackHash);
if(location.hash==='#packliste'||window.__startHash==='#packliste'){try{history.replaceState({},'','#packliste')}catch(e){}go('pack')}else if(state.page==='home'){try{render()}catch(e){}}
})();
