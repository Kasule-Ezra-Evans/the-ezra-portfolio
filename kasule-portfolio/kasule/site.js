// Page motion: loader, menu, name, marquee, headings, skills, circuit traces.
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const mouse={x:innerWidth*.4,y:innerHeight*.6};
addEventListener('pointermove',e=>{mouse.x=e.clientX;mouse.y=e.clientY},{passive:true});
const inView=(el,cb)=>new IntersectionObserver(es=>cb(es[es.length-1].isIntersecting)).observe(el);
const move=!still&&!!window.gsap&&!!window.ScrollTrigger;
if(move){gsap.registerPlugin(ScrollTrigger);ScrollTrigger.config({ignoreMobileResize:true})}

{ // menu and nav
  const b=$('#mb'),m=$('#menu');
  const set=o=>{b.setAttribute('aria-expanded',o);m.classList.toggle('o',o);b.setAttribute('aria-label',o?'Close menu':'Menu')};
  b.onclick=()=>set(!m.classList.contains('o'));
  $$('a',m).forEach(a=>a.onclick=()=>set(false));
  addEventListener('keydown',e=>{if(e.key==='Escape'&&m.classList.contains('o')){set(false);b.focus()}});
  const s=()=>$('#nav').classList.toggle('s',scrollY>200);addEventListener('scroll',s,{passive:true});s();
}

{ // hero name: every letter has its own width, and each line always fills the column
  const lines=$$('#top .ln').map(el=>{const t=el.textContent;el.innerHTML=[...t].map(c=>`<i>${c===' '?'&nbsp;':c}</i>`).join('');return{el,L:$$('i',el),base:100,amp:0}});
  const setW=(i,w)=>i.style.fontVariationSettings=`"wdth" ${w.toFixed(1)}`;
  const size=l=>l.L.reduce((s,i)=>s+i.getBoundingClientRect().width,0);
  const fit=()=>lines.forEach(l=>{
    l.el.style.fontSize='';const W=l.el.clientWidth;
    l.L.forEach(i=>setW(i,50));let a=size(l);
    if(a>W*.94){const f=parseFloat(getComputedStyle(l.el).fontSize)*W*.94/a;l.el.style.fontSize=f+'px';a=size(l)}
    l.L.forEach(i=>setW(i,150));const z=size(l);
    l.base=Math.max(50,Math.min(150,50+100*(W-a)/(z-a)));l.L.forEach(i=>setW(i,l.base));
    l.c=l.L.map(i=>{const r=i.getBoundingClientRect();return[r.left+r.width/2,r.top+scrollY+r.height/2]});
  });
  fit();document.fonts?.ready.then(fit);addEventListener('resize',fit);
  if(!still){let on=true;inView($('#top'),v=>on=v);
    const tick=t=>{requestAnimationFrame(tick);if(!on)return;
      for(const l of lines){const room=Math.min(l.base-50,150-l.base,34);if(!l.c||room<2)continue;
        const g=l.c.map(([x,y],k)=>Math.exp(-(((x-mouse.x)/170)**2)-(((y-scrollY-mouse.y)/260)**2))*1.5+.35*Math.sin(t/900+k*.9));
        const m=g.reduce((a,b)=>a+b)/g.length;
        l.cur=(l.cur||g.map(()=>0)).map((v,k)=>v+((g[k]-m)*room-v)*.1);
        l.L.forEach((i,k)=>setW(i,Math.max(50,Math.min(150,l.base+l.cur[k]))))}};
    requestAnimationFrame(tick)}
}

{ // rotating role
  const words=['computer vision','offline video search','networks','circuit boards'],r=$('#rot');
  r.innerHTML=words.map((w,i)=>`<span ${i?'aria-hidden="true"':''}>${w}</span>`).join('');
  const S=$$('span',r),fitW=i=>r.style.width=S[i].offsetWidth+parseFloat(getComputedStyle(r).paddingLeft)*2+'px';
  if(move){let k=0;gsap.set(S.slice(1),{yPercent:110});r.style.transition='width .5s';document.fonts.ready.then(()=>fitW(k));
    setInterval(()=>{gsap.to(S[k],{yPercent:-110,duration:.5,ease:'power3.inOut'});k=(k+1)%S.length;fitW(k);gsap.fromTo(S[k],{yPercent:110},{yPercent:0,duration:.5,ease:'power3.inOut'})},2300)}
  else S.slice(1).forEach(s=>s.remove());
}

