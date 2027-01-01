// Current-tab analytics. No URL, field content or visitor history is sent to a server.
(() => {
  'use strict';
  const host = document.createElement('div');
  host.id = 'live-portfolio';
  const ui = host.attachShadow({mode:'open'});
  ui.innerHTML = `
<style>
:host{all:initial;display:block;position:sticky;top:0;z-index:1800;background:#141715;color:#fffaf1;font:14px/1.35 Arial,sans-serif}
*{box-sizing:border-box}
button,a{font:inherit;color:inherit;cursor:pointer}
a{color:#ffad7a;text-underline-offset:3px}
button{background:transparent;border:1px solid #72796f;border-radius:30px;padding:7px 11px;font-size:13px;font-weight:600}
button:hover,button[aria-pressed=true]{color:#ffac7a;border-color:#ff9959;background:#38241b}
:focus-visible{outline:3px solid #ffae70;outline-offset:2px}
.panel{padding:11px 2.6vw;display:grid;grid-template-columns:1fr auto;gap:8px 24px;align-items:center}
.title,.metrics,.tools,.bar,.summary,.counts{display:flex;align-items:center;gap:9px}
.title{gap:17px}.title a{font-weight:bold}
h1{font:700 clamp(19px,1.7vw,26px)/1.12 Arial,sans-serif;letter-spacing:-.045em;margin:0}
strong,#here{color:#ff9c61}#here{font-weight:bold}
p{margin:0}.copy{text-wrap:balance;font-size:14px;color:#e3e4dd;grid-row:2}
.metrics{grid-row:3;gap:18px}.counts{gap:14px}
small{font:bold 10px/1.3 monospace;text-transform:uppercase;letter-spacing:.03em;color:#d9ded6}
b{font-variant-numeric:tabular-nums;font-size:18px}
.bar{grid-column:2;grid-row:1/3;gap:3px;align-items:end;height:18px}
.bar i{height:4px;flex:1;background:#515952;border-radius:2px}
.bar .past{height:8px;background:#8f9e93}.bar .current{height:10px;background:#ff8946}.bar .action{height:16px;background:#ffdaa6}
.tools{grid-row:3;justify-content:space-between;gap:5px}
#toggle{background:#ff9c61;border-color:#ff9c61;color:#151713}
#report{max-height:calc(100dvh - var(--bar-height,150px) - 8px);overflow:auto;overscroll-behavior:contain;position:absolute;right:0;top:100%;width:min(100%,410px);padding:16px 20px 24px;background:#1b1e1b;box-shadow:0 12px 20px #0003}
.summary{justify-content:space-between;margin-bottom:10px}
.summary b{letter-spacing:-.03em}.summary button{border-radius:5px}
#rows button,.key{width:100%;display:grid;align-items:center;grid-template-columns:minmax(0,1fr) 52px 46px 42px;gap:4px;text-align:right}
#rows button{border:0;border-bottom:1px solid #454b46;border-radius:0;padding:10px 0;font-size:14px;font-weight:500;font-variant-numeric:tabular-nums}
#rows span:first-child,.key span:first-child{text-align:left}
#rows i{display:block;background:#9da89f;height:3px;margin-top:5px}
#rows .on{color:#ff9c61;font-weight:bold}#rows .on i{background:#ff9c61}
#rows span:last-child,.key span:last-child{color:#9bdffa}
#report p{margin:9px 0 14px;color:#d5d9cf;font-size:13px}
#share{accent-color:#ff985a;margin:18px 6px 0 0}
@media(max-width:980px){
.panel{display:flex;flex-direction:column;align-items:stretch;padding:8px 14px;gap:6px}
.title,.metrics{justify-content:space-between;gap:6px}
.title a{font-size:13px;white-space:nowrap;padding:3px 0}
h1{font-size:clamp(15px,4.3vw,21px)}.long{display:none}
.copy{font-size:13px;line-height:1.25}.counts{gap:9px}.counts b{font-size:16px}small{font-size:9px}
#here{font-size:13px;max-width:40vw}.bar{gap:2px;height:8px}.bar .current,.bar .past{height:6px}.bar .action{height:10px}
.tools button{font-size:12px;padding:8px 9px}
}
@media(max-width:370px){.panel{padding-inline:9px}.tools button{font-size:11px;padding:7px 6px}.counts{gap:6px}#here{font-size:12px;max-width:36vw}.counts b{font-size:14px}.copy{font-size:12px}}
@media(max-height:500px){.bar,.copy{display:none}.panel{gap:3px;padding-block:5px}}
</style>
<section class="panel" aria-label="Live portfolio analytics">
<div class="title"><h1>Built with <strong>3 parallel Codex agents</strong></h1><a href="build-replay.html" aria-label="Replay the Codex build">Replay<span class="long"> the build</span> ↗︎</a></div>
<p class="copy">Your visit is part of the demo. <a href="build-replay.html">See how I built</a> a tool to measure engagement.</p>
<div class="metrics"><span id="here"></span><div class="counts"><span><b id="time"></b> <small id="state">Live</small></span><span><b id="sections"></b> <small>Sections</small></span><span><b id="actions"></b> <small>Actions</small></span></div></div>
<div class="bar" aria-label="Last 40 active seconds"></div>
<div class="tools"><button data-go="projects">Field notes</button><button data-go="simulator">ERP simulator</button><button data-go="demos">Lab</button><button id="toggle" aria-controls="report" aria-expanded="false">Full report ↓</button></div>
</section>
<section id="report" aria-label="Your section report" hidden>
<div class="summary"><b>Section report</b><button id="pause">Pause</button><button id="reset">Reset</button></div>
<p>Orange marks your current section. Time pauses while this report is open, the tab is hidden or you’re idle for a minute.</p>
<small class="key"><span>Section</span><span>Time</span><span>Uses</span><span>Others</span></small>
<div id="rows"></div>
<label><input id="share" type="checkbox">Share my section with other tabs</label>
<p id="privacy"></p>
<a href="build-replay.html">Inspect the Codex build and tests ↗︎</a>
</section>`;
  const $ = id => ui.getElementById(id);
  const names = {hero:'Introduction',projects:'Field notes',simulator:'ERP simulator',about:'How I work',experience:'Experience',skills:'Systems I implement','ai-agents':'Decisions',education:'Education',contact:'Contact',demos:'Integration Lab',code:'Code examples'};
  const keys = Object.keys(names);
  const visible = keys.map(k=>document.getElementById(k)).filter(Boolean);
  if (!visible.length) return;
  const report = $('report'), nav = document.getElementById('main-nav');
  const storageKey = 'osm.portfolio.activity.v1';
  const empty = () => Object.fromEntries(keys.map(k=>[k,{ms:0,uses:0}]));
  const data = empty();
  let paused=false, trail=[], last=performance.now(), input=last, hit=false;
  try {
    const saved=JSON.parse(sessionStorage.getItem(storageKey));
    if(saved && Date.now()-saved.at<1800000){
      paused=saved.paused===true;
      for(const k of keys) {
        const v=saved.data[k];
        if(v && Number.isFinite(v.ms) && Number.isSafeInteger(v.uses)) data[k]=v;
      }
      trail=saved.trail.slice(-40);
    }
  } catch {}
  function save(){
    try {sessionStorage.setItem(storageKey,JSON.stringify({at:Date.now(),data,paused,trail}))}catch{}
  }
  const bars=Array.from({length:40},()=>ui.querySelector('.bar').appendChild(document.createElement('i')));
  const rows={};
  for(const k of keys){
    const row=document.createElement('button');
    row.innerHTML='<span>'+names[k]+'<i></i></span><span></span><span></span><span></span>';
    row.dataset.go=k;
    rows[k]=$('rows').appendChild(row);
  }
  document.body.prepend(host);
  let offset=0;
  function resize(){
    const h=host.offsetHeight;
    host.style.setProperty('--bar-height',h+'px');
    if(nav) nav.style.top=h+'px';
    offset=h+(nav?.offsetHeight||0);
    document.documentElement.style.scrollPaddingTop=offset+'px';
  }
  resize();
  const sizes=new ResizeObserver(resize);
  sizes.observe(host);if(nav)sizes.observe(nav);
  const sectionFor = el=>el?.closest('section[id],footer[id]')?.id;
  const target = ()=>document.getElementById(location.hash.slice(1));
  let pin=sectionFor(target()), current=visible[0].id;
  function scan(){
    const focus=offset+Math.max(0,innerHeight-offset)*.22;
    let best=-1;
    for (const el of visible){
      const r=el.getBoundingClientRect(), amount=Math.min(innerHeight,r.bottom)-Math.max(offset,r.top);
      if(amount<=0)continue;
      if(el.id===pin){current=pin;return}
      const score=amount+(r.top<=focus && r.bottom>focus?innerHeight:0);
      if(score>best){best=score;current=el.id}
    }
    if(scrollY+innerHeight>=document.documentElement.scrollHeight-2)current='contact';
  }
  const format=ms=>Math.floor(ms/60000)+':'+String(Math.floor(ms/1000)%60).padStart(2,'0');
  const active=()=>!paused && report.hidden && !document.hidden && performance.now()-input<60000;
  let channel=null;
  const peers=new Map(), id=crypto.randomUUID?.();
  const share=$('share');
  share.disabled=!id || !('BroadcastChannel' in window);
  function announce(){
    channel?.postMessage({id,area:!paused&&!document.hidden&&performance.now()-input<60000?current:null});
  }
  share.onchange=()=>{
    if(share.checked){
      channel=new BroadcastChannel('osm.enterprise-implementations.presence');
      channel.onmessage=({data:m})=>{
        if(!m || typeof m.id!=='string' || m.id===id)return;
        if(keys.includes(m.area))peers.set(m.id,{area:m.area,at:Date.now()});
        else peers.delete(m.id);
      };
      announce();
    }else{
      channel?.postMessage({id,area:null});channel?.close();channel=null;peers.clear();
    }
    paint();
  };
  setInterval(announce,5000);
  function paint(){
    const total=keys.reduce((s,k)=>s+data[k].ms,0);
    const uses=keys.reduce((s,k)=>s+data[k].uses,0);
    const count=keys.filter(k=>data[k].ms>0||data[k].uses||k===current).length;
    $('here').textContent='● '+names[current];
    $('time').textContent=format(total);
    $('state').textContent=paused?'Paused':!report.hidden?'Time':active()?'Live':'Idle';
    $('pause').textContent=paused?'Resume':'Pause';
    for(const [name,n] of [['sections',count],['actions',uses]]){
      $(name).textContent=n;
      $(name).nextElementSibling.textContent=n===1?name.slice(0,-1):name;
    }
    bars.forEach((b,i)=>{
      const v=trail[i];
      b.className=!v?'':v.hit?'action':v.area===current?'current':'past';
      b.title=v?names[v.area]:'';
    });
    ui.querySelectorAll('.tools [data-go]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.go===current));
    if(report.hidden)return;
    for(const [key,p] of peers)if(Date.now()-p.at>20000)peers.delete(key);
    const max=Math.max(1000,...keys.map(k=>data[k].ms));
    for(const k of keys){
      const r=rows[k],v=data[k];
      r.classList.toggle('on',k===current);
      r.querySelector('i').style.width=(100*v.ms/max)+'%';
      r.children[1].textContent=v.ms?format(v.ms):'—';
      r.children[2].textContent=v.uses;
      r.children[3].textContent=channel?[...peers.values()].filter(p=>p.area===k).length:'—';
    }
    $('privacy').textContent=channel?'Blue counts show other opted-in windows in this browser. Only a temporary ID and the current section are shared.':'Counts stay in this tab. Other tabs in this browser can opt in. No form values are recorded.';
  }
  let elapsed=0;
  function tick(){
    const now=performance.now(),dt=Math.min(1000,now-last);last=now;
    if(active()){
      data[current].ms+=dt;elapsed+=dt;
      if(elapsed>=1000){trail.push({area:current,hit});trail=trail.slice(-40);hit=false;elapsed-=1000}
    }
    scan();paint();
  }
  function toggle(open){
    report.hidden=!open;
    $('toggle').textContent=open?'Close ↑':'Full report ↓';
    $('toggle').setAttribute('aria-expanded',open);
    last=input=performance.now();paint();announce();
  }
  $('toggle').onclick=()=>toggle(report.hidden);
  $('pause').onclick=()=>{paused=!paused;paint();save();announce()};
  $('reset').onclick=()=>{Object.assign(data,empty());trail=[];elapsed=0;hit=false;paint();save()};
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!report.hidden){toggle(false);$('toggle').focus()}});
  function action(k){
    if(paused||!keys.includes(k))return;
    data[k].uses++;hit=true;input=performance.now();paint();
  }
  for(const b of ui.querySelectorAll('[data-go]'))b.onclick=()=>{
    const k=b.dataset.go;
    toggle(false);pin=k;action(k);
    const el=document.getElementById(k);
    if(el){el.scrollIntoView();scan();paint();announce()}
    else location.href=(['demos','code'].includes(k)?'lab.html':'./')+'#'+k;
  };
  for(const evt of ['click','change'])document.addEventListener(evt,e=>{
    if(!e.isTrusted||e.target===host)return;
    if(!report.hidden)toggle(false);
    const c=e.target.closest('button,summary,a,input,textarea,select');
    if(!c||c.matches('input,textarea,select')!==(evt==='change'))return;
    action(sectionFor(c)||current);
  },true);
  for(const ev of ['wheel','touchstart','pointerdown','keydown'])document.addEventListener(ev,e=>{
    if(e.target!==host){pin=null;input=performance.now()}
  },{passive:true});
  window.addEventListener('hashchange',()=>{pin=sectionFor(target());scan();paint()});
  window.addEventListener('scroll',()=>{input=performance.now();scan()},{passive:true});
  window.addEventListener('pagehide',()=>{save();channel?.postMessage({id,area:null})});
  document.addEventListener('visibilitychange',()=>{last=performance.now();if(!document.hidden)input=last;else save();announce()});
  scan();paint();setInterval(tick,500);
})();
