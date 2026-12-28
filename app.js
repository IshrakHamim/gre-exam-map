const $=i=>document.getElementById(i), map=$('map'), world=$('world'), side=$('side'), body=$('body');
const phone=matchMedia('(max-width:860px)');
const N={};
(function walk(n,p,d,h){n.p=p;n.lvl=d;n.h=n.hue||h;N[n.id]=n;n.kids?.forEach(k=>walk(k,n,d+1,n.h))})(GRE,null,0,'');
const under=n=>n.kids?n.kids.flatMap(under):[n];
let open=new Set(['gre']), cur='gre', cam={x:0,y:0,k:1}, vis=[], info=false;

/* ---------- questions: parse once, and shuffle word options so letters give nothing away ---------- */
const LET='ABCDEFGHI';
function prep(x,verbal){
  if(x.O)return x;
  if(x.qa)x.cols=[['Quantity A is greater','Quantity B is greater','The two quantities are equal','It cannot be determined']];
  else if(x.o)x.cols=x.o.split(' // ').map(c=>c.split('|'));
  if(!x.cols){x.O=[];return x}
  let i=0;x.O=x.cols.map(c=>c.map(t=>({t,ok:x.a.includes(LET[i++])})));
  if(verbal&&!x.qa){
    let s=[...x.s].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);
    x.O.forEach(c=>{for(let j=c.length-1;j>0;j--){s=(s*1103515245+12345)>>>0;const k=(s>>>8)%(j+1);[c[j],c[k]]=[c[k],c[j]]}});
  }
  x.multi=x.O.length===1&&(x.a.length>1||/all that apply|Choose two/.test(x.s));
  return x;
}
const value=s=>{const m=String(s).replace(/[,\s$%]/g,'').replace('–','-').match(/^(-?[\d.]+)(?:\/([\d.]+))?/);return m?m[1]/(m[2]||1):NaN};

/* ---------- drawing the tree ---------- */
function draw(){
  const box=$('nodes'), had=document.activeElement?.closest?.('.node')?.dataset.id;
  vis=[];(function v(n){vis.push(n);if(open.has(n.id))n.kids?.forEach(v)})(GRE);
  box.innerHTML=vis.map(n=>`<button class="node d${n.lvl} ${n.h} ${n.kids?'br':''} ${n.id===cur?'on':''}" data-id="${n.id}" ${n.kids?`aria-expanded="${open.has(n.id)}"`:''}><b>${n.t}</b>${n.kids?'<span class="tog"></span>':''}</button>`).join('');
  [...box.children].forEach((e,i)=>{vis[i].el=e;vis[i].H=e.offsetHeight;vis[i].W=e.offsetWidth});
  const root=phone.matches?118:150, w=phone.matches?166:212, gap=phone.matches?28:46;
  let y=0;
  (function lay(n){
    n.x=n.lvl?root+gap+(n.lvl-1)*(w+gap):0;
    if(n.kids&&open.has(n.id)){
      n.kids.forEach(lay);const a=n.kids[0],b=n.kids.at(-1);
      n.y=(a.y+a.H/2+b.y+b.H/2)/2-n.H/2;
      y=Math.max(y,n.y+n.H+10);if(n.kids.some(k=>k.kids))y+=8;
    }else{n.y=y;y+=n.H+10}
  })(GRE);
  vis.forEach(n=>{n.el.style.left=n.x+'px';n.el.style.top=n.y+'px'});
  $('wires').innerHTML=vis.filter(n=>n.p).map(n=>{
    const a=n.p,x1=a.x+a.W,y1=a.y+a.H/2,x2=n.x,y2=n.y+n.H/2,m=(x1+x2)/2;
    return `<path style="stroke:var(--${n.h||'n'})" d="M${x1} ${y1}C${m} ${y1} ${m} ${y2} ${x2} ${y2}"/>`}).join('');
  if(had&&N[had].el?.isConnected)N[had].el.focus({preventScroll:true});
}
function look(glide=true){world.classList.toggle('glide',glide);world.style.transform=`translate(${cam.x}px,${cam.y}px) scale(${cam.k})`}
const bounds=a=>({x:Math.min(...a.map(n=>n.x)),y:Math.min(...a.map(n=>n.y)),r:Math.max(...a.map(n=>n.x+n.W)),b:Math.max(...a.map(n=>n.y+n.H))});
const PAD=()=>phone.matches?12:32, FOOT=66;
function fit(min=.6){
  const b=bounds(vis),w=map.clientWidth,h=map.clientHeight-FOOT,p=PAD();
  cam.k=Math.max(min,Math.min(1,(w-2*p)/(b.r-b.x),(h-2*p)/(b.b-b.y)));
  cam.x=Math.max(p,(w-(b.r-b.x)*cam.k)/2)-b.x*cam.k;cam.y=(h-(b.b-b.y)*cam.k)/2-b.y*cam.k;look();
}
/* bring a node, and its children where they fit, into view */
function show(n){
  if(cam.k<.75)cam.k=phone.matches?1:.9;
  const b=bounds(n.kids&&open.has(n.id)?[n,...n.kids]:[n]),me=bounds([n]),p=PAD(),k=cam.k,w=map.clientWidth,h=map.clientHeight-FOOT;
  const ax=(lo,hi,mid,c,size)=>(hi-lo)*k>size-2*p?size/2-mid*k:lo*k+c<p?p-lo*k:hi*k+c>size-p?size-p-hi*k:c;
  cam.x=(b.r-b.x)*k>w-2*p?w-p-b.r*k:ax(b.x,b.r,0,cam.x,w);
  cam.y=ax(b.y,b.b,(me.y+me.b)/2,cam.y,h);look();
}
function zoom(f,cx=map.clientWidth/2,cy=map.clientHeight/2,g=true){
  const k=Math.max(.25,Math.min(1.8,cam.k*f));cam.x=cx-(cx-cam.x)*k/cam.k;cam.y=cy-(cy-cam.y)*k/cam.k;cam.k=k;look(g);
}

