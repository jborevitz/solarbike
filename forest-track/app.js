/* Time-lapse of one corner being cut. Ground, finished levels and volumes come from corner.json,
   written by scripts/track/turn_in_place.py. The bank is rock slabs (Justin, 30 December 2026): people and a digger lift them
   and stack a dry-stone edge that carries the outer 0.6 m of track, so the hill is cut less. x = east, y = up, z = -north, metres from the point turn. */
(()=>{
const $=i=>document.getElementById(i),T=window.THREE,PI=Math.PI,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),mix=(a,b,f)=>a+(b-a)*f,ease=f=>{f=clamp(f,0,1);return f*f*(3-2*f)},wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
const say=s=>{if($('cap').textContent!=s)$('cap').textContent=s},rnd=i=>{const x=Math.sin(i*12.9898)*43758.5453;return x-Math.floor(x)};
if(!T||!window.RIGS){say('The 3D library did not load, so the time-lapse cannot be shown.');return}
(window.CORNER?Promise.resolve(window.CORNER):fetch('corner.json').then(r=>{if(!r.ok)throw Error(r.status);return r.json()})).then(start).catch(e=>{console.error(e);say('The corner did not load. Reload the page to try again.')});

function start(A){
/* ---------- ground ---------- */
const gz=(x,n)=>{const u=clamp(x-A.x0,0,A.w-1.001),v=clamp(n-A.y0,0,A.h-1.001),c=u|0,r=v|0,f=u-c,g=v-r,i=r*A.w+c,z=A.z_cm;return((z[i]*(1-f)+z[i+1]*f)*(1-g)+(z[i+A.w]*(1-f)+z[i+A.w+1]*f)*g)/100};
/* legs start at the point turn. Leg 0 is the way in (uphill), leg 1 the way out */
const legs=A.legs.map(l=>{const s=[0];for(let i=1;i<l.p.length;i++)s.push(s[i-1]+Math.hypot(l.p[i][0]-l.p[i-1][0],l.p[i][1]-l.p[i-1][1]));const n=l.p.length,t=l.p.map((_,i)=>{const a=l.p[Math.max(0,i-2)],b=l.p[Math.min(n-1,i+2)],m=Math.hypot(b[0]-a[0],b[1]-a[1]);return[(b[0]-a[0])/m,(b[1]-a[1])/m]});
 /* +1 if uphill is on the right walking away from the point */let u=0;l.p.forEach((q,i)=>{const r=[t[i][1],-t[i][0]];u+=gz(q[0]+2*r[0],q[1]+2*r[1])-gz(q[0]-2*r[0],q[1]-2*r[1])});
 return{p:l.p,y:l.y,s,t,up:Math.sign(u),len:s[n-1]}});
const G=(()=>{const x=gz(3,0)-gz(-3,0),y=gz(0,3)-gz(0,-3),m=Math.hypot(x,y);return[x/m,y/m]})();   // uphill at the point
const at=(l,s)=>{s=clamp(s,0,l.len);let i=Math.min(l.p.length-2,Math.floor(s/l.len*(l.p.length-1)));const f=clamp((s-l.s[i])/(l.s[i+1]-l.s[i]),0,1);return{x:mix(l.p[i][0],l.p[i+1][0],f),n:mix(l.p[i][1],l.p[i+1][1],f),y:mix(l.y[i],l.y[i+1],f),t:[mix(l.t[i][0],l.t[i+1][0],f),mix(l.t[i][1],l.t[i+1][1],f)]}};
const LEN=Math.min(legs[0].len,legs[1].len),R0=1.15,R1=A.pad,BANK=1.5,Y0=legs[0].y[0],TRIPS=3;
/* stone edge: the finished track sits BUILD metres further out than the all-dug one, tapering to nothing at the turning pad */
const BUILD=.6,bo=s=>BUILD*ease((s-5)/5),rb=(i,s)=>mix(.1,1-bo(s),i/TRIPS),KERB=.12,WT=.4;
/* one slab: 20 x 15 x 12 cm, the middle of Justin's 10 to 20 cm. Rock 2.6 t/m3; a dry-stone wall is about a quarter gaps */
const SLAB=.2*.15*.12,RHO=2600,GAPS=.25;

/* fine grid round the works */
const Q=.2;let bx=[1e9,-1e9,1e9,-1e9];for(const l of legs)for(const q of l.p)bx=[Math.min(bx[0],q[0]),Math.max(bx[1],q[0]),Math.min(bx[2],q[1]),Math.max(bx[3],q[1])];bx=[Math.floor(bx[0]-9),Math.ceil(bx[1]+9),Math.floor(bx[2]-9),Math.ceil(bx[3]+9)];
const NW=Math.round((bx[1]-bx[0])/Q)+1,NH=Math.round((bx[3]-bx[2])/Q)+1,NV=NW*NH,g0=new Float32Array(NV),Zv=new Float32Array(NV),rough=new Float32Array(NV);
/* for each vertex and leg: distance along, distance uphill of the centre line, overshoot past the end, finished level */
const F=legs.map(()=>({s:new Float32Array(NV),v:new Float32Array(NV),o:new Float32Array(NV),y:new Float32Array(NV)}));
for(let r=0,k=0;r<NH;r++)for(let c=0;c<NW;c++,k++){const x=bx[0]+c*Q,n=bx[2]+r*Q;g0[k]=gz(x,n);rough[k]=(rnd(k)-.5);legs.forEach((l,j)=>{let b=0,m=1e9;for(let i=0;i<l.p.length;i++){const d=(l.p[i][0]-x)**2+(l.p[i][1]-n)**2;if(d<m){m=d;b=i}}const q=l.p[b],t=l.t[b],dx=x-q[0],dn=n-q[1],al=dx*t[0]+dn*t[1],f=F[j];f.v[k]=(dx*t[1]-dn*t[0])*l.up;f.s[k]=clamp(l.s[b]+al,0,l.len);f.o[k]=b==0?Math.max(0,-al):b==l.p.length-1?Math.max(0,al):0;f.y[k]=l.y[b]})}
/* level left by a shelf w metres wide measured from its downhill edge; r is the pad radius */
function shelf(k,i,r){let y=1e9;for(let j=0;j<2;j++){const f=F[j],o=Math.hypot(Math.max(0,f.v[k]-rb(i,f.s[k]),-1-bo(f.s[k])*i/TRIPS-f.v[k]),f.o[k]);y=Math.min(y,f.y[k]+o*BANK)}
 if(r>0){const x=bx[0]+(k%NW)*Q+G[0]*(R1-r),n=bx[2]+(k/NW|0)*Q+G[1]*(R1-r);y=Math.min(y,Y0+Math.max(0,Math.hypot(x,n)-r)*BANK)}return y}
const fin=new Float32Array(NV);let vol=0;for(let k=0;k<NV;k++){fin[k]=Math.min(g0[k],shelf(k,TRIPS,R1));vol+=(g0[k]-fin[k])*Q*Q}
/* where the spoil lies: on the slope just below the outer edge, never on the other leg */
const spw=new Float32Array(NV);{const free=new Float32Array(NV).fill(9);for(let k=0;k<NV;k++){let on=g0[k]-fin[k]>.03||legs.some((l,j)=>F[j].v[k]>-1.45-bo(F[j].s[k])&&F[j].v[k]<1&&F[j].o[k]==0)||Math.hypot(bx[0]+(k%NW)*Q,bx[2]+(k/NW|0)*Q)<R1;if(on)free[k]=0}
 for(let p=0;p<2;p++)for(let i=0;i<NV;i++){const k=p?NV-1-i:i,c=k%NW,r=k/NW|0,s=p?1:-1;for(const[a,b,d]of[[s,0,1],[0,s,1],[s,s,1.414],[s,-s,1.414]]){const R=r+a,C=c+b;if(R>=0&&C>=0&&R<NH&&C<NW)free[k]=Math.min(free[k],free[R*NW+C]+d*Q)}}
 let sum=0;for(let k=0;k<NV;k++){let w=0;legs.forEach((l,j)=>{const d=-1.45-bo(F[j].s[k])-F[j].v[k];if(d>0&&F[j].o[k]<1)w=Math.max(w,Math.min(1,d/.8)*clamp((6.5-d)/5,0,1)*(1-F[j].o[k]))});{const x=bx[0]+(k%NW)*Q,n=bx[2]+(k/NW|0)*Q,d=Math.hypot(x,n)-R1-.45,dn=-(x*G[0]+n*G[1]);if(d>0&&dn>0)w=Math.max(w,Math.min(1,d/.8)*clamp((6.5-d)/5,0,1)*clamp(dn/1.5,0,1))}w*=clamp(free[k]/.8,0,1);spw[k]=w;sum+=w*Q*Q}for(let k=0;k<NV;k++)spw[k]/=sum}

/* ---------- the plan: three slices off the bank, one lift of wall with each ---------- */
const STEPS=[['Clear',7],['Starter shelf',14],['Lift and stack',46],['Fill and pack',14],['Drive it',14]],T0=[];let total=0;for(const s of STEPS){T0.push(total);total+=s[1]}
const rad=i=>mix(R0,R1,i/TRIPS),shelfW=i=>mix(1.1,2,i/TRIPS);
/* path coordinate: -LEN at the top of leg 0, 0 at the point, +LEN at the foot of leg 1 */
const SPIN=.2;/* share of a trip spent turning */
/* one trip in and out: f 0..1 -> position and how far round the machine has turned */
function trip(f,a=2,b=LEN-2){const d=(1-SPIN)/2;if(f<d)return{q:-mix(b,0,f/d),turn:0,ph:0};if(f>1-d)return{q:mix(0,b,(f-1+d)/d),turn:1,ph:0};const k=(f-d)/SPIN;return{q:0,turn:ease((k-.22)/.56),ph:ease(k/.2)*ease((1-k)/.2)}}
const h0=(()=>{const t=at(legs[0],1.5).t;return Math.atan2(-t[1],-t[0])})(),h1=(()=>{const t=at(legs[1],1.5).t;return Math.atan2(t[1],t[0])})();
/* spin through the uphill side or the downhill side: the shorter way round */
const dH=wrap(h1-h0);
function pose(o,i,fin){/* i: slices taken; fin: drive the middle of the finished track, else the middle of the dug part */const j=o.q<0||(o.q==0&&o.turn<.5)?0:1,l=legs[j],s=Math.abs(o.q),p=at(l,s),n=[p.t[1]*l.up,-p.t[0]*l.up],off=fin?-bo(s):(rb(i,s)-1)/2;
 const k=clamp(s/3,0,1),pr=-(R1-(o.r||R1)),x=mix(G[0]*pr,p.x+n[0]*off,k),y=mix(G[1]*pr,p.n+n[1]*off,k);
 let h=j?Math.atan2(p.t[1],p.t[0]):Math.atan2(-p.t[1],-p.t[0]);if(o.q==0)h=h0+dH*o.turn;else{const b=clamp(s/2.5,0,1);h=(j?h1:h0)+wrap(h-(j?h1:h0))*b}return{x,n:y,h}}

/* ---------- scene ---------- */
const stage=$('stage'),ren=new T.WebGLRenderer({antialias:true});ren.setPixelRatio(Math.min(devicePixelRatio,2));ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;stage.prepend(ren.domElement);
const sc=new T.Scene(),cam=new T.PerspectiveCamera(40,1,.1,600);sc.background=new T.Color(0xc4dde6);sc.fog=new T.Fog(0xc4dde6,60,170);
const sun=new T.DirectionalLight(0xfff0d4,.95);sun.position.set(18,42,16);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-32,right:32,top:32,bottom:-32,near:1,far:120});sun.shadow.bias=-.0006;sun.shadow.normalBias=.05;sc.add(new T.HemisphereLight(0xf2f8ff,0x7d7450,.72),sun);
const LM=(c,o={})=>new T.MeshLambertMaterial({color:c,...o}),M=new T.Matrix4(),q0=new T.Quaternion(),v0=new T.Vector3(),s0=new T.Vector3(),UP=new T.Vector3(0,1,0),col=new T.Color();
function sheet(w,h,x0,y0,d,z,skip){const p=new Float32Array(w*h*3),c=new Float32Array(w*h*3),ix=[];for(let r=0,k=0;r<h;r++)for(let q=0;q<w;q++,k++){p[3*k]=x0+q*d;p[3*k+1]=z(k);p[3*k+2]=-(y0+r*d);const v=rnd(k)*.05;c.set([.46+v,.46+v,.27+v*.6],3*k);if(r<h-1&&q<w-1&&!(skip&&skip(x0+q*d,y0+r*d)))ix.push(k,k+1,k+w,k+1,k+w+1,k+w)}const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('color',new T.BufferAttribute(c,3));g.setIndex(ix);g.computeVertexNormals();const m=new T.Mesh(g,LM(0xffffff,{vertexColors:true}));m.receiveShadow=true;m.castShadow=true;m.frustumCulled=false;sc.add(m);return m}
/* background cells are one metre, so the fine patch is set to whole cells */
const ox=Math.ceil(bx[0]-A.x0)+A.x0,oy=Math.ceil(bx[2]-A.y0)+A.y0,ex=Math.floor(bx[1]-A.x0)+A.x0,ey=Math.floor(bx[3]-A.y0)+A.y0;
sheet(A.w,A.h,A.x0,A.y0,1,k=>A.z_cm[k]/100,(x,n)=>x>=ox-.01&&x<ex-1+.01&&n>=oy-.01&&n<ey-1+.01);
const land=sheet(NW,NH,bx[0],bx[2],Q,k=>g0[k]-0),LP=land.geometry.attributes.position,LC=land.geometry.attributes.color;
const zAt=(x,n)=>{const u=(x-bx[0])/Q,v=(n-bx[2])/Q;if(u<0||v<0||u>=NW-1||v>=NH-1)return gz(x,n);const c=u|0,r=v|0,f=u-c,g=v-r,i=r*NW+c;return(Zv[i]*(1-f)+Zv[i+1]*f)*(1-g)+(Zv[i+NW]*(1-f)+Zv[i+NW+1]*f)*g};
/* trees: 2018 LiDAR positions and heights. Those standing in the cut go in step one */
function trees(list){const n=list.length,tg=new T.CylinderGeometry(.6,1,1,7,1,true);tg.translate(0,.5,0);const grp=new T.Group(),c=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),LM(0xffffff,{flatShading:true,transparent:true,opacity:.42,depthWrite:false}),n*3),t=new T.InstancedMesh(tg,LM(0xa79c88,{transparent:true}),n);list.forEach(([x,y,h],i)=>{const g=gz(x,y),r=.7+h*.13;M.compose(v0.set(x,g-.3,-y),q0.identity(),s0.set(h*.006+.04,h*.8,h*.006+.04));t.setMatrixAt(i,M);for(let k=0;k<3;k++){const a=rnd(i*3+k*7)*6.283;q0.setFromAxisAngle(UP,a);M.compose(v0.set(x+Math.cos(a)*r*.6,g+h*(.78+(rnd(i*5+k)-.5)*.25),-y+Math.sin(a)*r*.6),q0,s0.set(r*.68,h*.15,r*.68));c.setMatrixAt(i*3+k,M);c.setColorAt(i*3+k,col.setHSL(.23+rnd(i*5+k)*.05,.22,.3+rnd(i*17+k)*.1))}});t.castShadow=true;for(const m of[t,c]){m.frustumCulled=false;grp.add(m)}sc.add(grp);return{grp,c,t}}
const stay=trees(A.trees.filter(t=>!t[3])),gone=trees(A.trees.filter(t=>t[3]));
/* bushes, with the distance along the job at which each is cleared */
const bg=(()=>{const g=new T.BufferGeometry(),p=[];for(let k=0;k<7;k++){const a=k*.9,c=Math.cos(a),s=Math.sin(a);p.push(-s*.03,0,c*.03,s*.03,0,-c*.03,c*.3,1,s*.3)}g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(p.map((_,i)=>i%3==1?1:0),3));return g})();
const bush=[];for(let i=0;i<9000;i++){const x=bx[0]-14+rnd(i)*(bx[1]-bx[0]+28),n=bx[2]-14+rnd(i+.3)*(bx[3]-bx[2]+28);let q=null;const c=Math.round((x-bx[0])/Q),r=Math.round((n-bx[2])/Q);if(c>=0&&r>=0&&c<NW&&r<NH){const k=r*NW+c,wt=g0[k]-fin[k]>.02||spw[k]>0||legs.some((l,j)=>F[j].v[k]<1.3&&F[j].v[k]>-1.5-bo(F[j].s[k])&&F[j].o[k]<.3);if(wt)q=Math.abs(F[0].v[k])+F[0].o[k]*9<Math.abs(F[1].v[k])+F[1].o[k]*9?-F[0].s[k]:F[1].s[k]}bush.push([x,n,q,.15+rnd(i*7)*.45,rnd(i*3)*6])}
const bm=new T.InstancedMesh(bg,LM(0xffffff,{side:T.DoubleSide}),bush.length);bush.forEach((b,i)=>bm.setColorAt(i,col.setHSL(.17+rnd(i*5)*.08,.32,.24+rnd(i*13)*.16)));bm.castShadow=bm.receiveShadow=true;bm.frustumCulled=false;sc.add(bm);
let bk=null;function bushes(to){to=Math.round(to*2)/2;if(to===bk)return;bk=to;bush.forEach(([x,n,q,h,a],i)=>{const cut=q!=null&&q<to;q0.setFromAxisAngle(UP,a);M.compose(v0.set(x,gz(x,n)-.02,-n),q0,cut?s0.set(0,0,0):s0.set(.7+h,h,.7+h));bm.setMatrixAt(i,M)});bm.instanceMatrix.needsUpdate=true}