{ // wavy marquee
  let d='M-900 130';for(let x=-900;x<3400;x+=350)d+=` q175 ${(x/350)%2?-170:170} 350 0`;$('#wp').setAttribute('d',d);
  const one=['Computer vision','Python','Networking','Circuit boards','Operating systems'].map(w=>w.toUpperCase()+'<tspan class="s"> + </tspan>').join('');
  const t=$('#wt');t.innerHTML=one;
  let W=0,x=0,last=scrollY,on=false;
  const m=()=>{t.innerHTML=one;W=t.getComputedTextLength();t.innerHTML=one.repeat(3)};
  m();document.fonts?.ready.then(m);inView($('#wave'),v=>on=v);
  if(!still){const f=()=>{requestAnimationFrame(f);const v=scrollY-last;last=scrollY;if(!on||!W)return;x=(x+1.6+Math.abs(v)*.35)%W;t.setAttribute('startOffset',-x)};f()}
}

// split helpers
const split=(el,cls)=>{const go=n=>{for(const c of [...n.childNodes]){if(c.nodeType===3){const f=document.createDocumentFragment();c.data.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w))return f.append(' ');const s=document.createElement('span');s.className=cls;for(const ch of w){const i=document.createElement('i');i.textContent=ch;s.append(i)}f.append(s)});c.replaceWith(f)}}};go(el)};

if(move){
  { // loader
    const b=document.createElement('div');b.id='boot';b.innerHTML='<span>0</span><u><b></b></u>';b.setAttribute('aria-hidden','true');document.body.append(b);
    const o={n:0},kill=()=>b.remove();setTimeout(kill,3500);
    gsap.timeline({onComplete:kill}).to(o,{n:100,duration:.95,ease:'power2.inOut',onUpdate:()=>{b.firstChild.textContent=Math.round(o.n);$('b',b).style.width=o.n+'%'}})
      .to(b,{clipPath:'inset(0 0 100% 0)',duration:.7,ease:'power4.inOut',startAt:{clipPath:'inset(0 0 0% 0)'}})
      .from('#top .ln',{yPercent:60,duration:.9,ease:'back.out(1.5)',stagger:.08},'-=.45').from('#role,#top .row',{y:50,duration:.7,ease:'power3.out',stagger:.07},'<.1');
  }
  { // big statement, scrubbed by scroll
    const m=$('#mani');split(m,'q');
    gsap.from($$('i',m),{color:'#d9d0ca',y:(i)=>30+(i%3)*26,rotation:(i)=>(i%2?-1:1)*9,stagger:.05,ease:'none',scrollTrigger:{trigger:m,start:'top 88%',end:'bottom 62%',scrub:.5}});
    $$('svg',m).forEach(s=>gsap.from(s,{scale:.2,rotation:-200,transformOrigin:'50% 50%',scrollTrigger:{trigger:s,start:'top 96%',end:'top 55%',scrub:.6}}));
  }
  $$('.sp').forEach(h=>{h.setAttribute('aria-label',h.textContent);split(h,'w');$$('.w',h).forEach(w=>w.setAttribute('aria-hidden','true'));
    gsap.from($$('i',h),{yPercent:115,rotation:14,duration:.9,ease:'back.out(1.6)',stagger:.028,scrollTrigger:{trigger:h,start:'top 90%'}})});
  $$('.bar i').forEach(i=>gsap.from(i,{scaleX:0,duration:1.3,ease:'power3.out',scrollTrigger:{trigger:i,start:'top 92%'}}));
  $$('[data-n]').forEach(b=>{const n=+b.dataset.n,d=(b.dataset.n.split('.')[1]||'').length,o={v:0};gsap.to(o,{v:n,duration:1.3,ease:'power3.out',scrollTrigger:{trigger:b,start:'top 92%'},onUpdate:()=>b.textContent=o.v.toFixed(d)+b.dataset.u})});
  $$('.cam').forEach((c,i)=>gsap.from(c,{y:90,rotation:i%2?4:-3,duration:1,ease:'power3.out',scrollTrigger:{trigger:'#cams',start:'top 88%'},delay:i*.08}));
  $$('.chip').forEach(c=>gsap.from(c,{x:120,rotation:3,ease:'none',scrollTrigger:{trigger:c,start:'top 100%',end:'top 55%',scrub:.6}}));
  $$('.btn').forEach(b=>{if(!matchMedia('(pointer:fine)').matches)return;b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();gsap.to(b,{x:(e.clientX-r.left-r.width/2)*.18,y:(e.clientY-r.top-r.height/2)*.3,duration:.3})});b.addEventListener('pointerleave',()=>gsap.to(b,{x:0,y:0,duration:.7,ease:'elastic.out(1,.4)'}))});
}