/* ---------- details ---------- */
const list=a=>`<ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul>`;
const pdf=(k,p)=>`${PDF[k]}#page=${p}`;
function question(x,i,seen){
  let h=`<div class="qn ${x.multi?'sq':''}" data-q="${i}"><p>Question ${i+1}</p>`;
  if(x.p){h+=`<details class="pas" ${seen.has(x.p)?'':'open'}><summary>Passage${seen.has(x.p)?' (same as above)':''}</summary>${PASS[x.p].map(t=>`<p>${t}</p>`).join('')}</details>`;seen.add(x.p)}
  if(x.s)h+=`<p class="stem">${x.s}</p>`;
  h+=x.fig||'';
  if(x.qa)h+=`<div class="qc"><div><small>Quantity A</small>${x.qa}</div><div><small>Quantity B</small>${x.qb}</div></div>`;
  if(x.O.length){
    if(x.multi&&!/Choose/.test(x.s))h+='<p class="meta">Choose two.</p>';
    h+=`<div class="ops">${x.O.map((c,ci)=>(x.O.length>1?`<h4>Blank (${['i','ii','iii'][ci]})</h4>`:'')+c.map((o,oi)=>`<button class="op" aria-pressed="false" data-c="${ci}" data-o="${oi}"><span>${o.t}</span></button>`).join('')).join('')}</div>`;
    h+=x.multi||x.O.length>1?`<div class="act"><button class="btn" data-check disabled>Check answer</button></div>`:'';
  }else h+=`<form class="act"><input class="num" id="num${i}" aria-label="Your answer" autocomplete="off" inputmode="${x.a.includes('/')?'text':'decimal'}" placeholder="Answer"><button class="btn" data-check>Check answer</button></form>`;
  return h+`<div class="why" role="status"></div></div>`;
}
function result(box,x,right,tried=true){
  box.classList.add('done');box.querySelectorAll('[data-check],.num').forEach(b=>b.disabled=true);
  if(x.O.length)box.querySelectorAll('.op').forEach(b=>{const o=x.O[b.dataset.c][b.dataset.o];if(o.ok)b.classList.add('yes');else if(b.ariaPressed==='true'||b.getAttribute('aria-pressed')==='true')b.classList.add('no')});
  box.querySelector('.why').innerHTML=`<p class="${right?'good':'bad'}">${right?'Correct':'Not quite'}${x.O.length?'':`. The answer is ${x.a}`}</p><p>${x.w}</p><button class="btn lt" data-again>Try again</button>`;
}
function panel(){
  info=false;
  const n=N[cur], path=[];for(let p=n.p;p;p=p.p)path.unshift(p.t);
  side.style.setProperty('--c',n.h?`var(--${n.h})`:'var(--ink)');
  let h=`<h2>${n.t}</h2>`;
  if(n.kids){
    h+=`<p>${n.sum}</p><h3>${n.id==='gre'?'Rules for the whole test':'Rules shared by everything here'}</h3>${list(n.rules)}<h3>Inside</h3>`;
    h+=n.kids.map(k=>`<button class="kid" data-go="${k.id}"><b>${k.t}</b><span class="meta">${k.kids?under(k).length+' topics':''}</span></button>`).join('');
    if(n.id==='gre')h+=`<p class="meta" style="margin-top:18px">Format, rubric and essay topics come from ETS, the company that makes the GRE (checked December 2026). “Real ETS question” cards point to ETS's free Practice Book and give its published answers and pass rates; the explanations are not ETS's. All other questions were written for this map in the style of the test. Anything marked “estimate” is not official. This is a personal study aid, not connected with ETS. GRE is a trademark of ETS.</p>`;
  }else{
    h+=`<p>${n.what}</p>${n.sh?`<p class="meta">${n.sh}</p>`:''}`;
    if(n.levels)h+=`<h3>What each score looks like</h3><dl class="lv">${n.levels.map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl>`;
    if(n.need)h+=`<h3>What to know</h3>${list(n.need)}`;
    if(n.do)h+=`<h3>How to approach it</h3>${list(n.do)}`;
    h+=`<h3>Common trap</h3><p>${n.trap}</p>`;
    if(n.topics)h+=`<div class="sec">Real ETS topics</div>${n.topics.map(([t,k])=>`<div class="top"><p>${t.replace(' Reason: ','<br>Reason: ')}</p><span class="meta">${TASK[k]}</span></div>`).join('')}<a class="btn lt" target="_blank" rel="noopener" href="${PDF.pool}">All 159 topics (ETS PDF)</a>`;
    if(n.qs?.length){const seen=new Set();h+=`<div class="sec">Practice questions</div>${n.qs.map((x,i)=>question(prep(x,n.h!=='q'),i,seen)).join('')}`}
    if(n.real||n.links){
      h+=`<div class="sec">Real ETS questions</div>`;
      h+=(n.real||[]).map(r=>{const[p,c]=BOOK[r.ref],[s,k]=r.ref.split('.');return `<div class="real"><p>${r.gist}</p><p class="meta">ETS Practice Book, section ${s}, question ${k}. ${c}% of test takers got it right.</p><a class="btn" target="_blank" rel="noopener" href="${pdf('book',p)}">Open page ${p}</a><details><summary>Answer and why</summary><p><b>${r.a}</b></p><p>${r.w}</p></details></div>`}).join('');
      h+=(n.links||[]).map(([t,k,p])=>`<div class="real"><p>${t}</p><p class="meta">${k==='math'?'ETS Math Review':'ETS Sample Questions'}, PDF page ${p}</p><a class="btn" target="_blank" rel="noopener" href="${pdf(k,p)}">Open page ${p}</a></div>`).join('');
      if(n.links?.every(l=>l[1]==='math')&&!n.real)h=h.replace('<div class="sec">Real ETS questions</div>','<div class="sec">From ETS</div>');
    }
  }
  body.innerHTML=h;body.scrollTop=0;
  body.dataset.path=path.join(' › ');title();
}
function title(){const o=side.classList.contains('open');$('gt').textContent=o?body.dataset.path:N[cur].t;$('close').textContent=o?'Close':'Details'}
/* exam info shares the panel but is not a topic; closing it brings the current topic back */
function showInfo(){info=true;side.style.setProperty('--c','var(--ink)');body.innerHTML=INFO;body.scrollTop=0;body.dataset.path='About the exam';sheet(true,true);settle(()=>show(N[cur]))}
function sheet(o,full=false){if(!o&&info)panel();side.classList.toggle('open',o);side.classList.toggle('full',o&&full);side.style.height='';title()}
/* the sheet's height animates on phones, so wait for it before centring */
const settle=f=>phone.matches?setTimeout(f,280):f();