/* ---------- machines ---------- */
const cut=RIGS.pheno({B:.9,track:1}),std=RIGS.pheno(),bug=RIGS.buggy(),dig=RIGS.digger(),rigs={cut,std,bug,dig};for(const k in rigs)sc.add(rigs[k].g);bug.update({h:.17,z:.225,steer:0});bug.kids.forEach(k=>k.g.visible=false);
/* two people with brushcutters */
const crew=[[0x2f6ea8,0xf2b81c],[0xd9481c,0xe9edf0]].map(([shirt,helmet])=>{const g=new T.Group(),p=RIGS.person(g,1.72,{skin:0xc98f68,shirt,pant:0x39424e,helmet}),b=new T.Group();b.position.set(.1,1.0,.18);g.add(b);const s=new T.Mesh(new T.CylinderGeometry(.016,.016,1.75,8),LM(0x59636d));s.rotation.z=PI/2-.56;s.position.set(.5,-.32,0);const h=new T.Mesh(new T.CylinderGeometry(.16,.16,.03,16),LM(0xf2b81c)),e=new T.Mesh(new T.BoxGeometry(.24,.18,.18),LM(0xd9481c));h.position.set(1.24,-.82,0);e.position.set(-.3,.18,0);b.add(s,h,e);sc.add(g);return{g,b,p}});
function walk(c,q,side,t){const j=q<0?0:1,l=legs[j],p=at(l,Math.abs(q)),x=p.x+p.t[1]*side,n=p.n-p.t[0]*side,h=j?Math.atan2(p.t[1],p.t[0]):Math.atan2(-p.t[1],-p.t[0]),k=Math.sin(t*5)*.2,sw=Math.sin(t*2.4)*.4;c.g.visible=c.b.visible=true;c.s.visible=false;c.g.position.set(x,zAt(x,n),-n);c.g.rotation.y=h;c.b.rotation.y=sw;c.p.pose({hip:[0,.86,0],lean:.12,feet:[[k,.08,.1],[-k,.08,-.1]],hands:[[.42*Math.cos(sw),.92,.18-.42*Math.sin(sw)],[.1,1.02,.24]],look:sw*.5,stand:1})}
/* ---------- stone ---------- */
let share=.6;const slabG=(()=>{const g=new T.BoxGeometry(1,1,1),a=g.attributes.position;for(let i=0;i<a.count;i++){const k=(a.getX(i)>0)*4+(a.getY(i)>0)*2+(a.getZ(i)>0);a.setXYZ(i,a.getX(i)*(1-.16*rnd(k+3)),a.getY(i)*(1-.12*rnd(k+31)),a.getZ(i)*(1-.2*rnd(k+57)))}const h=g.toNonIndexed();h.computeVertexNormals();return h})();
const stoneCol=i=>col.setHSL(.07+rnd(i*3)*.04,.09+rnd(i*7)*.1,.42+rnd(i*11)*.2),cellOf=(x,n)=>{const c=Math.round((x-bx[0])/Q),r=Math.round((n-bx[2])/Q);return c<0||r<0||c>=NW||r>=NH?-1:r*NW+c};
/* the edge: two stones thick, joints staggered, each course set in a little. Sorted in the order it is laid */
const wall=[];{const lay=(x,n,ya,yaw,q,off,i0)=>{const k=cellOf(x,n);if(k<0||g0[k]-fin[k]>.06)return;const g=g0[k];if(g>ya-.03)return;const top=ya+KERB,nc=Math.ceil((top-g+.08)/.115);for(let c=0;c<nc;c++)wall.push({x,n,y:top-(nc-c-.5)*.115,yaw,q,p:Math.min(TRIPS-1,Math.floor((c+.5)/nc*TRIPS)),c,off,i:i0*7+c})};let id=0;
 legs.forEach((l,j)=>{for(let s=1.2;s<l.len;s+=.205)for(const o of[.1,.3]){const a=at(l,s),m=Math.hypot(...a.t),t=[a.t[0]/m,a.t[1]/m],up=[t[1]*l.up,-t[0]*l.up],v=-1-bo(s)-o,x=a.x+up[0]*v,n=a.n+up[1]*v;if(Math.hypot(x,n)<R1+.5)continue;lay(x,n,a.y,Math.atan2(t[1],t[0]),j?s:-s,o,id++)}});
 for(let a=-1.5;a<1.5;a+=.105)for(const o of[.1,.3]){const b=Math.atan2(-G[1],-G[0])+a,x=Math.cos(b)*(R1+o),n=Math.sin(b)*(R1+o),k=cellOf(x,n);if(legs.some((l,j)=>F[j].v[k]>-1.1&&F[j].v[k]<1.1&&F[j].o[k]<.05))continue;lay(x,n,Y0,b+Math.PI/2,0,o,id++)}
 wall.sort((a,b)=>a.p-b.p||a.q-b.q)}
