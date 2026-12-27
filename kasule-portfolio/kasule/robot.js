// The 3D camera character. It sits behind the page and shows through the first and last sections.
{
const cvs=$('#bot');let R=null;
try{R=new THREE.WebGLRenderer({canvas:cvs,alpha:true,antialias:true})}catch{cvs.remove()}
if(R){
const T=THREE,G=()=>new T.Group();R.setPixelRatio(Math.min(devicePixelRatio,1.75));R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.05;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
const S=new T.Scene(),cam=new T.PerspectiveCamera(28,1,.1,60);cam.position.z=15;
{ // soft studio reflections
  const e=new T.Scene();e.background=new T.Color('#6b3a2c');const p=(c,i,x,y,z,w,h)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);e.add(m)};
  p('#ffffff',7,-5,6,5,6,5);p('#ffe3d6',3,7,2,3,3,7);p('#ff7a50',2,0,-7,0,12,12);p('#ffffff',2,0,2,9,5,2);S.environment=new T.PMREMGenerator(R).fromScene(e,.03).texture}
const key=new T.DirectionalLight('#fff4ec',2.4);key.position.set(-4,7,7);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.radius=6;key.shadow.bias=-.0006;key.shadow.normalBias=.03;Object.assign(key.shadow.camera,{left:-5,right:5,top:5,bottom:-5});S.add(key);
const rim=new T.DirectionalLight('#ff9a70',2);rim.position.set(6,1,-4);S.add(rim);
const M=(c,r=.45,o={})=>new T.MeshPhysicalMaterial({color:c,roughness:r,envMapIntensity:.75,...o});
const wh=M('#f6f1ec',.32,{clearcoat:.6}),ink=M('#1b1614',.38),blu=M('#1d47f5',.78),gls=M('#07070b',.06,{clearcoat:1}),org=M('#ff4d1f',.4),blD=M('#1433c4',.8),gold=M('#ffb84a',.3,{metalness:.8});
const add=(g,geo,m,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>{const k=new T.Mesh(geo,m);k.position.set(x,y,z);k.rotation.set(rx,ry,rz);k.castShadow=k.receiveShadow=true;g.add(k);return k};
const rb=(w,h,d,r=.2,b=.08)=>{const s=new T.Shape(),x=w/2-b,y=h/2-b;r=Math.min(r,x,y);s.moveTo(-x+r,-y);s.lineTo(x-r,-y);s.absarc(x-r,-y+r,r,-Math.PI/2,0);s.lineTo(x,y-r);s.absarc(x-r,y-r,r,0,Math.PI/2);s.lineTo(-x+r,y);s.absarc(-x+r,y-r,r,Math.PI/2,Math.PI);s.lineTo(-x,-y+r);s.absarc(-x+r,-y+r,r,Math.PI,Math.PI*1.5);const g=new T.ExtrudeGeometry(s,{depth:d-2*b,bevelThickness:b,bevelSize:b,bevelSegments:5,curveSegments:14});g.translate(0,0,-d/2+b);return g};
const cyl=(a,b,h)=>new T.CylinderGeometry(a,b,h,48),cap=(r,l)=>new T.CapsuleGeometry(r,l,8,20),sph=r=>new T.SphereGeometry(r,32,24);
const root=G(),man=G(),head=G(),eye=G();S.add(root);root.add(man);man.add(head);
// head: a camera
head.position.y=1.5;
add(head,rb(2.75,1.85,1.7,.5,.16),wh);add(head,rb(2.9,.2,2.2,.09,.07),ink,0,1,.22);add(head,rb(2.2,.16,1.6,.07,.06),org,0,1.13,.05);
add(head,cyl(.86,.92,.34),ink,0,-.03,.94,Math.PI/2);add(head,new T.TorusGeometry(.83,.075,16,60),org,0,-.03,1.11);add(head,cyl(.76,.76,.06),gls,0,-.03,1.1,Math.PI/2);
head.add(eye);eye.position.set(0,-.03,1.14);
const flat=(r,c,z,x=0,y=0,o={})=>{const m=new T.Mesh(new T.CircleGeometry(r,48),new T.MeshBasicMaterial({color:c,toneMapped:false,...o}));m.position.set(x,y,z);eye.add(m);return m};
flat(.44,'#2450ff',.01);flat(.34,'#6f95ff',.012);flat(.235,'#05050a',.014);flat(.11,'#ffffff',.018,.14,.15);flat(.05,'#ffffff',.018,-.13,-.12);
const lidT=add(head,new T.SphereGeometry(.8,40,20,0,Math.PI*2,0,Math.PI/2),wh,0,-.03,.98);lidT.scale.z=.42;const lidB=add(head,new T.SphereGeometry(.8,40,20,0,Math.PI*2,0,Math.PI/2),wh,0,-.03,.98);lidB.scale.z=.42;
for(const s of[-1,1]){add(head,cyl(.34,.34,.22),ink,s*1.42,-.05,0,0,0,Math.PI/2);add(head,cyl(.22,.22,.26),blu,s*1.44,-.05,0,0,0,Math.PI/2)}
const led=new T.Mesh(sph(.07),new T.MeshBasicMaterial({color:'#ff2a10',toneMapped:false}));led.position.set(1.06,.55,.86);head.add(led);
add(head,cyl(.03,.03,.6),ink,-.95,1.45,-.2);add(head,sph(.1),org,-.95,1.78,-.2);
// body: a hoodie
add(man,cyl(.3,.34,.4),ink,0,.5,0);add(man,new T.TorusGeometry(.45,.2,18,40),blD,0,.3,0,Math.PI/2);
const tor=add(man,cap(.76,.75),blu,0,-.5,0);tor.scale.z=.82;add(man,rb(.95,.5,.2,.16,.07),blD,0,-.8,.6,-.08);
for(const s of[-1,1]){add(man,cap(.03,.42),wh,s*.17,-.12,.63,-.12);add(man,sph(.05),org,s*.17,-.36,.67)}
const limb=(sx,y,r,l1,l2,m,m2)=>{const a=G(),b=G();a.position.set(sx,y,0);add(a,cap(r,l1),m,0,-l1/2,0);b.position.y=-l1;add(b,cap(r*.94,l2),m2||m,0,-l2/2,0);a.add(b);man.add(a);return{a,b}};
const hand=(g,y,s)=>{const h=G();h.position.y=y;add(h,sph(.24),wh).scale.set(1,1.05,.7);[-.17,0,.17].forEach((x,i)=>add(h,cap(.075,.2),wh,x,-.27+Math.abs(x)*.2,0,0,0,x*1.5));add(h,cap(.075,.16),wh,s*.25,-.05,.05,0,0,s*1);g.add(h);return h};
const aL=limb(-.8,.02,.24,.62,.55,blu),aR=limb(.8,.02,.24,.62,.55,blu);for(const a of[aL,aR])add(a.b,new T.TorusGeometry(.2,.07,12,28),blD,0,-.6,0,Math.PI/2);hand(aL.b,-.86,1);hand(aR.b,-.86,-1);
const lL=limb(-.38,-1.15,.27,.6,.55,ink),lR=limb(.38,-1.15,.27,.6,.55,ink);
for(const l of[lL,lR]){const f=G();f.position.set(0,-.88,.14);add(f,rb(.56,.36,.98,.17,.1),wh,0,0,.06);add(f,rb(.62,.14,1.08,.06,.05),org,0,-.2,.06);[0,.16].forEach(z=>add(f,rb(.34,.05,.06,.02,.02),blu,0,.2,z+.02));l.b.add(f)}
// things in the air
const lap=G();{const c=document.createElement('canvas');c.width=512;c.height=320;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,512,320);[[30,150,'#ff4d1f'],[60,250,'#2450ff'],[60,190,'#ffb39e'],[90,270,'#2450ff'],[90,130,'#ff4d1f'],[60,210,'#ffb39e'],[30,90,'#2450ff']].forEach(([a,w,f],i)=>{x.fillStyle=f;x.fillRect(a,34+i*38,w,16)});const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;
 add(lap,rb(1.9,1.25,.1,.1,.04),wh,0,0,0,-Math.PI/2);add(lap,rb(1.6,.6,.04,.05,.015),blu,0,.06,-.18,-Math.PI/2);const l=G();l.position.set(0,.03,-.6);l.rotation.x=-.32;add(l,rb(1.9,1.25,.09,.1,.04),wh,0,.62,0);const s=new T.Mesh(new T.PlaneGeometry(1.72,1.06),new T.MeshBasicMaterial({map:tx,toneMapped:false}));s.position.set(0,.62,.06);l.add(s);lap.add(l)}