body.addEventListener('click',e=>{
  const go=e.target.closest('[data-go]');if(go)return pick(go.dataset.go,{reveal:true,keep:true});
  const box=e.target.closest('.qn');if(!box)return;const i=+box.dataset.q,x=N[cur].qs[i];
  if(e.target.closest('[data-again]')){const t=document.createElement('div');t.innerHTML=question(x,i,new Set(x.p?[x.p]:[]));const d=box.querySelector('.pas'),nw=t.firstElementChild;if(d)nw.querySelector('.pas').replaceWith(d);box.replaceWith(nw);return}
  if(box.classList.contains('done'))return;
  const op=e.target.closest('.op');
  if(op){
    const on=op.getAttribute('aria-pressed')==='true';
    if(!x.multi)box.querySelectorAll(`.op[data-c="${op.dataset.c}"]`).forEach(b=>b.setAttribute('aria-pressed',false));
    op.setAttribute('aria-pressed',x.multi?!on:true);
    if(!x.multi&&x.O.length===1)return result(box,x,x.O[0][op.dataset.o].ok);
    const c=box.querySelectorAll('.op[aria-pressed=true]').length;
    box.querySelector('[data-check]').disabled=x.multi?!c:c<x.O.length;return;
  }
  if(e.target.closest('[data-check]')&&x.O.length)result(box,x,[...box.querySelectorAll('.op')].every(b=>(b.getAttribute('aria-pressed')==='true')===x.O[b.dataset.c][b.dataset.o].ok));
});
body.addEventListener('submit',e=>{e.preventDefault();const box=e.target.closest('.qn'),x=N[cur].qs[+box.dataset.q],i=box.querySelector('.num');
  if(!i.value.trim())return i.focus();i.blur();result(box,x,Math.abs(value(i.value)-value(x.a))<1e-6)});