const wm=new T.InstancedMesh(slabG,LM(0xffffff,{flatShading:true}),wall.length);wall.forEach((w,i)=>{q0.setFromAxisAngle(UP,w.yaw+(rnd(w.i)-.5)*.16);const d=(w.c%2?.5:0)*.205;M.compose(v0.set(w.x+Math.cos(w.yaw)*d,w.y,-(w.n+Math.sin(w.yaw)*d)),q0,s0.set(.2,.118,.19));wm.setMatrixAt(i,M);wm.setColorAt(i,stoneCol(w.i))});wm.castShadow=wm.receiveShadow=true;wm.frustumCulled=false;sc.add(wm);
const wallLaid=(done,q)=>{let a=0,b=wall.length;while(a<b){const m=a+b>>1,w=wall[m];w.p<done||w.p==done&&w.q<q?a=m+1:b=m}return a};
/* slabs showing in the hill, in the cut face and in the spare stone below. Where they lie is illustrative */
const loose=[];for(let i=0;loose.length<9000&&i<60000;i++){const x=bx[0]+1+rnd(i+.11)*(bx[1]-bx[0]-2),n=bx[2]+1+rnd(i+.53)*(bx[3]-bx[2]-2),k=cellOf(x,n);if(k<0)continue;const cut=g0[k]-fin[k]>.03||spw[k]>0;if(!cut&&rnd(i*1.7)>.12)continue;loose.push({x,n,k,u:rnd(i*2.3),w:rnd(i*3.1)})}
const lm=new T.InstancedMesh(slabG,LM(0xffffff,{flatShading:true}),loose.length),base=[];loose.forEach((o,i)=>{q0.setFromEuler(new T.Euler((rnd(i*5)-.5)*.35,rnd(i*9)*6.28,(rnd(i*13)-.5)*.35));M.compose(v0.set(o.x,0,-o.n),q0,s0.set(.15+rnd(i*4)*.08,.1+rnd(i*6)*.08,.1+rnd(i*8)*.1));base.push(M.elements.slice());lm.setColorAt(i,stoneCol(i))});lm.castShadow=lm.receiveShadow=true;lm.frustumCulled=false;sc.add(lm);
const kind=new Uint8Array(NV);/* 0 hill, 1 cut face, 2 track, 3 spare stone */
function slabs(){const e=lm.instanceMatrix.array;loose.forEach((o,i)=>{const t=kind[o.k],on=t==1?o.u<share:t==3?o.u<share*1.1:t==0?o.w<.07+.12*share:false,b=base[i];for(let j=0;j<12;j++)e[16*i+j]=on?b[j]:0;e[16*i+12]=b[12];e[16*i+13]=Zv[o.k]+(t==0?-.01:.03);e[16*i+14]=b[14];e[16*i+15]=1});lm.instanceMatrix.needsUpdate=true}
crew.forEach((c,i)=>{const m=new T.Mesh(slabG,LM(0x8d867c,{flatShading:true}));m.scale.set(.2,.12,.17);m.position.set(.44,.95,0);c.g.add(m);c.s=m;m.castShadow=true});
/* one trip across the shelf and back: lift at the cut face, set down on the edge */
function mason(c,q,i,t){const j=q<0?0:1,l=legs[j],s=Math.abs(q),p=at(l,s),m=Math.hypot(...p.t),up=[p.t[1]/m*l.up,-p.t[0]/m*l.up],f=(t*.42)%1,go=f<.5,k=ease(clamp(((go?f:f-.5)-.12)/.3,0,1)),a=rb(i,s)-.32,b=-.78,v=go?mix(a,b,k):mix(b,a,k),near=Math.abs(k-.5)*2,bend=ease((near-.55)/.45),x=p.x+up[0]*v,n=p.n+up[1]*v,d=go?-1:1,h=Math.atan2(up[1]*d,up[0]*d),w=Math.sin(t*9)*.16*(1-bend),hx=.44+.12*bend,hy=mix(1.0,.34,bend);
 c.g.visible=true;c.b.visible=false;c.g.position.set(x,zAt(x,n),-n);c.g.rotation.y=(go?k>.98:k<.02&&f>.5)?h:h;c.p.pose({hip:[-.12*bend,mix(.86,.62,bend),0],lean:mix(.1,.95,bend),feet:[[w+.05,.08,.12],[-w-.05,.08,-.12]],hands:[[hx,hy,.1],[hx,hy,-.1]],look:0,stand:1});c.s.visible=go?k>.0||f>.08:k<=0&&f<.56;c.s.position.set(hx+.02,hy,0)}