if(!still&&matchMedia('(pointer:fine)').matches){ // cursor that locks on like a tracking box
  const k=$('#lock'),c={x:0,y:0,w:34,h:34};let tgt=null,seen=false;
  addEventListener('pointermove',e=>{if(!seen){seen=true;c.x=e.clientX;c.y=e.clientY;k.style.opacity=1}const h=e.target.closest?.('a,button,#pit li');tgt=h&&h.id!=='poke'?h:null},{passive:true});
  document.addEventListener('pointerleave',()=>{k.style.opacity=0;seen=false});
  const f=()=>{requestAnimationFrame(f);if(!seen)return;let q={x:mouse.x-20,y:mouse.y-20,w:40,h:40};
    if(tgt?.isConnected){const r=tgt.getBoundingClientRect();q={x:r.left-7,y:r.top-7,w:r.width+14,h:r.height+14}}
    for(const p in c)c[p]+=(q[p]-c[p])*.24;
    k.style.transform=`translate(${c.x}px,${c.y}px)`;k.style.width=c.w+'px';k.style.height=c.h+'px'};f();
}

{ // skills with weight
  const G=[['Languages',['Python','C','Java','SQL (MySQL)','HTML/CSS']],['Developer tools',['Git','GitHub','Docker','AWS','VS Code']],['Frameworks',['FastAPI','YOLO11','ByteTrack','NumPy']],['Systems',['System design','Virtualization']]];
  const pit=$('#pit');pit.innerHTML=G.flatMap(([,a],g)=>a.map(s=>`<li class="g${g}" data-g="${g}">${s}</li>`)).join('');
  $('#grp').innerHTML=G.map(([n],g)=>`<button data-g="${g}">${n}</button>`).join('');
  const L=$$('li',pit);let P=null;
  const start=()=>{const M=Matter,W=pit.clientWidth,H=pit.clientHeight,sz=L.map(l=>[l.offsetWidth,l.offsetHeight]);
    const e=M.Engine.create();e.gravity.y=1.1;pit.style.height=H+'px';pit.classList.add('on');
    const wall=(x,y,w,h)=>M.Bodies.rectangle(x,y,w,h,{isStatic:true});
    M.Composite.add(e.world,[wall(W/2,H+50,W*3,100),wall(-50,0,100,H*6),wall(W+50,0,100,H*6)]);
    const B=L.map((l,i)=>{const[w,h]=sz[i];return M.Bodies.rectangle(w/2+((i*.377)%1)*(W-w),-80-i*85,w,h,{chamfer:{radius:l.dataset.g%2?10:h/2-1},restitution:.42,friction:.25,angle:(i%5-2)*.25})});
    M.Composite.add(e.world,B);let grab=null,on=true;inView(pit,v=>on=v);
    const at=ev=>{const r=pit.getBoundingClientRect();return{x:ev.clientX-r.left,y:ev.clientY-r.top}};
    L.forEach((l,i)=>{l.onpointerdown=ev=>{l.setPointerCapture(ev.pointerId);const p=at(ev);grab=M.Constraint.create({pointA:p,bodyB:B[i],pointB:{x:p.x-B[i].position.x,y:p.y-B[i].position.y},stiffness:.12,damping:.1,length:0});M.Composite.add(e.world,grab)};
      l.onpointermove=ev=>{if(grab)grab.pointA=at(ev)};l.onpointerup=l.onpointercancel=()=>{if(grab)M.Composite.remove(e.world,grab);grab=null}});
    let last=0,acc=0;const f=t=>{if(P!==me)return;requestAnimationFrame(f);const dt=Math.min(40,t-last);last=t;if(!on)return;
      for(acc+=dt;acc>=1000/60;acc-=1000/60)M.Engine.update(e,1000/60);
      B.forEach((b,i)=>{if(b.position.y>H+200||b.position.x<-200||b.position.x>W+200){M.Body.setPosition(b,{x:W/2,y:-60});M.Body.setVelocity(b,{x:0,y:0})}L[i].style.transform=`translate(${b.position.x-sz[i][0]/2}px,${b.position.y-sz[i][1]/2}px) rotate(${b.angle}rad)`})};
    const me=P={hop:g=>B.forEach((b,i)=>{if(+L[i].dataset.g===g){M.Body.setVelocity(b,{x:(Math.random()-.5)*9,y:-15-Math.random()*6});M.Body.setAngularVelocity(b,(Math.random()-.5)*.35)}}),W};
    requestAnimationFrame(f)};
  if(!still&&window.Matter){new IntersectionObserver((es,o)=>{if(es.some(x=>x.isIntersecting)){o.disconnect();document.fonts.ready.then(start)}},{threshold:.25}).observe(pit);
    addEventListener('resize',()=>{if(P&&Math.abs(P.W-pit.clientWidth)>20){P=null;pit.classList.remove('on');pit.style.height='';L.forEach(l=>l.style.transform='');start()}})}
  $$('#grp button').forEach(b=>b.onclick=()=>P?P.hop(+b.dataset.g):L.forEach(l=>l.style.opacity=l.dataset.g===b.dataset.g?1:.35));
}