function pick(id,{toggle=false,reveal=false,keep=false}={}){
  const n=N[id], shut=toggle&&n.kids&&open.has(id);
  if(reveal)for(let p=n.p;p;p=p.p)open.add(p.id);
  if(n.kids){if(shut)(function f(k){open.delete(k.id);k.kids?.forEach(f)})(n);else open.add(id)}
  cur=id;draw();panel();
  if(phone.matches){if(!keep)sheet(!n.kids)}else sheet(true);
  show(n);settle(()=>show(N[cur]));
  try{history.replaceState(null,'','#'+id);localStorage.setItem('gre-at',JSON.stringify([id,[...open]]))}catch{}
}

/* ---------- controls ---------- */
$('info').onclick=()=>info?$('close').click():showInfo();
$('close').onclick=()=>{sheet(!side.classList.contains('open'));settle(()=>show(N[cur]))};
{ /* drag the sheet between its three heights */
  const g=$('grab');let y0=0,h0=0,on=false,mv=false;
  g.addEventListener('pointerdown',e=>{if(!phone.matches||e.target.closest('button'))return;on=true;mv=false;y0=e.clientY;h0=side.offsetHeight;g.setPointerCapture(e.pointerId)});
  g.addEventListener('pointermove',e=>{if(!on)return;const d=y0-e.clientY;if(Math.abs(d)>5&&!mv){mv=true;side.classList.add('dragging','open');title()}
    if(mv)side.style.height=Math.max(66,Math.min(innerHeight-60,h0+d))+'px'});
  const end=e=>{if(!on)return;on=false;side.classList.remove('dragging');
    if(!mv){const o=side.classList.contains('open');sheet(true,o&&!side.classList.contains('full'))}
    else{const h=side.offsetHeight/innerHeight,up=y0-e.clientY>0;sheet(h>(up?.18:.42),h>(up?.6:.8))}
    settle(()=>show(N[cur]))};
  g.addEventListener('pointerup',end);g.addEventListener('pointercancel',end);
}
$('zin').onclick=()=>zoom(1.25);$('zout').onclick=()=>zoom(.8);$('fit').onclick=()=>fit(.12);
$('all').onclick=()=>{Object.values(N).forEach(n=>n.kids&&open.add(n.id));draw();cam.k=.8;show(N[cur])};
$('fold').onclick=()=>{open=new Set(['gre']);cur='gre';sheet(false);draw();panel();settle(()=>fit())};