const load=new T.Group();for(let i=0;i<9;i++){const m=new T.Mesh(slabG,LM(0xffffff*0+0x918a80,{flatShading:true}));m.scale.set(.2,.12,.19);m.position.set(-.36+(i%3)*.23,.24+(i>5?.12:0),(((i/3|0)%3)-(i>5?1.5:.5))*.24);m.rotation.y=rnd(i)*.4;m.castShadow=true;load.add(m)}bug.body.add(load);
const fw=new T.Vector3(),rt=new T.Vector3(),u=new T.Vector3(),mb=new T.Matrix4();
function put(r,p,o={}){const c=Math.cos(p.h),s=Math.sin(p.h),l=r.LEN/2,b=r.TR/2,z=(f,q)=>zAt(p.x+c*f+s*q,p.n+s*f-c*q),a=z(l,b),d=z(l,-b),e=z(-l,b),f=z(-l,-b);fw.set(c,((a+d)-(e+f))/2/(2*l),-s).normalize();rt.set(s,((a+e)-(d+f))/2/(2*b),c).normalize();rt.addScaledVector(fw,-rt.dot(fw)).normalize();u.crossVectors(rt,fw).normalize();mb.makeBasis(fw,u,rt);r.g.quaternion.setFromRotationMatrix(mb);r.g.position.set(p.x,(a+d+e+f)/4,-p.n);
 const an=Math.atan2(l,b)*(o.ph||0);r.wheels.forEach(w=>{/* on the spot: front wheels swing one way, rear the other, until all sit on one circle */const S=Math.sign(w.x)*Math.sign(w.z);w.st.rotation.y=an*S;const roll=(o.dist||0)+(o.spin||0)*Math.hypot(l,b)*-Math.sign(w.z)*Math.sign(1);w.w.rotation.z=-roll/w.R});return Math.asin(rt.y)*180/PI}

