// Only fixed metric IDs, a random page nonce and the active section leave the tab after opt-in.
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
#consent{grid-column:1/-1;display:flex;gap:8px;flex-wrap:wrap;align-items:center;border-top:1px solid #4b5149;padding-top:6px;font-size:13px;color:#e5e7de}
#consent[hidden]{display:none}#consent button{padding:6px 11px}#accept{color:#ffac7a}
#history{display:block;color:#ffb88a;margin:12px 0;font-weight:bold}
@media(max-width:980px){#consent{font-size:12px;gap:5px}#consent span{flex:1;min-width:150px}#consent button{padding:7px;font-size:12px}}
</style>
<section class="panel" aria-label="Live portfolio analytics">
<div class="title"><h1>Built with <strong>3 parallel Codex agents</strong></h1><a href="build-replay.html?v=3" aria-label="Replay the Codex build">Replay<span class="long"> the build</span> ↗︎</a></div>
<p class="copy">Your visit is part of the demo. <a href="build-replay.html?v=3">See how I built</a> a tool to measure engagement.</p>
<div class="metrics"><span id="here"></span><div class="counts"><span><b id="time"></b> <small id="state">Live</small></span><span><b id="sections"></b> <small>Sections</small></span><span><b id="actions"></b> <small>Actions</small></span></div></div>
<div class="bar" aria-label="Last 40 active seconds"></div>
<div class="tools"><button data-go="projects">Field notes</button><button data-go="simulator">ERP simulator</button><button data-go="demos">Lab</button><button id="toggle" aria-controls="report" aria-expanded="false">Full report ↓</button></div>
<div id="consent" hidden><span>Share usage counts and your live section to improve this site? No form values.</span><button id="accept">Allow</button><button id="decline">No thanks</button></div>
</section>
<section id="report" aria-label="Your section report" hidden>
<div class="summary"><b>Section report</b><button id="pause">Pause</button><button id="reset">Reset</button></div>
<a id="history" href="build-replay.html?v=3#report">Your tools &amp; site trends →</a><p>Orange marks your current section. Time pauses while this report is open, the tab is hidden or you’re idle for a minute.</p>
<small class="key"><span>Section</span><span>Time</span><span>Uses</span><span>Others</span></small>
<div id="rows"></div>
<label><input id="share" type="checkbox">Share usage counts and my live section</label>
<p id="privacy"></p>
<button id="probe" hidden>Test connection without counting a visit</button><p id="result" role="status"></p>
<a href="build-replay.html?v=3">Inspect the Codex build and tests ↗︎</a>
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
  let controls=Object.create(null),confirmed=new Set();
  let paused=false, trail=[], last=performance.now(), input=last, hit=false;
  function restore(){
   try {
    const saved=JSON.parse(sessionStorage.getItem(storageKey));
    if(saved && Date.now()-saved.at<1800000){
      paused=saved.paused===true;
      for(const k of keys) {
        const v=saved.data[k];
        if(v && Number.isFinite(v.ms) && Number.isSafeInteger(v.uses)) data[k]=v;
      }
      trail=saved.trail.slice(-40);
      controls=Object.create(null);
      confirmed=new Set(Array.isArray(saved.confirmed)?saved.confirmed:[]);
      for(const [key,n] of Object.entries(saved.controls||{})){
        if(/^(?:[il]c[1-9]\d?|row)$/.test(key)&&Number.isSafeInteger(n)&&n>0)controls[key]=n;
      }
    }
   } catch {}
  }
  restore();
  function save(){
    try {sessionStorage.setItem(storageKey,JSON.stringify({at:Date.now(),data,paused,trail,controls,confirmed:[...confirmed],sharing:enabled(),preview:pref==="test"}))}catch{}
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
  // Off by default. Storage, the preview override and choice are scoped to one tab.
  const endpoint='https://ofer-portfolio-insights-f39c.frillyaster64.chatgpt.site';
  const share=$('share'),choice='osm.measure.v1';
  let pref='';
  try{pref=sessionStorage.getItem(choice)||''}catch{}
  const preview=new URLSearchParams(location.search).get('preview');
  if(preview==='1'||preview==='0'){
    pref=preview==='1'?'test':'no';
    try{sessionStorage.setItem(choice,pref)}catch{}
  }
  const blocked=pref==='test'||navigator.globalPrivacyControl===true||navigator.doNotTrack==='1'||location.hostname!=='ofermanom-hub.github.io'||!crypto.randomUUID;
  const id=crypto.randomUUID?.(),page=document.getElementById('hero')?'i':'l';
  share.disabled=blocked;
  $('probe').hidden=pref!=='test'||location.hostname!=='ofermanom-hub.github.io';
  $('probe').onclick=async()=>{
    $('probe').disabled=true;
    $('result').textContent='Checking the collector…';
    try{
      // An empty departure removes a nonexistent temporary ID. No page or activity is counted.
      const response=await fetch(endpoint+'/measure',{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',
        headers:{'Content-Type':'text/plain'},body:JSON.stringify([crypto.randomUUID(),page,'',[]]),signal:AbortSignal.timeout(10000)});
      if(!response.ok||!(await response.json()).others)throw Error();
      $('result').textContent='Connected. No visit recorded.';
    }catch{$('result').textContent='Connection unavailable. No visit recorded.'}
    finally{$('probe').disabled=false}
  };
  share.checked=!blocked&&pref==='yes';
  $('consent').hidden=blocked||!!pref;
  let status='',peers=null,sequence=0,times=new WeakMap(),sent=new Set(),pending=new Set();
  const enabled=()=>share.checked&&!blocked;
  function record(k,used=false){
    if(!enabled()||!active())return;
    const tag=(used?'+':'-')+k;
    if(!sent.has(tag))pending.add(tag);
  }
  function measure(){
    if(!enabled()||!active()){times=new WeakMap();return}
    const now=performance.now();
    for(const el of document.querySelectorAll('[data-meter],#rows button')){
      const k=el.dataset.meter||'row';
      const r=el.getBoundingClientRect();
      let left=Math.max(0,r.left),right=Math.min(innerWidth,r.right);
      let top=Math.max(r.top,el.closest('nav')?host.offsetHeight:offset),bottom=Math.min(innerHeight,r.bottom);
      if(!r.width||!r.height||right<=left||bottom<=top||el.disabled||el.closest('details:not([open])')&&!el.closest('summary')||getComputedStyle(el).visibility==='hidden'||el.checkVisibility?.({opacityProperty:true})===false){times.delete(el);continue}
      for(let p=getComputedStyle(el).position==='fixed'?null:el.parentElement;p;p=p.parentElement){
        const style=getComputedStyle(p);
        if(style.overflowX==='visible'&&style.overflowY==='visible')continue;
        const box=p.getBoundingClientRect(),x=box.left+p.clientLeft,y=box.top+p.clientTop;
        if(style.overflowX!=='visible'){left=Math.max(left,x);right=Math.min(right,x+p.clientWidth)}
        if(style.overflowY!=='visible'){top=Math.max(top,y);bottom=Math.min(bottom,y+p.clientHeight)}
      }
      const area=Math.max(0,right-left)*Math.max(0,bottom-top);
      if(area<Math.min(innerWidth,r.width)*Math.min(innerHeight-offset,r.height)*.5){times.delete(el);continue}
      if(!times.has(el))times.set(el,now);
      if(now-times.get(el)>=1000)record(k);
      if(k[1]==='s'&&now-times.get(el)>=5000)record(k,true);
    }
  }
  let busy=false,again=false;
  async function announce(leave=false){
    if(!enabled()&&!leave)return;
    if(busy&&!leave){again=true;return}
    const area=leave||paused||document.hidden||performance.now()-input>=60000?'':current;
    // Prioritize clicks on navigation. The collector credits exposure on every use.
    const batch=enabled()?[...pending].sort((a,b)=>Number(b[0]==='+')-Number(a[0]==='+')).slice(0,leave?18:6):[];
    const seq=++sequence;busy=true;
    try{
      const res=await fetch(endpoint+'/measure',{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',keepalive:true,headers:{'Content-Type':'text/plain'},body:JSON.stringify([id,page,area,batch]),signal:AbortSignal.timeout(7000)});
      if(!res.ok)throw Error();
      const info=await res.json();
      if(seq!==sequence||!enabled())return;
      for(const tag of batch){pending.delete(tag);sent.add(tag);
        if(tag[0]==='+'){
          if(controls[tag.slice(1)])confirmed.add(tag.slice(1));
          const seen='-'+tag.slice(1);pending.delete(seen);sent.add(seen)}}
      peers=area?info.others:null;
      status=area?'Connected · current counts only.':'Sharing paused.';
      if(pending.size&&area)again=true;
    }catch{peers=null;status='Offline · local activity only. Retrying.'}
    finally{if(seq===sequence){busy=false;if(again){again=false;announce()}paint()}}
  }
  function choose(yes){
    if(blocked)return;
    share.checked=yes;pref=yes?'yes':'no';
    try{sessionStorage.setItem(choice,pref)}catch{}
    $('consent').hidden=true;resize();scan();
    input=performance.now();pending.clear();peers=null;status='';
    if(yes){measure();announce()}else if(sequence)announce(true);
    paint();
  }
  share.onchange=()=>choose(share.checked);
  $('accept').onclick=()=>choose(true);
  $('decline').onclick=()=>choose(false);
  setInterval(measure,500);
  setInterval(()=>{if(enabled()&&!document.hidden&&!paused&&performance.now()-input<65000)announce()},6000);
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

    const max=Math.max(1000,...keys.map(k=>data[k].ms));
    for(const k of keys){
      const r=rows[k],v=data[k];
      r.classList.toggle('on',k===current);
      r.querySelector('i').style.width=(100*v.ms/max)+'%';
      r.children[1].textContent=v.ms?format(v.ms):'—';
      r.children[2].textContent=v.uses;
      r.children[3].textContent=peers?peers[k]||0:'—';
    }
    $('privacy').textContent=blocked?(pref==='test'?'Test mode · excluded from analytics.':'Sharing disabled in this browser.'):(enabled()?(status||'Connecting…')+' Blue counts show other active sessions. Your current section and random page ID expire from live counts after 20 seconds. Opting out stops future collection.':'Private to this tab. Opt in to contribute and see other active sessions.')+' No field contents or filenames. Daily totals cover up to 180 days.';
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
  $('reset').onclick=()=>{Object.assign(data,empty());controls=Object.create(null);confirmed.clear();trail=[];elapsed=0;hit=false;paint();save()};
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
    const item=c.closest('[data-meter],#rows button');
    if(item&&!item.disabled&&active()){
      const k=item.dataset.meter||'row';
      if(/^(?:[il]c[1-9]\d?|row)$/.test(k)){
        controls[k]=(controls[k]||0)+1;
        record(k,true);
        if(enabled())announce();
      }
    }
    action(sectionFor(c)||current);
  },true);
  for(const ev of ['wheel','touchstart','pointerdown','keydown'])document.addEventListener(ev,e=>{
    if(e.target!==host){pin=null;input=performance.now()}
  },{passive:true});
  window.addEventListener('hashchange',()=>{pin=sectionFor(target());scan();paint()});
  window.addEventListener('scroll',()=>{input=performance.now();scan()},{passive:true});
  ui.addEventListener('click',e=>{if(e.target.closest('a'))save()},true);
  window.addEventListener('pageshow',e=>{
    if(!e.persisted)return;
    restore();
    try{pref=sessionStorage.getItem(choice)||''}catch{}
    if((pref==='test')===$('probe').hidden && location.hostname==='ofermanom-hub.github.io'){location.reload();return}
    share.checked=!blocked&&pref==='yes';
    $('consent').hidden=blocked||!!pref;
    if(!enabled())pending.clear();
    last=input=performance.now();scan();paint();
  });
  window.addEventListener('pagehide',()=>{save();if(enabled())announce(true)});
  document.addEventListener('visibilitychange',()=>{last=performance.now();if(!document.hidden)input=last;else save();announce()});
  scan();paint();if(enabled()&&active())announce();setInterval(tick,500);
})();