const find=$('q');
const strip=s=>s.replace(/<[^>]+>/g,'').toLowerCase();
find.oninput=()=>{
  const s=find.value.trim().toLowerCase();if(!s){$('hits').innerHTML='';return}
  const r=Object.values(N).map(n=>{const t=n.t.toLowerCase();return[n,t.startsWith(s)?3:t.includes(s)?2:strip([n.what,n.sum,...(n.need||[]),...(n.rules||[]),...(n.do||[]),n.trap].join(' ')).includes(s)?1:0]}).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]).slice(0,12);
  $('hits').innerHTML=r.map(([n])=>`<button data-id="${n.id}">${n.t}<small>${n.p?n.p.t:''}</small></button>`).join('')+(strip(INFO).includes(s)?'<button data-info>Exam info<small>Format, marks, centres, mocks, fees</small></button>':'')||'<p>No topic matches. Try a shorter word.</p>';
};
$('hits').onclick=e=>{const b=e.target.closest('button');if(b){find.value='';$('hits').innerHTML='';find.blur();'info'in b.dataset?showInfo():pick(b.dataset.id,{reveal:true})}};
find.onkeydown=e=>{if(e.key==='Enter')$('hits').querySelector('button')?.click();if(e.key==='Escape'){find.value='';$('hits').innerHTML=''}};
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#find'))$('hits').innerHTML=''});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&e.target!==find&&side.classList.contains('open')){sheet(false);settle(()=>show(N[cur]))}});

/* drag, pinch and wheel */
const pts=new Map();let moved=0,pinch=0;
map.addEventListener('pointerdown',e=>{if(e.target.closest('#tools')||e.button)return;if(find===document.activeElement)find.blur();pts.set(e.pointerId,[e.clientX,e.clientY]);if(pts.size===1)moved=0;pinch=0});
addEventListener('pointermove',e=>{
  const a=pts.get(e.pointerId);if(!a)return;const dx=e.clientX-a[0],dy=e.clientY-a[1];pts.set(e.pointerId,[e.clientX,e.clientY]);
  moved+=Math.abs(dx)+Math.abs(dy);if(moved>8)map.classList.add('drag');
  if(pts.size===2){const [p,r]=[...pts.values()],d=Math.hypot(p[0]-r[0],p[1]-r[1]),o=map.getBoundingClientRect();
    if(pinch)zoom(d/pinch,(p[0]+r[0])/2-o.left,(p[1]+r[1])/2-o.top,false);pinch=d;
  }else if(moved>8){cam.x+=dx;cam.y+=dy;look(false)}
});
const up=e=>{pts.delete(e.pointerId);pinch=0;if(!pts.size)map.classList.remove('drag')};
addEventListener('pointerup',up);addEventListener('pointercancel',up);
map.addEventListener('click',e=>{const b=e.target.closest('.node');if(!b||(moved>8&&e.detail))return;pick(b.dataset.id,{toggle:true})});
map.addEventListener('wheel',e=>{e.preventDefault();const o=map.getBoundingClientRect();
  if(e.ctrlKey||e.metaKey)zoom(Math.exp(-e.deltaY*.008),e.clientX-o.left,e.clientY-o.top,false);else{cam.x-=e.deltaX;cam.y-=e.deltaY;look(false)}},{passive:false});
map.addEventListener('scroll',()=>{map.scrollTop=map.scrollLeft=0});
document.addEventListener('gesturestart',e=>e.preventDefault());
map.addEventListener('keydown',e=>{
  const b=e.target.closest('.node');if(!b)return;const n=N[b.dataset.id],i=vis.indexOf(n);let t;
  if(e.key==='ArrowDown')t=vis[i+1];else if(e.key==='ArrowUp')t=vis[i-1];else if(e.key==='ArrowLeft')t=n.p;
  else if(e.key==='ArrowRight'&&n.kids){if(!open.has(n.id)){open.add(n.id);draw();show(n)}t=n.kids[0]}else return;
  e.preventDefault();if(t){t.el.focus({preventScroll:true});show(t)}
});
addEventListener('hashchange',()=>{const i=location.hash.slice(1);if(N[i]&&i!==cur)pick(i,{reveal:true})});
let lastW=innerWidth;addEventListener('resize',()=>{if(innerWidth!==lastW){lastW=innerWidth;draw();show(N[cur])}});

/* ---------- start: reopen where you left off ---------- */
{ let at=location.hash.slice(1);
  try{const s=JSON.parse(localStorage.getItem('gre-at'));if(s&&!N[at]){at=s[0];s[1].forEach(i=>N[i]?.kids&&open.add(i))}}catch{}
  if(N[at]&&at!=='gre'){cur=at;for(let p=N[at].p;p;p=p.p)open.add(p.id);draw();panel();sheet(!N[at].kids);show(N[at]);settle(()=>show(N[cur]))}
  else{open=new Set(['gre']);draw();panel();sheet(false);fit()}
  document.fonts?.ready.then(()=>{draw();cur==='gre'?fit():show(N[cur])});
}
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js');