/* ---------- state at any time ---------- */
let last={};
/* dug: share of the starter shelf dug; done: finished slices; q: how far along the present slice; pack 0..1 */
function surface(dug,done,q,pack,loose){const key=[dug.toFixed(3),done,q.toFixed(2),pack.toFixed(3),loose,share].join();if(last.key==key)return last;const i1=Math.min(TRIPS,done+1),r0=rad(done),r1=rad(i1),pos=mix(-LEN+3,LEN+1.5,dug),full=dug>=1;let moved=0,fill=0;const P=LP.array,C=LC.array,qw=q-3;
 const wp=q>=0?r1:r0,dugPad=pos>1.2;for(let k=0;k<NV;k++){let y=1e9,bl=0,on=false,edge=9;
  if(dug>0)for(let j=0;j<2;j++){const f=F[j],sq=j?f.s[k]:-f.s[k];if(!full&&sq>pos)continue;const R=rb(sq<q?i1:done,f.s[k]),L=-1-bo(f.s[k])*(sq<qw?i1:done)/TRIPS,o=Math.hypot(Math.max(0,f.v[k]-R,L-f.v[k]),f.o[k]);y=Math.min(y,f.y[k]+o*BANK);
   if(f.o[k]==0){const h=(sq<qw?i1:done)/TRIPS,b=bo(f.s[k]);if(f.v[k]<R&&f.v[k]>-1-b&&f.y[k]>g0[k]&&h>0){bl=Math.max(bl,(f.y[k]-g0[k])*h);on=true}else if(f.v[k]>L-.02&&f.v[k]<R+.02){on=true;edge=Math.min(edge,R-f.v[k])}}}
  const x=bx[0]+(k%NW)*Q,n=bx[2]+(k/NW|0)*Q;let pd=9;if(dugPad){pd=Math.hypot(x+G[0]*(R1-wp),n+G[1]*(R1-wp))-wp;y=Math.min(y,Y0+Math.max(0,pd)*BANK);if(pd<.02){on=true;edge=Math.min(edge,-pd)}}
  const h=g0[k];let z=Math.min(h,y);const d=h-z;moved+=d;if(bl&&d<.02){z=h+bl;fill+=bl}Zv[k]=z;kind[k]=on?2:d>.06?1:0;
  const v=rnd(k)*.05;let R=.46+v,Gc=.46+v,B=.27+v*.6;const st=clamp(share*1.25,0,1);
  if(on){const t=rough[k];if(loose&&edge<.5){R=.40+t*.12;Gc=.31+t*.1;B=.23+t*.08;Zv[k]+=.05*(t+.5)*(1-pack)}else{const p=pack;R=mix(.53+t*.12,.60+t*.03,p);Gc=mix(.41+t*.1,.47+t*.03,p);B=mix(.31+t*.08,.35+t*.02,p)}}else if(d>.04){R=mix(.52,.45,st)+v;Gc=mix(.35,.40,st)+v;B=mix(.23,.33,st)+v}
  C[3*k]=R;C[3*k+1]=Gc;C[3*k+2]=B}
 moved*=Q*Q;fill*=Q*Q;const laid=wallLaid(done,done>=TRIPS?99:qw);wm.count=laid;const wv=laid*SLAB;
 /* what is lifted and not used in the edge or behind it, stacked loose with a quarter gaps */
 const heap=Math.max(0,(moved-wv)*1.25-fill);let deep=0;for(let k=0;k<NV;k++){const t=spw[k]*heap;if(t>.012&&kind[k]!=2){Zv[k]+=t*(1+rough[k]*.25*(1-pack));const v=rough[k]*.06,f=Math.min(1,t*14),st=share;C[3*k]=mix(C[3*k],.48+v,f);C[3*k+1]=mix(C[3*k+1],mix(.33,.42,st)+v,f);C[3*k+2]=mix(C[3*k+2],mix(.21,.34,st)+v,f);if(t>.04)kind[k]=3}deep=Math.max(deep,t);P[3*k+1]=Zv[k]}
 LP.needsUpdate=LC.needsUpdate=true;land.geometry.computeVertexNormals();last={key,moved,deep,laid,fill,heap};slabs();return last}