const chip=G();add(chip,rb(.9,.9,.2,.08,.05),ink);add(chip,rb(.45,.45,.06,.04,.02),blu,0,0,.12);for(let i=0;i<5;i++)for(const s of[-1,1]){add(chip,rb(.08,.24,.06,.02,.015),gold,-.32+i*.16,s*.52,0);add(chip,rb(.24,.08,.06,.02,.015),gold,s*.52,-.32+i*.16,0)}
const ram=G();add(ram,rb(1.7,.5,.09,.04,.02),blu);for(let i=0;i<5;i++)add(ram,rb(.22,.28,.08,.03,.02),wh,-.62+i*.31,.04,.07);for(let i=0;i<13;i++)add(ram,rb(.07,.11,.1,.01,.01),gold,-.72+i*.12,-.22,0);
const props=[[lap,-1.95,-2.15,.4,[.45,.5,.2]],[chip,2.45,-1.1,.5,[.3,-.5,.4]],[ram,-1.75,2.35,.3,[.3,.4,.5]]];props.forEach(p=>root.add(p[0]));
let W,H,vh,vw,nar;const size=()=>{W=innerWidth;H=innerHeight;R.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();vh=2*15*Math.tan(14*Math.PI/180);vw=vh*W/H;nar=W<=860};size();addEventListener('resize',()=>{size();if(still)draw(0)});
const st={yaw:0,pit:0,ex:0,ey:0,spin:0,blink:0,wow:0,mode:0};
const poke=()=>{if(!window.gsap||still)return;gsap.fromTo(st,{spin:0},{spin:Math.PI*2,duration:1.3,ease:'back.inOut(1.3)'});gsap.fromTo(st,{wow:1},{wow:0,duration:1.8,ease:'power2.in'})};$('#poke').onclick=poke;
let top=true,end=false,nb=2;inView($('#top'),v=>top=v);inView($('#contact'),v=>end=v);
const draw=t=>{const m=end&&!top?1:0;if(m!==st.mode){st.mode=m;if(m)poke()}
  const sc=nar?Math.min(.62,vw/6.6):Math.min(.92,vw/11.5),X=nar?(m?vw*.2:0):vw*(m?.3:.265),Y=nar?vh*(m?.21:.165):-.05*vh+(m?.5:0);
  root.scale.setScalar(sc);root.position.set(X,Y+Math.sin(t*1.1)*.13,0);
  const rx=(mouse.x/W-.5)*vw,ry=-(mouse.y/H-.5)*vh,dx=rx-X,dy=ry-Y-1;const e=.09;
  st.yaw+=(Math.max(-.75,Math.min(.75,dx*.17))-st.yaw)*e;st.pit+=(Math.max(-.45,Math.min(.45,-dy*.12))-st.pit)*e;st.ex+=(Math.max(-.27,Math.min(.27,dx*.09))-st.ex)*.16;st.ey+=(Math.max(-.25,Math.min(.25,dy*.09))-st.ey)*.16;
  const sy=top?Math.min(1,scrollY/H):0;
  man.rotation.set(m?0:-.12+sy*.5,(m?-.12:-.28)+st.spin+st.yaw*.25,m?.04:.2+Math.sin(t*.8)*.05-sy*.6);
  head.rotation.set(st.pit,st.yaw,m?Math.sin(t*2)*.07:-.12+Math.sin(t*.9)*.04);eye.position.x=st.ex;eye.position.y=-.03+st.ey;eye.scale.setScalar(1+st.wow*.3);
  if(t>nb){st.blink=1;nb=t+2+Math.random()*3}st.blink*=.86;const cl=Math.min(1,st.blink*1.6),op=(1-st.wow)*.0;lidT.rotation.x=Math.PI/2*0-.0+cl*0;lidT.visible=lidB.visible=cl>.12;lidT.scale.y=Math.max(.01,cl);lidB.scale.y=-Math.max(.01,cl);lidT.position.y=.75-.78*cl;lidB.position.y=-.81+.78*cl;lidT.scale.x=lidB.scale.x=.6+.4*cl;
  const w=Math.sin(t*1.7),q=Math.sin(t*1.3+1);
  if(m){aR.a.rotation.set(.1,0,1.75+Math.sin(t*6)*.12);aR.b.rotation.set(0,0,.75+Math.sin(t*6)*.38);aL.a.rotation.set(-.15,0,-.35+w*.04);aL.b.rotation.set(-.5,0,.2);lL.a.rotation.set(-.12+w*.08,0,-.1);lR.a.rotation.set(.1-w*.08,0,.1);lL.b.rotation.x=.15;lR.b.rotation.x=.25}
  else{aL.a.rotation.set(-.25,0,-2.05+w*.13-st.wow*.4);aL.b.rotation.set(-.2,0,-.42+q*.15);aR.a.rotation.set(-.2,0,1.85-q*.15+st.wow*.6);aR.b.rotation.set(-.2,0,.65+w*.16);lL.a.rotation.set(-1.0+w*.12,0,-.32);lL.b.rotation.x=.75+q*.12;lR.a.rotation.set(-.35-w*.12,0,.4);lR.b.rotation.x=1.05-q*.12}
  led.visible=(t%1.4)<.9||still;
  props.forEach(([g,x,y,z,r],i)=>{const o=1+st.wow*.35+sy*.5;g.visible=!(m&&nar);g.scale.setScalar(nar?.72:1);g.position.set(x*o*(nar?.95:1),y*o*(nar?.8:1)+Math.sin(t*1.2+i*2)*.17,z);g.rotation.set(r[0]+Math.sin(t*.7+i)*.22,r[1]+Math.sin(t*.5+i*2)*.35+st.spin,r[2]+Math.sin(t*.6+i)*.15)});
  R.render(S,cam)};
window.__draw=draw;
if(still){draw(1);addEventListener('scroll',()=>{if(top||end)draw(1)},{passive:true})}
else{const f=n=>{if(window.__stop)return;requestAnimationFrame(f);if(top||end)draw(n/1000)};requestAnimationFrame(f)}
}
}