{ // circuit traces that reach each chip
  const s=$('#tr'),box=$('#path .in');let tw=[];
  const draw=()=>{const R=box.getBoundingClientRect(),C=$$('.chip'),y0=$('#path h2').offsetHeight+18;let h='';
    C.forEach((c,i)=>{const cx=c.offsetLeft,cy=c.offsetTop+c.offsetHeight*.3;for(let k=0;k<3;k++){const x=8+(2-i)*3*(cx>120?14:6)*.75+k*(cx>120?10:5),y=cy+k*22,e=Math.min(26,cx-x-6),d=`M${x} ${y0}V${y-e}l${e} ${e}H${cx}`;
      h+=`<path d="${d}" fill="none" stroke="${k===1?'#2450ff':'#ff4d1f'}" stroke-width="${cx>120?4:3}" class="t" data-i="${i}"/><circle cx="${x}" cy="${y0}" r="5" fill="#fbf8f5" stroke="#15100e" stroke-width="3"/>`}});
    s.innerHTML=h;s.setAttribute('viewBox',`0 0 ${R.width} ${R.height}`);
    if(move){tw.forEach(t=>{t.scrollTrigger?.kill();t.kill()});tw=$$('.t',s).map(p=>{const l=p.getTotalLength();p.style.strokeDasharray=l;return gsap.fromTo(p,{strokeDashoffset:l},{strokeDashoffset:0,ease:'none',scrollTrigger:{trigger:$$('.chip')[p.dataset.i],start:'top 130%',end:'top 35%',scrub:.5}})})}};
  let w=0;const ro=new ResizeObserver(()=>{if(box.clientWidth!==w){w=box.clientWidth;draw()}});ro.observe(box);document.fonts?.ready.then(()=>{draw();if(move)ScrollTrigger.refresh()});
}

$('#cp').onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText('ezrakasule33@gmail.com');b.textContent='Copied'}catch{b.textContent='Select the address above to copy'}setTimeout(()=>b.textContent='Copy email',2200)};