const n0=x=>(Math.round(x/10)*10).toLocaleString('en-AU');
const S={t:0,cam:'over',speed:1},view={th:0,ph:0,d:0,x:0,y:0,z:0};let play=true,test=false,on=true,focus={x:0,n:0,h:0};
function digger(q,i,t){const near=Math.abs(q)<1.2,o={q:near?0:q-Math.sign(q)*1.2,turn:near?(q+1.2)/2.4:0,r:rad(i)},p=pose(o,i);rigs.dig.g.visible=true;put(rigs.dig,p);focus=p;const w=t*2.6;dig.boom.rotation.z=.62+.16*Math.sin(w);dig.stick.rotation.z=-1.75+.3*Math.cos(w);dig.bk.rotation.z=-.5+.6*Math.sin(w+.8);dig.top.rotation.y=.42*Math.sin(w*.5)}
function draw(t){let i=STEPS.length-1;while(i&&t<T0[i])i--;const f=clamp((t-T0[i])/STEPS[i][1],0,1);for(const k in rigs)rigs[k].g.visible=false;for(const p of crew)p.g.visible=false;let c='',hud=[],lean=0;gone.grp.visible=i==0&&f<.55;bushes(i==0?mix(-LEN-3,LEN+3,f):LEN+9);
 const show=(k,p,o)=>{rigs[k].g.visible=true;lean=put(rigs[k],p,o);focus=p},run=o=>o.q+LEN;
 if(i==0){surface(0,0,-99,0,false);const q=clamp(mix(-LEN-3,LEN+3,f)-1.2,-LEN,LEN),p=at(legs[q<0?0:1],Math.abs(q));walk(crew[0],q,.7,t);walk(crew[1],clamp(q-2.4,-LEN,LEN),-.8,t+1);focus={x:p.x,n:p.n,h:h0};c=`People clear the strip by hand. ${A.trees.filter(t=>t[3]).length} mapped trees stand in the cut at this corner.`;hud=[['0','slabs lifted']]}
 else if(i==1){const s=surface(Math.min(1,f*1.02),0,-99,0,true),q=clamp(mix(-LEN+3,LEN+1.5,Math.min(1,f*1.02))-2.3,-LEN+.7,LEN-1);digger(q,0,t);for(const[k,b]of[[0,3],[1,4.6]])if(q-b>-LEN+.5&&Math.abs(q-b)>2)mason(crew[k],q-b,0,t+k*1.1);
  c='A small digger levers out the first slabs and opens a 1.1 m shelf. People sort them: flat ones for the edge, broken ones for fill.';hud=[['1.1 m','shelf width'],[n0(s.moved*share/SLAB),'slabs lifted'],[s.moved.toFixed(0)+' m³','out of the hill']]}
 else if(i==2){const x=Math.min(TRIPS-1e-4,f*TRIPS),n=x|0,g=x-n,q=mix(-LEN+1.5,LEN+3.2,g),s=surface(1,n,q,0,true);digger(clamp(q-1.4,-LEN+.7,LEN-1),n+.5,t);for(const[k,b]of[[0,3.4],[1,5.2]]){const w=q-b;if(w>-LEN+.4&&w<LEN-.3&&Math.abs(w)>1.9)mason(crew[k],w,n+1,t+k*1.1)}
  c=n==0?'The digger works from the top of the face down. Two people carry each flat slab about two metres and lay it on the edge.':n==1?'Each stone sits across the joint of the two below. Broken stone goes in behind, so water drains straight through.':'Last slice. The outer 0.6 m of the track now stands on stone instead of being dug from the hill.';
  hud=[[shelfW(n+g).toFixed(1)+' m','shelf width'],[n0(s.moved*share/SLAB),'slabs lifted'],[n0(s.laid),'laid in the edge'],[s.moved.toFixed(0)+' m³','out of the hill']]}
 else if(i==3){const s=surface(1,TRIPS,99,f,true);if(f<.4){const o=trip(f/.4),p=pose(o,TRIPS,true);show('cut',p,{ph:o.ph,dist:run(o),spin:dH*o.turn});cut.bl.position.y=-.02;cut.tn.position.y=.38;cut.pl.rotation.y=.45*side*(o.q<0?1:-1);c='Now there is something loose for the Phenomobile to plow. It spreads broken stone and soil over the top.'}
  else{const x=(f-.4)/.6*2,n=Math.min(1,x|0),g=x-n,o=trip(n?1-g:g);show('bug',pose(o,TRIPS,true),{ph:o.ph,dist:run(o),spin:dH*o.turn});bug.kids.forEach(k=>k.g.visible=false);load.visible=!n;c=n?'Empty again, it goes back up for more. Nobody rides, and nobody stands on the slope below.':'The buggy, driven by remote, packs the surface and takes spare slabs down the hill, nine at a time, about 85 kg.'}
  hud=[['2.0 m','track width'],[n0(s.laid),'slabs in the edge'],[s.deep.toFixed(1)+' m','deepest spare stone below']]}
 else{const o=trip(f),s=surface(1,TRIPS,99,1,false);show('std',pose(o,TRIPS,true),{ph:o.ph,dist:run(o),spin:dH*o.turn});c=o.q==0?'The full-width Phenomobile turns on a 3.2 m level pad. No loop needed.':'Finished: a 2 m track with a dry-stone edge, driven in and out of the corner forwards.';hud=[['2.0 m','track width'],[n0(s.laid),'slabs in the edge'],['3.2 m','turning pad']]}
 if(i>2)hud.push([Math.abs(lean).toFixed(0)+'°','machine leaning']);say(c);const h=hud.map(x=>`<div><b>${x[0]}</b><span>${x[1]}</span></div>`).join('');if(h!=draw.h)$('hud').innerHTML=draw.h=h;if(document.activeElement!==$('pos'))$('pos').value=t/total*1000;[...$('steps').children].forEach((b,k)=>b.setAttribute('aria-pressed',String(k==i)))}
