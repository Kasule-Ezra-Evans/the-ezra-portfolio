// The simulated three-camera demo. People walk a loop through the cameras; click one to follow them.
{
const P=[['Yellow shirt','#ffc21a','#2a3350'],['Yellow shirt, khaki trousers','#f7b52c','#8d7a5c'],['Red dress','#d92b2b',null],['Red top, dark skirt','#cf3a30','#33261f'],['Teal shirt','#14998c','#e9e2d4'],['Teal shirt, dark trousers','#1c8a86','#262c3d']];
const SK=['#5b3a29','#74492f','#4a2f22','#6a4430','#7d5238','#533525'],names=['Gate','Walkway','Taxi stage'];
const cv=$$('#cams canvas'),cx=cv.map(c=>c.getContext('2d')),W=960,H=600,LAP=33;
const box=(c,x,y,w,h,f,r=0)=>{c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()};
const poly=(c,f,...p)=>{c.fillStyle=f;c.beginPath();for(let i=0;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.fill()};
const bg=[0,1,2].map(n=>{const k=document.createElement('canvas');k.width=W;k.height=H;const c=k.getContext('2d');
  box(c,0,0,W,H,['#c3d0e6','#d6dbe6','#bccbe4'][n]);
  const tree=(x,y,s)=>{poly(c,'#6d6470',x-9*s,y,x+9*s,y,x+4*s,y-130*s,x-4*s,y-130*s);for(const[a,b,r]of[[-60,-150,55],[55,-150,60],[0,-195,72]]){c.fillStyle='#7f98a4';c.beginPath();c.arc(x+a*s,y+b*s,r*s,0,7);c.fill()}for(const[a,b,r]of[[-70,-165,34],[35,-170,36],[-15,-218,42]]){c.fillStyle='#93abb4';c.beginPath();c.arc(x+a*s,y+b*s,r*s,0,7);c.fill()}};
  if(n===0){tree(160,290,1.1);box(c,0,190,330,130,'#8f9ab3');box(c,0,178,330,16,'#a9b3c8');box(c,650,190,310,130,'#8f9ab3');box(c,650,178,310,16,'#a9b3c8');
    for(const x of[318,630]){box(c,x,120,34,205,'#76819c');box(c,x-6,108,46,16,'#a9b3c8')}c.strokeStyle='#5f6a86';c.lineWidth=7;for(let x=366;x<630;x+=24){c.beginPath();c.moveTo(x,150);c.lineTo(x,320);c.stroke()}c.beginPath();c.moveTo(352,165);c.lineTo(630,165);c.moveTo(352,290);c.lineTo(630,290);c.stroke();
    box(c,730,110,170,212,'#e6e9f0');poly(c,'#6b7692',712,112,918,112,890,78,740,78);box(c,755,150,80,70,'#5f6a86',4);box(c,850,150,34,172,'#76819c')}
  if(n===1){box(c,0,40,W,280,'#b4bccd');for(let i=0;i<6;i++){box(c,40+i*160,80,90,110,'#6f7b98',4);box(c,40+i*160,80,90,50,'#8693b0',4);box(c,34+i*160,192,102,10,'#dfe3ec')}box(c,0,0,W,48,'#8b96b0');for(let i=0;i<5;i++){box(c,125+i*200,48,30,285,'#e6e9f0');box(c,145+i*200,48,10,285,'#c2c9d8')}}
  if(n===2){for(const[x,w,h]of[[0,190,200],[190,150,150],[340,210,230],[550,170,170],[720,240,210]]){box(c,x,320-h,w-6,h,'#9aa6be');box(c,x+14,320-h+20,w-34,34,'#c9d0de',4);box(c,x+14,250,w-34,70,'#76819c')}
    const X=520,Y=190;box(c,X,Y,370,150,'#f4f5f8',26);box(c,X,Y+86,370,26,'#f4f5f8');for(let i=0;i<24;i++)box(c,X+i*15.4,Y+(i%2?86:97),15.4,11,'#3a63c9');for(let i=0;i<4;i++)box(c,X+22+i*84,Y+20,70,50,'#4c5876',8);for(const w of[80,290]){c.fillStyle='#2e3446';c.beginPath();c.arc(X+w,Y+150,33,0,7);c.fill();c.fillStyle='#aab2c4';c.beginPath();c.arc(X+w,Y+150,14,0,7);c.fill()}}
  box(c,0,320,W,280,['#aeb6c6','#c2c7d3','#a3abbd'][n]);box(c,0,320,W,12,'#8a94aa');
  c.strokeStyle='#ffffff50';c.lineWidth=4;for(let i=-3;i<14;i++){c.beginPath();c.moveTo(480+(i*90-450)*.8,332);c.lineTo(480+(i*90-450)*2.3,600);c.stroke()}
  return k});
// where person i is at time t: which camera, position, scale
const at=(i,t)=>{const q=((t+i*5.7+((i*7)%3)*2)%LAP+LAP)%LAP,s=Math.floor(q/11),u=(q-s*11)/8.6;if(u>1)return null;const cam=(s+i)%3,d=(i+s)%2?-1:1,lane=((i*2+s)%5)/4,y=425+lane*140,k=.82+lane*.42;return{i,cam,u,x:d>0?-70+u*(W+140):W+70-u*(W+140),y,k,d,lap:Math.floor((t+i*5.7+((i*7)%3)*2)/11)}};
const person=(c,o,t)=>{const[,sh,tr]=P[o.i],{x,y,k,d}=o,w=Math.sin(t*6.5+o.i),lw=k;c.save();c.translate(x,y);c.scale(k*d,k);
  c.fillStyle='#4a547040';c.beginPath();c.ellipse(-6,2,46,10,0,0,7);c.fill();c.translate(0,-Math.abs(w)*4);c.lineCap='round';
  const limb=(x1,y1,x2,y2,s,wd)=>{c.strokeStyle=s;c.lineWidth=wd;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()};
  const leg=(s,far)=>{const col=tr&&o.i!==3?tr:SK[o.i];limb(0,-82,s*26,-10,col,17);if(far)limb(0,-82,s*26,-10,'#0000002e',17);limb(s*26-2,-6,s*26+13,-6,'#1d1a1c',12)};
  leg(-w,1);limb(-2,-142,-w*-24,-92,SK[o.i],13);leg(w,0);
  if(!tr)poly(c,sh,-17,-150,17,-150,31,-46,-31,-46);else{box(c,-20,-156,40,80,sh,14);if(o.i===3)poly(c,tr,-20,-90,20,-90,28,-44,-28,-44)}
  box(c,-20,-154,13,70,'#00000024',8);limb(0,-142,-w*24,-92,sh,14);limb(-w*22,-96,-w*27,-86,SK[o.i],12);
  c.fillStyle=SK[o.i];c.beginPath();c.arc(3,-178,19,0,7);c.fill();c.fillStyle='#1a1413';c.beginPath();c.arc(0,-183,20,Math.PI*.82,Math.PI*1.95);c.fill();if(o.i===2||o.i===3){c.beginPath();c.arc(-19,-190,11,0,7);c.fill()}
  c.restore()};
const rect=o=>[o.x-46*o.k,o.y-212*o.k,92*o.k,222*o.k];
let sel=0,t=0,run=!still,clips=[],seen=new Set(),onv=false;
const render=(n,t,boxes=true)=>{const c=cx[n];c.drawImage(bg[n],0,0);const A=P.map((_,i)=>at(i,t)).filter(o=>o&&o.cam===n).sort((a,b)=>a.y-b.y);A.forEach(o=>person(c,o,t));
  if(boxes)for(const o of A){const r=rect(o),me=o.i===sel;c.lineWidth=me?7:3;c.strokeStyle=me?'#ff4d1f':'#ffffffcc';c.strokeRect(...r);if(me){c.font='700 25px Onest,sans-serif';const s='Following',w=c.measureText(s).width+22;const lx=Math.max(125,Math.min(W-w-125,r[0]-3.5));c.fillStyle='#ff4d1f';c.fillRect(lx,r[1]-36,w,36);c.fillStyle='#15100e';c.fillText(s,lx+11,r[1]-10)}}return A};
// a clip is offered for the chosen person and for their lookalike
const grab=t=>{for(const i of[sel,sel^1]){const o=at(i,t);if(!o||o.u<.4||o.u>.6)continue;const key=i+':'+o.lap;if(seen.has(key))continue;seen.add(key);render(o.cam,t,false);
  const k=document.createElement('canvas');k.width=264;k.height=240;const s=250*o.k;k.getContext('2d').drawImage(cv[o.cam],o.x-s*.55,o.y-222*o.k,s*1.1,s,0,0,264,240);
  clips.push({i,k,cam:o.cam,t,s:''});if(clips.length>6)clips.shift();return true}return false};
const mm=t=>{const s=Math.max(0,Math.round(t));return`${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`};
const list=()=>{const L=$('#clips');if(!clips.length){L.innerHTML='<p class="empty">Searching the other cameras. Matches appear here.</p>';return}
  L.replaceChildren(...clips.map(c=>{if(!c.el){const e=c.el=document.createElement('div');e.innerHTML=`<p>${names[c.cam]}, ${mm(c.t)}</p><div><button class="k">Keep</button><button class="d">Drop</button></div>`;e.prepend(c.k);
    const st=v=>{c.s=v;e.className='clip '+v;$('.k',e).setAttribute('aria-pressed',v==='keep');$('.d',e).setAttribute('aria-pressed',v==='drop')};$('.k',e).onclick=()=>st('keep');$('.d',e).onclick=()=>st('drop');st('');if(move&&c.t>68.6)gsap.from(e,{scale:.6,y:-40,duration:.6,ease:'back.out(1.8)'})}return c.el}))};
const pick=i=>{sel=i;clips=[];seen.clear();$$('#who [data-i]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.i===i));for(let q=t-20;q<t;q+=.2)grab(q);list();$('#out').textContent='Keep the clips that show the right person. Drop the lookalikes.';[0,1,2].forEach(n=>render(n,t))};
$('#who').innerHTML=P.map(([n,a,b],i)=>`<button data-i="${i}" aria-label="Follow: ${n}"><svg viewBox="0 0 26 26"><path d="M6 13V8a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v5z" fill="${a}"/><path d="M6 13h14v10H6z" fill="${b||a}"/></svg>${n}</button>`).join('')+`<button id="pp">${run?'Pause':'Play'}</button>`;
$$('#who [data-i]').forEach(b=>b.onclick=()=>pick(+b.dataset.i));
$('#pp').onclick=e=>{run=!run;e.target.textContent=run?'Pause':'Play'};
cv.forEach((c,n)=>c.parentNode.onclick=e=>{const r=c.getBoundingClientRect(),z=Math.max(r.width/W,r.height/H),x=(e.clientX-r.left-(r.width-W*z)/2)/z,y=(e.clientY-r.top-(r.height-H*z)/2)/z;
  const h=P.map((_,i)=>at(i,t)).filter(o=>{if(!o||o.cam!==n)return;const q=rect(o);return x>q[0]-18&&x<q[0]+q[2]+18&&y>q[1]-10&&y<q[1]+q[3]+10}).sort((a,b)=>b.y-a.y)[0];if(h)pick(h.i)});
$('#mk').onclick=()=>{const K=clips.filter(c=>c.s==='keep'),bad=K.filter(c=>c.i!==sel).length,o=$('#out');
  o.textContent=!K.length?'Nothing kept yet. Keep at least one clip first.':bad?`${K.length} ${K.length>1?'clips':'clip'} joined, but ${bad} ${bad>1?'show':'shows'} a lookalike. That is why a person checks every match.`:`${K.length} ${K.length>1?'clips':'clip'} joined into one video, all of the right person.`;
  if(move&&K.length)gsap.fromTo(K.map(c=>c.el),{y:0},{y:-18,duration:.25,stagger:.07,yoyo:true,repeat:1,ease:'power2.out'})};
t=68.6;pick(0);inView($('#cams'),v=>onv=v);document.fonts?.ready.then(()=>[0,1,2].forEach(n=>render(n,t)));
let last=0;const f=n=>{requestAnimationFrame(f);const dt=Math.min(.05,(n-last)/1000);last=n;if(!onv||!run)return;t+=dt;if(grab(t))list();for(let k=0;k<3;k++)render(k,t)};requestAnimationFrame(f);
}