/* which way the blade swings so soil leaves on the downhill side, driving in */
const side=(()=>{const a=pose({q:-8,turn:0},TRIPS,true),r=[Math.sin(a.h),-Math.cos(a.h)];return gz(a.x+2*r[0],a.n+2*r[1])<gz(a.x-2*r[0],a.n-2*r[1])?-1:1})();

/* ---------- camera ---------- */
const down=Math.atan2(-G[1],-G[0]),mid=(()=>{const a=at(legs[0],LEN*.42),b=at(legs[1],LEN*.42);return{x:(a.x+b.x)/2,n:(a.n+b.n)/2}})();let man={th:0,ph:0,z:1};
function camera(dt,snap){const nar=clamp(1.5/(cam.aspect||1.5),1,2.1),c=S.cam;let w;if(c=='over')w={th:down,ph:.62,d:33*nar,x:mid.x,n:mid.n,y:zAt(mid.x,mid.n)};else if(c=='top')w={th:down,ph:1.45,d:46*nar,x:mid.x,n:mid.n,y:zAt(mid.x,mid.n)};else w={th:down,ph:.42,d:8.5*Math.sqrt(nar),x:focus.x,n:focus.n,y:zAt(focus.x,focus.n)+.6};
 const k=snap?1:1-Math.exp(-dt*3);for(const q of['ph','d','x','y'])view[q]+=(w[q]-view[q])*k;view.z+=(w.n-view.z)*k;view.th+=wrap(w.th-view.th)*k;const th=view.th+man.th,ph=clamp(view.ph+man.ph,.06,1.53),d=view.d*man.z;cam.position.set(view.x+d*Math.cos(ph)*Math.cos(th),view.y+d*Math.sin(ph),-(view.z+d*Math.cos(ph)*Math.sin(th)));const g=zAt(cam.position.x,-cam.position.z)+.9;if(cam.position.y<g)cam.position.y=g;cam.lookAt(view.x,view.y,-view.z);
 stay.c.visible=gone.c.visible=c=='chase';stay.t.material.opacity=c=='chase'?1:.38;stay.t.castShadow=c=='chase';cam.updateMatrixWorld()}
const paint=()=>ren.render(sc,cam),kick=()=>{draw(S.t);camera(0,true);paint()};
/* ---------- controls ---------- */
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;const setPlay=p=>{play=p;$('play').textContent=p?'Pause':'Play'};
$('steps').innerHTML=STEPS.map((s,i)=>`<button data-i="${i}" aria-pressed="false">${s[0]}</button>`).join('');const seek=t=>{S.t=clamp(t,0,total);if(!play)kick()};
$('steps').onclick=e=>{const b=e.target.closest('[data-i]');b&&seek(T0[+b.dataset.i]+.01)};$('play').onclick=()=>{if(!play&&S.t>=total)S.t=0;setPlay(!play)};$('pos').oninput=e=>seek(e.target.value/1000*total);$('pos').onchange=e=>e.target.blur();$('speed').onchange=e=>S.speed=+e.target.value;
$('views').onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;S.cam=b.dataset.c;man={th:0,ph:0,z:1};for(const x of $('views').children)x.setAttribute('aria-pressed',String(x==b));if(!play)kick()};
const el=ren.domElement,ptr=new Map();el.addEventListener('pointerdown',e=>{ptr.set(e.pointerId,[e.clientX,e.clientY]);el.setPointerCapture(e.pointerId)});for(const k of['pointerup','pointercancel'])el.addEventListener(k,e=>ptr.delete(e.pointerId));
const zoom=f=>{man.z=clamp(man.z*f,.3,2.2)};el.addEventListener('pointermove',e=>{const o=ptr.get(e.pointerId);if(!o)return;if(ptr.size==1){man.th-=(e.clientX-o[0])*.006;man.ph=clamp(man.ph+(e.clientY-o[1])*.005,-1.4,1.2)}else{const b=[...ptr.entries()].find(k=>k[0]!=e.pointerId)[1];zoom(Math.hypot(o[0]-b[0],o[1]-b[1])/Math.max(1,Math.hypot(e.clientX-b[0],e.clientY-b[1])))}ptr.set(e.pointerId,[e.clientX,e.clientY]);if(!play)kick()});el.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(e.deltaY*.001));if(!play)kick()},{passive:false});
new ResizeObserver(()=>{const w=stage.clientWidth,h=stage.clientHeight;ren.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();if(!test)kick()}).observe(stage);new IntersectionObserver(e=>on=e[0].isIntersecting).observe(stage);
function note(){const all=surface(1,TRIPS,99,1,false),rock=all.moved*share,used=all.laid*SLAB,spare=Math.max(0,rock-used),sill=12*(1-GAPS),kg=SLAB*RHO;$('q').innerHTML=[['Taken out of the hill',all.moved.toFixed(0)+' m³, against '+A.cut_m3.toFixed(0)+' m³ if it were all dug'],['Slabs in it, at '+Math.round(share*100)+'%','about '+(Math.round(rock/SLAB/100)*100).toLocaleString('en-AU')+', or '+(rock*RHO/1000).toFixed(0)+' t'],['Laid in the edge at this corner','about '+(Math.round(all.laid/50)*50).toLocaleString('en-AU')+', or '+(used*RHO/1000).toFixed(0)+' t'],['Spare slabs','about '+spare.toFixed(0)+' m³ solid, '+(spare/sill>=1?(spare/sill).toFixed(1)+' times':'about '+Math.round(spare/sill*100)+'% of')+' what the first sill at creek site F needs'],['Buggy loads to move that sill',Math.ceil(sill*RHO/(9*kg)).toLocaleString('en-AU')+', nine slabs each']].map(x=>`<tr><td>${x[0]}</td><td class="n">${x[1]}</td></tr>`).join('');last={}}
note();$('share').onchange=e=>{share=+e.target.value;note();if(!play)kick()};
let t0=0;function frame(t){requestAnimationFrame(frame);const dt=Math.min(.12,(t-t0)/1000);t0=t;if(test||!on||document.hidden)return;if(play){S.t+=dt*S.speed;if(S.t>=total){S.t=total;setPlay(false)}draw(S.t)}else if(calm)return;camera(dt,false);paint()}
if(calm)setPlay(false);kick();requestAnimationFrame(frame);
window.film={S,T0,total,vol,STEPS,rigs,wall,A,surface,shot(t,c='over',m={}){test=true;S.t=t;S.cam=c;man={th:0,ph:0,z:1,...m};draw(t);camera(0,true);paint();return{moved:last.moved,deep:last.deep,cap:$('cap').textContent}},scan(){test=true;const o={};for(let t=0;t<=total;t+=.25){draw(t);const i=STEPS.length-1-[...T0].reverse().findIndex(x=>t>=x);const l=$('hud').textContent.match(/([\d]+)°machine/);if(l)o[STEPS[i][0]]=Math.max(o[STEPS[i][0]]||0,+l[1])}return o}};stage.dataset.ready=1}
})();
