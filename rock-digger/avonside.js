/* Avonside field test: contour-row planting on the drone survey, and forest trail runs on the LiDAR terrain.
   Uses the rover model and sizes from index.html through window.pheno. Coordinates: E, N metres from the scan centre; three.js x=E, y=height, z=-N. */
{
const $=i=>document.getElementById(i),T=window.THREE,P=window.pheno,D2R=Math.PI/180,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const fmt=x=>Math.round(x).toLocaleString('en-AU');
/* bench: width grows with the square root of soil moved; lean falls as the bench widens (straight-line guess) */
const SOIL=45e3,EFF=.5;
const saved=window.claude?.hot?.data?.av||{};
const A={scene:'rows',rows:5,fall:1.5,space:2,water:.15,tank:30,src:0,trail:0,cut:0,tool:3,depth:4,ftank:30,pond:false,winch:false,sb:false,...saved};
window.avState=()=>A;
const say=s=>{$('avcap').textContent=s};
async function get(f,kind){const r=await fetch(f);if(!r.ok)throw Error(f);return kind=='blob'?r.blob():r.json()}
const bytes=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)),i16=s=>new Int16Array(bytes(s).buffer);

function start(S,img){
/* ---------- terrain ---------- */
const gz=i16(S.z),code=bytes(S.code),W=S.w,H=S.h,NO=-32768,X0=S.x0,Y1=S.y1;
const fz=i16(S.far.z),FF=S.far,ins=bytes(FF.inside);
function tri(a,w,h,u,v,k){const c=clamp(Math.floor(u),0,w-2),r=clamp(Math.floor(v),0,h-2),f=u-c,g=v-r,i=r*w+c;const A=a[i],B=a[i+1],C=a[i+w],D=a[i+w+1];return(f+g<1?A+(B-A)*f+(C-A)*g:D+(C-D)*(1-f)+(B-D)*(1-g))*k}
const farZ=(e,n)=>tri(fz,FF.w,FF.h,(e-FF.x0)/8,(FF.y1-n)/8,.1);
const cell=(e,n)=>{const c=Math.round(e-X0),r=Math.round(Y1-n);return c<0||r<0||c>=W||r>=H?-1:r*W+c};
const nearZ=(e,n)=>{const u=e-X0,v=Y1-n;if(u<0||v<0||u>=W-1||v>=H-1)return farZ(e,n);const i=Math.floor(v)*W+Math.floor(u);return gz[i]==NO||gz[i+1]==NO||gz[i+W]==NO||gz[i+W+1]==NO?farZ(e,n)+.6:tri(gz,W,H,u,v,.01)};
const slopeAt=(z,e,n,d)=>[(z(e+d,n)-z(e-d,n))/(2*d),(z(e,n+d)-z(e,n-d))/(2*d)];
/* clearance to rock, tree, building or survey edge, metres */
const clr=new Float32Array(W*H).fill(99);{const q=[];for(let i=0;i<W*H;i++)if(code[i]>1){clr[i]=0}
 for(let pass=0;pass<2;pass++)for(let k=0;k<W*H;k++){const i=pass?W*H-1-k:k,r=i/W|0,c=i%W,s=pass?1:-1;for(const[dr,dc,w]of[[s,0,1],[0,s,1],[s,s,1.414],[s,-s,1.414]]){const R=r+dr,C=c+dc;if(R>=0&&C>=0&&R<H&&C<W)clr[i]=Math.min(clr[i],clr[R*W+C]+w)}}}
const clear=(e,n)=>{const i=cell(e,n);return i<0?0:clr[i]};

/* ---------- contour rows ---------- */
function contour(level){const lv=level*100,seg=new Map(),K=(a,b)=>a<b?a+'_'+b:b+'_'+a,pt=new Map();
 const cross=(a,b)=>{const k=K(a,b);if(!pt.has(k)){const f=(lv-gz[a])/(gz[b]-gz[a]),ea=X0+a%W,na=Y1-(a/W|0),eb=X0+b%W,nb=Y1-(b/W|0);pt.set(k,[ea+(eb-ea)*f,na+(nb-na)*f])}return k};
 const add=(p,q)=>{(seg.get(p)||seg.set(p,[]).get(p)).push(q);(seg.get(q)||seg.set(q,[]).get(q)).push(p)};
 for(let r=0;r<H-1;r++)for(let c=0;c<W-1;c++){const i=r*W+c;for(const t of[[i,i+W,i+1],[i+1,i+W,i+W+1]]){if(t.some(k=>gz[k]==NO))continue;const x=[];for(let k=0;k<3;k++){const a=t[k],b=t[(k+1)%3];if((gz[a]<lv)!=(gz[b]<lv))x.push(cross(a,b))}if(x.length==2)add(x[0],x[1])}}
 const used=new Set(),out=[];const walk=s=>{const L=[pt.get(s)];used.add(s);let c=s;for(;;){const n=seg.get(c).find(k=>!used.has(k));if(!n)break;used.add(n);L.push(pt.get(n));c=n}return L};
 for(const[k,v]of seg)if(v.length==1&&!used.has(k))out.push(walk(k));for(const k of seg.keys())if(!used.has(k))out.push(walk(k));return out}
const cum=p=>{const s=[0];for(let i=1;i<p.length;i++)s.push(s[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));return s};
function line(p){const s=cum(p);return{p,s,len:s[s.length-1],at(d){d=clamp(d,0,this.len);let a=0,b=s.length-1;while(b-a>1){const m=a+b>>1;s[m]<=d?a=m:b=m}const f=(d-s[a])/((s[b]-s[a])||1);return[p[a][0]+(p[b][0]-p[a][0])*f,p[a][1]+(p[b][1]-p[a][1])*f]}}}
function resample(p,d){const l=line(p),o=[];for(let i=0;i<=Math.floor(l.len/d);i++)o.push(l.at(i*d));return o}
function smooth(p,n){return p.map((_,i)=>{const k=Math.min(n,i,p.length-1-i);let x=0,y=0;for(let j=i-k;j<=i+k;j++){x+=p[j][0];y+=p[j][1]}return[x/(2*k+1),y/(2*k+1)]})}
function rowsFor(){const rows=[];let skip=0;for(let r=0;r<A.rows;r++){const ahd=1178.5+r*A.fall,segs=[];for(const c of contour(ahd-S.ahd)){if(c.length<8)continue;const p=smooth(resample(c,.5),6);let cur=[];const end=()=>{if(cur.length>14)segs.push(line(cur));cur=[]};for(const q of p){const k=cell(q[0],q[1]),on=q[0]>8&&k>=0;if(!on){end();continue}if(clear(q[0],q[1])>=1.2)cur.push(q);else{if(code[k]==2)skip+=.5;end()}}end()}rows.push({ahd,segs})}return{rows,skip}}

/* ---------- routing round rocks ---------- */
function route(a,b){const ok=i=>clr[i]>=1&&code[i]<2,near=q=>{let best=-1,bd=1e9;const c=Math.round(q[0]-X0),r=Math.round(Y1-q[1]);for(let y=-8;y<=8;y++)for(let x=-8;x<=8;x++){const C=c+x,R=r+y;if(C<0||R<0||C>=W||R>=H)continue;const i=R*W+C,d=x*x+y*y;if(ok(i)&&d<bd){bd=d;best=i}}return best};
 const s=near(a),g=near(b);if(s<0||g<0)return[a,b];const G=new Map([[s,0]]),from=new Map(),heap=[[0,s]],gc=g%W,gr=g/W|0;
 const push=x=>{heap.push(x);let i=heap.length-1;while(i){const p=i-1>>1;if(heap[p][0]<=heap[i][0])break;[heap[p],heap[i]]=[heap[i],heap[p]];i=p}},pop=()=>{const t=heap[0],l=heap.pop();if(heap.length){heap[0]=l;let i=0;for(;;){let m=i;for(const k of[2*i+1,2*i+2])if(k<heap.length&&heap[k][0]<heap[m][0])m=k;if(m==i)break;[heap[m],heap[i]]=[heap[i],heap[m]];i=m}}return t};
 const done=new Set();while(heap.length){const[,i]=pop();if(i==g)break;if(done.has(i))continue;done.add(i);const c=i%W,r=i/W|0;for(let y=-1;y<=1;y++)for(let x=-1;x<=1;x++){const C=c+x,R=r+y,j=R*W+C;if(!(x||y)||C<0||R<0||C>=W||R>=H||!ok(j))continue;const d=G.get(i)+Math.hypot(x,y)*(1+Math.abs(gz[j]-gz[i])*.012);if(d<(G.get(j)??1e9)){G.set(j,d);from.set(j,i);push([d+Math.hypot(C-gc,R-gr),j])}}}
 if(!from.has(g))return[a,b];const p=[];for(let i=g;i!=null;i=from.get(i))p.push([X0+i%W,Y1-(i/W|0)]);p.reverse();p[0]=a;p[p.length-1]=b;return smooth(resample(p,.5),4)}

/* ---------- the planting job ---------- */
const V=.55,TOOL=85,HOURS=8*3600,HOME=[9.5,24],CREEK=[76,75];let tankPt=HOME,job;
function planRows(){tankPt=+A.src?CREEK:HOME;const FT=+A.src?300:600;const st=P.state(),{rows,skip}=rowsFor(),m=st.r.m+(A.tank-10),w=m*9.81,rr=.1*w,eta=st.q.eta,items=[],pts=[];let tot=0,t=0,used=0,day=1,dayT=0,steep=0,total=0,refills=0,far=0;
 const sun=st.r.pv*1000,perFill=Math.max(1,Math.floor(A.tank/A.water+1e-6));
 const put=(o,dur,wh)=>{if(dayT+dur>HOURS||used+wh>sun){items.push({k:'night',t0:t,t1:t+90,day});t+=90;day++;dayT=0;used=0}o.t0=t;o.t1=t+=dur;o.day=day;o.d0=dayT;dayT+=dur;used+=wh;tot+=wh;o.left=1-used/sun;items.push(o)};
 const drive=(l,a,b,why)=>{const d=Math.abs(b-a);if(d<.02)return;far+=d;const rise=Math.max(0,nearZ(...l.at(b))-nearZ(...l.at(a)));put({k:'drive',l,a,b,why,n:pts.length},d/V,(rr*d+w*rise)/eta/3600+st.q.base*d/V/3600)};
 let pos=tankPt,load=perFill;put({k:'fill',at:tankPt,n:0},FT,FT/3600*st.q.base+(+A.src?10:0));
 const go=(to,why)=>{const l=line(route(pos,to));drive(l,0,l.len,why);pos=to};
 rows.forEach((R,ri)=>{const left=[...R.segs];while(left.length){let bi=0,rev=false,bd=1e9;left.forEach((s,i)=>{for(const f of[false,true]){const q=s.at(f?s.len:0),d=Math.hypot(q[0]-pos[0],q[1]-pos[1]);if(d<bd){bd=d;bi=i;rev=f}}});let s=left.splice(bi,1)[0];if(rev)s=line([...s.p].reverse());
  total+=s.len;const n=Math.floor((s.len-1)/A.space)+1,off=(s.len-(n-1)*A.space)/2;let at=null;
  for(let i=0;i<n;i++){const d=off+i*A.space,q=s.at(d);const g=slopeAt(nearZ,q[0],q[1],1),sl=Math.atan(Math.hypot(...g))/D2R;steep=Math.max(steep,sl);
   if(!load){const back=s.at(at??0);pos=back;go(tankPt,'refill');put({k:'fill',at:tankPt,n:pts.length},FT,FT/3600*st.q.base+(+A.src?10:0));refills++;load=perFill;at=null}
   if(at==null){go(s.at(d),'row');}else drive(s,at,d,'next');
   put({k:'plant',l:s,d,n:pts.length,row:ri,ahd:R.ahd},TOOL,6*Math.sqrt(st.q.augT/60)+1.5+st.q.base*TOOL/3600);pts.push({e:q[0],n:q[1],z:nearZ(...q),row:ri+1,sl});load--;at=d+.4;pos=s.at(at)}}});
 go(tankPt,'home');job={kind:'rows',items,pts,rows,T:t,day,steep,total,refills,skip,perFill,far,st,sun,used:tot};}

/* ---------- forest trails ---------- */
const bends=l=>{const o=[],hd=d=>{const a=l.at(d-1),b=l.at(d+1);return Math.atan2(b[1]-a[1],b[0]-a[0])},turn=i=>{let s=0;for(let k=i-8;k<i+8;k++){const d=hd(k+1)-hd(k);s+=Math.atan2(Math.sin(d),Math.cos(d))}return Math.abs(s)};for(let i=10;i<l.len-10;i++)if(turn(i)>1.9){let b=i,m=0;while(i<l.len-10&&turn(i)>1.9){const v=turn(i);if(v>m){m=v;b=i}i++}o.push(b)}return o};
const TR=[0,5,1].map(i=>S.trails[i]);
const fall=(()=>{/* steepest line down from the top pond */const p=[[455,-105]];for(let i=0;i<420;i++){const q=p[p.length-1],g=slopeAt(farZ,q[0],q[1],6),m=Math.hypot(...g);if(i>100&&m<.16)break;p.push([q[0]-g[0]/m,q[1]-g[1]/m])}return smooth(p,4)})();
const TN=['Bike trail, top pond to Eva\'s pond','South trail, weir to Eva\'s pond','Main machine trail','Straight up the hill'];
const trailPts=i=>{if(i==3)return[...fall].reverse();const p=TR[i].pts,o=[];for(let k=0;k<p.length;k+=2)o.push([p[k],p[k+1]]);return smooth(resample(o,1),2)};
const gauss=(v,s=4)=>v.map((_,i)=>{let a=0,b=0;for(let k=-3*s;k<=3*s;k++){const x=v[i+k];if(x!==undefined){const w=Math.exp(-(k*k)/(2*s*s));a+=x*w;b+=w}}return a/b});/* evens out hairpins, where a built turn would be */
function limits(m0){const st=P.state(),m=m0||st.r.m-10+A.tank,w=m*9.81,F=4*st.q.T/.368;let mot=0,grip=0;for(let a=0;a<45;a+=.1){const n=Math.sin(a*D2R)+.1*Math.cos(a*D2R);if(n<=F/w)mot=a;if(n<=.5*Math.cos(a*D2R))grip=a}return{mot,grip,climb:Math.min(mot,grip),tip:st.r.tip,side:Math.min(st.r.tip*2/3,Math.atan(.5)/D2R*.8),st,w,F,width:Math.max(st.cfg.B+.35,st.width)}}
const trunks=(()=>{const d=i16(S.trees),o=[];for(let i=0;i<d.length;i+=4)o.push([d[i]/10,d[i+1]/10,d[i+2]/10,d[i+3]/10]);return o})();
const lean=s=>Math.atan(Math.tan(Math.abs(s)*D2R)*(1-Math.sqrt(A.cut/100)))/D2R;
function planTrail(){const dry=P.state().r.m-10+(A.tool>=2?12:0),wf=Math.sqrt(A.cut/100),TK=A.ftank,lim=limits(A.trail==3?dry:dry+(A.pond?30:0)),l=line(trailPts(A.trail)),n=Math.floor(l.len),st=[];const straight=A.trail==3;
 for(let i=0;i<=n;i++){const q=l.at(i),a=l.at(i-3),b=l.at(i+3),dx=b[0]-a[0],dy=b[1]-a[1],m=Math.hypot(dx,dy)||1,g=slopeAt(farZ,q[0],q[1],6);st.push({q,gr:Math.atan((g[0]*dx+g[1]*dy)/m)/D2R,sd:Math.atan((g[0]*dy-g[1]*dx)/m)/D2R})}
 if(!straight){const g=gauss(st.map(s=>s.gr));st.forEach((s,i)=>s.gr=g[i])}
 const sbs=bends(l);const items=[];let t=0,wh=0,stop=null,pullS=0,pullN=0;const eta=lim.st.q.eta;
 const leg=(dir)=>{const L=dir>0?st:[...st].reverse();for(let i=0;i<L.length-1;i++){const kg=dry+(straight?0:dir>0?TK*(1-i/n):A.pond?30:0),w=kg*9.81;const gr=L[i].gr*dir,sd=straight?0:lean(L[i].sd);const wl=dir>0&&!straight?limits(kg).climb:lim.climb,pulling=A.winch&&(dir<0||straight)&&gr>Math.min(wl,14);if(dir>0&&A.sb&&!straight&&sbs.includes(i))items.push({k:'sb',i,dir,gr:0,sd:L[i].sd,depth:0,kg,t0:t,t1:t+=90,wh});if(straight&&A.winch&&i%80==0)items.push({k:'rig',i:dir>0?i:n-i,dir,gr,sd:0,depth:0,kg,t0:t,t1:t+=120,wh});if(gr>(pulling?35:wl)){stop={why:'climb',i:dir>0?i:n-i,gr,dir};break}if(sd>lim.side){stop={why:'side',i:dir>0?i:n-i,sd,dir};break}
  const rip=+A.tool&&dir>0&&!straight,v=pulling?.12:gr>5||rip?.35:.55,a=gr*D2R,pull=w*(Math.sin(a)+.1*Math.cos(a)),cap=Math.min(lim.F,.5*w*Math.cos(a))-pull,room=rip?Math.max(0,cap*.8):0,depth=rip?Math.min(A.tool==3?Math.min(4,A.depth):A.depth,room/(2*.85*101.8)):0,draft=A.tool==2&&rip?room:depth*2*.85*101.8+(A.tool==3&&rip?Math.min(150,room):0);if(rip){pullS+=room;pullN++}const e=(Math.max(0,pull+draft)/eta+(lim.st.q.base+(A.tool==3&&rip?60:0))/v)/3600;wh+=e;
  items.push({k:'go',i:dir>0?i:n-i,dir,gr,sd:L[i].sd,depth,kg,pulling,t0:t,t1:t+=1/v,wh})}};
 leg(1);if(!stop&&!straight){items.push({k:'turn',i:n,dir:1,t0:t,t1:t+=A.pond?240:30,wh});if(A.pond)wh+=10;leg(-1)}
 let pinch=0;const hw=lim.width/2+.35;const near=trunks.filter(k=>k[0]>350);for(const k of near){let d=9;for(let i=0;i<st.length;i+=1){const q=st[i].q,e=Math.abs(q[0]-k[0])+Math.abs(q[1]-k[1]);if(e<4)d=Math.min(d,Math.hypot(q[0]-k[0],q[1]-k[1]))}if(d<hw)pinch++}
 if(stop)items.push({k:'stop',i:stop.i,dir:stop.dir,gr:st[stop.i].gr*stop.dir,sd:st[stop.i].sd,t0:t,t1:t+=60,wh});
 const deps=items.filter(x=>x.depth>0).map(x=>x.depth).sort((a,b)=>a-b);const W0=lim.width+.4,area=st.reduce((s,x)=>s+.5*W0*W0*Math.tan(Math.min(35,Math.abs(x.sd))*D2R),0)/st.length,per=(pullN?pullS/pullN:0)/SOIL*EFF,left=area*(1-A.cut/100),passes=per?Math.ceil(left/per):0;
 job={kind:'forest',sbs,dry,area,vol:area*n,passes,perDay:Math.max(1,Math.min(Math.floor(P.state().r.pv*1000/Math.max(1,wh)),Math.floor(HOURS/Math.max(1,t)))),W0,items,l,st,T:t,stop,lim,wh,pinch,n,straight,maxG:Math.max(...st.map(s=>Math.abs(s.gr))),medS:[...st.map(s=>Math.abs(s.sd))].sort((a,b)=>a-b)[st.length>>1],dep:deps.length?deps[deps.length>>1]:0}}

/* ---------- scene ---------- */
const stage=$('avstage'),ren=new T.WebGLRenderer({antialias:true});ren.setPixelRatio(Math.min(devicePixelRatio,2));ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;stage.prepend(ren.domElement);
const sc=new T.Scene(),cam=new T.PerspectiveCamera(40,1,.1,3000),SKY=new T.Color(0xc4dde6),NIGHT=new T.Color(0x141a33);sc.background=SKY.clone();sc.fog=new T.Fog(0xc4dde6,120,900);
const hemi=new T.HemisphereLight(0xf2f8ff,0x7d7450,.72),sun=new T.DirectionalLight(0xfff0d4,.85);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0005;sun.shadow.normalBias=.04;sc.add(hemi,sun,sun.target);
const L=(c,o={})=>new T.MeshLambertMaterial({color:c,...o});
function terrain(w,h,x0,y1,res,z,skip,mat,uv,colr){const p=new Float32Array(w*h*3),u=new Float32Array(w*h*2),ix=[],cl=colr&&new Float32Array(w*h*3);for(let r=0,k=0;r<h;r++)for(let c=0;c<w;c++,k++){const e=x0+c*res,n=y1-r*res;p[3*k]=e;p[3*k+1]=z(k);p[3*k+2]=-n;if(uv){u[2*k]=(e+114.5)/229;u[2*k+1]=1-(115.2-n)/230.5}if(colr)colr(k,cl);if(r<h-1&&c<w-1&&!skip(k,k+1,k+w,k+w+1))ix.push(k,k+w,k+1,k+1,k+w,k+w+1)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('uv',new T.BufferAttribute(u,2));if(cl)g.setAttribute('color',new T.BufferAttribute(cl,3));g.setIndex(ix);g.computeVertexNormals();const m=new T.Mesh(g,mat);m.receiveShadow=true;sc.add(m);return m}
const tex=new T.Texture(img);tex.needsUpdate=true;tex.anisotropy=8;
terrain(W,H,X0,Y1,1,k=>gz[k]==NO?0:gz[k]/100,(...q)=>q.some(k=>gz[k]==NO),L(0xffffff,{map:tex}),true);
const rnd=i=>{const x=Math.sin(i*12.9898)*43758.5453;return x-Math.floor(x)};
terrain(FF.w,FF.h,FF.x0,FF.y1,8,k=>fz[k]/10,(...q)=>q.every(k=>ins[k]),L(0xffffff,{vertexColors:true}),false,(k,c)=>{const v=rnd(k)*.07;c[3*k]=.50+v;c[3*k+1]=.49+v;c[3*k+2]=.29+v*.6});
/* trees */
const M=new T.Matrix4(),q0=new T.Quaternion(),v0=new T.Vector3(),s0=new T.Vector3(),col=new T.Color(),UP=new T.Vector3(0,1,0);
function trees(list,parts,shadow){const n=list.length,cg=new T.IcosahedronGeometry(1,parts>1?1:0),tg=new T.CylinderGeometry(.6,1,1,6,1,true);tg.translate(0,.5,0);const c=new T.InstancedMesh(cg,L(0xffffff,{flatShading:true}),n*parts),t=new T.InstancedMesh(tg,L(0xa79c88),n);
 list.forEach(([x,y,z,h],i)=>{const g=nearZ(x,y),r=.7+h*.15;M.compose(v0.set(x,g-.3,-y),q0.identity(),s0.set(h*.011+.05,h*.78,h*.011+.05));t.setMatrixAt(i,M);for(let k=0;k<parts;k++){const a=rnd(i*3+k*7)*6.283,o=parts>1?r*.6:0,f=parts>1?.68:1;q0.setFromAxisAngle(UP,a);M.compose(v0.set(x+Math.cos(a)*o,g+h*(.74+(parts>1?(rnd(i*5+k)-.5)*.3:0)),-y+Math.sin(a)*o),q0,s0.set(r*f,h*.24*f,r*f));c.setMatrixAt(i*parts+k,M);c.setColorAt(i*parts+k,col.setHSL(.22+rnd(i*5+k)*.06,.2+rnd(i*11)*.12,.27+rnd(i*17+k)*.13))}});
 for(const m of[c,t]){m.castShadow=shadow;m.frustumCulled=false;sc.add(m)}return c}
const nt=[];for(let i=0;i<S.near.length;i+=4)nt.push(S.near.slice(i,i+4));trees(nt,6,true);trees(trunks.filter(t=>t[0]<360),1,false);const canopy=trees(trunks.filter(t=>t[0]>=360),3,true);
{const n=S.rocks.length,m=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),L(0xb3aa98,{flatShading:true}),n);S.rocks.forEach(([x,y,r,h],i)=>{q0.setFromAxisAngle(UP,i);M.compose(v0.set(x,nearZ(x,y)+h*.15,-y),q0,s0.set(r*.8,Math.min(h,1.3)*.6,r*.65));m.setMatrixAt(i,M)});m.castShadow=m.receiveShadow=true;m.frustumCulled=false;sc.add(m)}
/* grass on the planting slope */
{const g=new T.BufferGeometry(),p=[];for(let k=0;k<6;k++){const a=k*1.05,c=Math.cos(a),s=Math.sin(a);p.push(-s*.02,0,c*.02,s*.02,0,-c*.02,c*.13,1,s*.13)}g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(p.map((_,i)=>i%3==1?1:0),3));const N=26000,m=new T.InstancedMesh(g,L(0xffffff,{side:T.DoubleSide}),N);let j=0;for(let i=0;i<N*2&&j<N;i++){const e=5+rnd(i)*105,n=-95+rnd(i+.37)*195,k=cell(e,n);if(k<0||code[k])continue;q0.setFromAxisAngle(UP,rnd(i*3)*6);const h=.1+rnd(i*7)*.2;M.compose(v0.set(e,nearZ(e,n)-.01,-n),q0,s0.set(1,h,1));m.setMatrixAt(j,M);m.setColorAt(j,col.setHSL(.145+rnd(i*5)*.07,.33,.4+rnd(i*13)*.18));j++}m.count=j;m.frustumCulled=false;m.receiveShadow=true;sc.add(m)}
/* house, from the architect's model */
for(const[k,c]of[['roof',0x565d66],['wall',0xe6e1d6]]){const h=S.house[k],p=[];for(let i=0;i<h.v.length;i+=3)p.push(h.v[i]/20,h.v[i+2]/20,-h.v[i+1]/20);const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(h.t);const g2=g.toNonIndexed();g2.computeVertexNormals();const m=new T.Mesh(g2,L(c,{side:T.DoubleSide}));m.castShadow=true;sc.add(m)}
{const m=new T.Mesh(new T.CylinderGeometry(5.6,5.6,2.4,40),L(0x8fa06a));m.position.set(S.tank[0],nearZ(8.5,24)+1.2,-S.tank[1]);m.castShadow=true;sc.add(m)}
/* ribbons */
function ribbon(pts,w,c,lift,z,o={}){const p=[],ix=[],cl=[];pts.forEach((q,i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],m=Math.hypot(dx,dy)||1,x=-dy/m*w/2,y=dx/m*w/2;for(const s of[1,-1]){const e=q[0]+x*s,n=q[1]+y*s;p.push(e,o.flat?o.flat(i):z(e,n)+lift,-n);if(o.col)cl.push(...o.col(i))}if(i)ix.push(2*i-2,2*i-1,2*i,2*i-1,2*i+1,2*i)});const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));if(o.col)g.setAttribute('color',new T.Float32BufferAttribute(cl,3));g.setIndex(ix);const m=new T.Mesh(g,new T.MeshBasicMaterial({color:o.col?0xffffff:c,vertexColors:!!o.col,side:T.DoubleSide,transparent:!!o.op,opacity:o.op||1,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));m.frustumCulled=false;return m}
const pairs=a=>{const o=[];for(let i=0;i<a.length;i+=2)o.push([a[i],a[i+1]]);return o};
const maps=new T.Group();sc.add(maps);for(const b of S.boundary)maps.add(ribbon(resample(pairs(b),4),1,0xd4123f,.35,(e,n)=>Math.max(nearZ(e,n),farZ(e,n))));
for(const[lv,p]of S.working)if(lv==1178.5||lv==1192)maps.add(ribbon(resample(pairs(p),1.5),.5,0xf2b81c,.12,nearZ));
const dyn=new T.Group();sc.add(dyn);let wide,thin,todo,done,seeds,slot,run;
/* seedlings */
const leafG=(()=>{const v=[],nm=[];for(let k=0;k<10;k++){const a=k*2.4,y=.06+k*.02,l=.1-.004*k,c=Math.cos(a),s=Math.sin(a),w=.016;v.push(0,y,0,c*l*.55-s*w,y+.05,s*l*.55+c*w,c*l,y+.045,s*l,0,y,0,c*l,y+.045,s*l,c*l*.55+s*w,y+.05,s*l*.55-c*w);for(let z=0;z<6;z++)nm.push(0,1,0)}for(const a of[0,2.1,4.2]){const c=Math.cos(a)*.006,s=Math.sin(a)*.006;v.push(-c,0,-s,c,0,s,0,.28,0);nm.push(0,1,0,0,1,0,0,1,0)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('normal',new T.Float32BufferAttribute(nm,3));return g})();
const leafM=L(0x4f9a35,{side:T.DoubleSide}),soilM=L(0x6b3a20),wetM=L(0x3f2214);
function dots(pts,c,size){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pts.flatMap(p=>[p.e,p.z+.5,-p.n]),3));const m=new T.Points(g,new T.PointsMaterial({color:c,size:size*ren.getPixelRatio(),sizeAttenuation:false}));m.frustumCulled=false;return m}
/* rover */
let rv=null,N={},wh=[];const holder=new T.Group();sc.add(holder);
function takeRover(){if(rv)holder.remove(rv);rv=P.model();N={};wh=[];rv.rotation.set(0,0,0);rv.traverse(o=>{if(o.userData.p&&o.userData.ex){const p=o.userData.p;o.position.set(p.x,p.y,p.z)}if(o.name=='st')wh.push({st:o,w:o.children.find(c=>c.name=='w')});else if(o.name)N[o.name]=o});rv.traverse(o=>{if(o.name=='arm')o.rotation.y=-o.userData.s*Math.PI/2});N.led.material=new T.MeshBasicMaterial({color:0x333333});N.tb.visible=true;N.carY=P.state().carY;N.car.position.y=N.carY;N.blade.visible=A.scene=='forest'&&A.tool>=2;N.hoodc.position.y=.3;N.tn.position.y=.06;wh.forEach(k=>{k.st.rotation.y=0});holder.add(rv)}
const hole=new T.Group();holder.parent.add(hole);const hd=new T.Mesh(new T.CircleGeometry(.055,24),L(0x140703)),sp=new T.Mesh(new T.TorusGeometry(.1,.035,8,24),soilM);hd.rotation.x=sp.rotation.x=-Math.PI/2;hd.position.y=.035;sp.position.y=.015;const cs=new T.Mesh(leafG,leafM),wet=new T.Mesh(new T.CircleGeometry(.14,24),wetM);wet.rotation.x=-Math.PI/2;wet.position.y=.04;hole.add(hd,sp,cs,wet);hole.traverse(o=>o.castShadow=true);

const RED=[.83,.07,.25],AMB=[.95,.68,.12],GRN=[.24,.62,.24];
function verdict(s,lim){const g=job.straight?Math.abs(s.gr):Math.abs(s.gr),d=job.straight?0:lean(s.sd);return g>lim.climb||d>lim.side?RED:g>lim.climb-3||d>lim.side-3?AMB:GRN}
let benchH=[];const benchW=()=>job.W0*Math.sqrt(A.cut/100);
function build(){dyn.traverse(o=>{if(o!==dyn&&o.geometry&&o.geometry!==leafG)o.geometry.dispose()});dyn.clear();slot=null;if(A.scene=='rows'){planRows();wide=new T.Group();thin=new T.Group();for(const r of job.rows)for(const s of r.segs){wide.add(ribbon(s.p,.55,0xffffff,.1,nearZ));thin.add(ribbon(s.p,.05,0xffffff,.03,nearZ))}todo=dots(job.pts,0x25130b,3.5);done=dots(job.pts,0x1f9a2e,8);
  const n=job.pts.length;seeds=new T.Group();const a=new T.InstancedMesh(leafG,leafM,n),b=new T.InstancedMesh(new T.CylinderGeometry(.13,.17,.04,14),soilM,n);job.pts.forEach((p,i)=>{q0.setFromAxisAngle(UP,i*2.4);M.compose(v0.set(p.e,p.z+.02,-p.n),q0,s0.set(1,1,1));a.setMatrixAt(i,M);b.setMatrixAt(i,M)});a.castShadow=true;a.frustumCulled=b.frustumCulled=false;seeds.add(a,b);dyn.add(wide,thin,todo,done,seeds)}
 else{planTrail();const p=job.st.map(s=>s.q),tan=job.st.map(s=>Math.tan(Math.abs(s.sd)*D2R));benchH=job.st.map((s,i)=>farZ(...s.q)+(A.cut>0&&!job.straight?.12+benchW()*.25*tan[i]:0));if(A.cut>0&&!job.straight)benchH=gauss(benchH,2);wide=new T.Group();thin=new T.Group();
  if(A.cut>0&&!job.straight){const b=ribbon(p,benchW(),0xa98254,0,farZ,{flat:i=>benchH[i]});b.material=L(0xb58d5e,{side:T.DoubleSide});b.geometry.computeVertexNormals();b.receiveShadow=true;dyn.add(b)}
  const c=i=>verdict(job.st[i],job.lim);wide.add(ribbon(p,3.2,0,.7,farZ,{col:c}));const e=ribbon(p,.12,0,0,farZ,{col:c,flat:i=>benchH[i]+.05});thin.add(e);
  for(const t of S.trails)if(t!==TR[A.trail])wide.add(ribbon(resample(pairs(t.pts),3),1.4,0xffffff,.5,farZ,{op:.75}));
  if(+A.tool&&!job.straight){const B=P.state().cfg.B/2;slot=[1,-1].map(s=>ribbon(p.map((q,i)=>{const a=p[Math.max(0,i-1)],b=p[Math.min(p.length-1,i+1)],m=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[q[0]-(b[1]-a[1])/m*B*s,q[1]+(b[0]-a[0])/m*B*s]}),.1,0x2a1308,.05,farZ,A.cut>=60?{flat:i=>benchH[i]+.07}:{}));dyn.add(...slot)}
  dyn.add(wide,thin)}
 makeRocks();
 T1=(job.items.find(i=>i.k=='plant')||{t0:0}).t0;snap=true;ui()}
/* ---------- playback ---------- */
let T1=0,play=true,speed=10,view='follow',snap=true,last=0,on=false,idx=0;const dir={h:0};
const itemAt=t=>{const I=job.items;let a=0,b=I.length-1;while(a<b){const m=a+b+1>>1;I[m].t0<=t?a=m:b=m-1}return a};
const ease=x=>{x=clamp(x,0,1);return x*x*(3-2*x)},ss=(t,a,b)=>ease((t-a)/(b-a));
const F=new T.Vector3(),R3=new T.Vector3(),U3=new T.Vector3(),bm=new T.Matrix4();let odo=0;
function put(q,h,zf,bank){/* seat the rover on four wheel contact points */const st=P.state().cfg,l=st.L/2,b=st.B/2,c=Math.cos(h),s=Math.sin(h),z=(f,r)=>zf(q[0]+c*f+s*r,q[1]+s*f-c*r);const fr=z(l,0),bk=z(-l,0),rt=bank?z(0,b):0,lf=bank?z(0,-b):0;F.set(c,(fr-bk)/(2*l),-s).normalize();R3.set(s,bank?(rt-lf)/(2*b):0,c).normalize();U3.crossVectors(R3,F).normalize();R3.crossVectors(F,U3).normalize();bm.makeBasis(F,U3,R3);rv.quaternion.setFromRotationMatrix(bm);rv.position.set(q[0],(fr+bk)/2,-q[1])}
function step(dt){if(play){T1+=dt*speed*(job.items[idx]?.k=='fill'&&speed>1?8:1);if(T1>=job.T){T1=job.T-.01;play=false;$('avplay').textContent='Replay'}}
 idx=itemAt(T1);const I=job.items[idx],f=clamp((T1-I.t0)/(I.t1-I.t0),0,1),tt=T1-I.t0;let q,h,aug=0,rot=false,hood=.3,led=0x333333,tine=.06,night=0,zf=nearZ,bank=true,mv=0,tail='';hole.visible=false;let nDone=I.n??0;
 if(job.kind=='rows'){let l,d,sg=1;if(I.k=='night'){const p=job.items[idx-1];l=p.l;if(l)d=p.k=='plant'?p.d+.4:p.b;else q=p.at;nDone=p.k=='plant'?p.n+1:p.n;night=Math.sin(Math.PI*f)}else if(I.k=='fill'){q=I.at}else if(I.k=='drive'){l=I.l;d=I.a+(I.b-I.a)*f;mv=1}
  else{l=I.l;d=I.d-.4*ss(tt,38,43)+.8*ss(tt,55,60);nDone=I.n+(f>.93?1:0);const dug=ss(tt,2,24);aug=(P.state().full?.69:.47)*(dug-ss(tt,26,37));rot=tt<37;hood=.3-.27*(ss(tt,43,45)-ss(tt,53,55));if(tt>45&&tt<53)led=[0x3355ff,0x33dd55,0xff2a20,0xb01030,0x9a50c0,0xffffff][Math.min(5,(tt-45)/1.34|0)];
   if(f<=.93){const p=job.pts[I.n];hole.visible=true;hole.position.set(p.e,p.z,-p.n);sp.scale.setScalar(.15+.85*dug);hd.visible=dug>.05;cs.visible=tt>60;cs.position.y=.02+.5*(1-ss(tt,60,63));wet.visible=tt>65;wet.scale.setScalar(Math.max(.01,ss(tt,65,80)))}
   tail=tt<38?`Drilling plant ${I.n+1}: 100 mm hole on the ${I.ahd.toFixed(1)} m row`:tt<43||tt>=55&&tt<60?'Rolling one tool along the row':tt<55?'Looking down the hole: moisture, colour, stones':tt<64?'Dropping the seedling plug':tt<80?`Watering, ${Math.round(A.water*1000)} mL`:'Planted and logged at its coordinate'}
  if(l){q=l.at(d);const a=l.at(d-.8),b=l.at(d+.8);h=Math.atan2(b[1]-a[1],b[0]-a[0])}else h=dir.h;
  const side=q&&Math.atan(Math.hypot(...slopeAt(nearZ,q[0],q[1],1)))/D2R;
  say(I.k=='night'?`End of day ${I.day}. Parked on the row; the next sun recharges it.`:I.k=='fill'?+A.src?`At the creek line: the vac is sucking ${A.tank} L aboard through a coarse screen.`:`At the water tank: ${A.tank} L of water, then more plugs loaded by hand.`:I.k=='drive'?({refill:'Tank empty. Driving back to refill, steering round rocks and trees.',row:'Driving to the next stretch of row.',next:`On to plant ${I.n+1}`,home:'Rows finished. Heading home.'})[I.why]:tail);
  const clock=I.d0!=null?8*60+(I.d0+tt)/60:16*60;hud([[`Day ${I.day}, ${clock/60|0}:${String(Math.floor(clock%60)).padStart(2,'0')}`,'work time'],[`${nDone} / ${job.pts.length}`,'planted'],[side.toFixed(0)+'°','ground slope'],[Math.round((I.left??job.items[Math.max(0,idx-1)].left??1)*100)+'%','of day\'s sun left']]);
  done.geometry.setDrawRange(0,nDone);seeds.children.forEach(m=>m.count=nDone)}
 else{const S1=job.st,d=I.k=='go'?I.i+I.dir*f:I.i;q=job.l.at(d);const a=job.l.at(d-1.2),b=job.l.at(d+1.2);h=Math.atan2(b[1]-a[1],b[0]-a[0]);if(I.dir<0)h+=Math.PI;const tail=job.straight&&A.winch;if(tail)h+=Math.PI;if(I.k=='turn')h+=Math.PI*ease(f);mv=I.k=='go'?1:0;
  if(A.cut>0&&!job.straight){bank=A.cut<60;const l0=job.l,c=Math.cos(h),s=Math.sin(h);zf=(e,n)=>{const g=(e-q[0])*c+(n-q[1])*s,x=clamp(d+g*I.dir,0,job.n-.001),i=Math.floor(x);const c0=benchH[i]+(benchH[Math.min(job.n,i+1)]-benchH[i])*(x-i);if(!bank)return c0;const w=(e-q[0])*s-(n-q[1])*c;return c0+(farZ(e,n)-farZ(q[0]+g*c,q[1]+g*s))*(1-Math.sqrt(A.cut/100))}}else zf=farZ;
  if(I.depth>0&&I.dir>0)tine=-.24-I.depth*.01;if(slot){let k=0;if(I.dir<0)k=job.n;else k=Math.floor(d-1);slot.forEach(s=>s.geometry.setDrawRange(0,Math.max(0,k)*6));}
  const sd=job.straight?0:lean(I.sd),lim=job.lim;hud([[(I.gr>0?'+':'')+I.gr.toFixed(0)+'°',I.pulling?'climb, on the winch':'climb, wheels to '+lim.climb.toFixed(0)+'°'],[sd.toFixed(0)+'°','sideways lean, limit '+lim.side.toFixed(0)+'°'],[Math.round(d)+' m','of '+job.n+' m'],[Math.max(0,100-I.wh/(P.state().full?48:14.4)).toFixed(0)+'%','battery left'],[Math.round(I.kg?I.kg-job.dry:0)+' L','water aboard']],[I.k=='stop'&&job.stop.why=='climb',sd>lim.side]);
  if(I.k=='stop'){mv=job.stop.why=='climb'?.6:0;say(job.stop.why=='climb'?`Stopped. A ${job.stop.gr.toFixed(0)}° climb is past the ${lim.climb.toFixed(0)}° limit: ${lim.mot<lim.grip?'the motors stall':'the tyres slip'}.`:`Stopped. The hill leans ${job.stop.sd.toFixed(0)}° sideways here and the limit is ${lim.side.toFixed(0)}°. It needs a wider bench: move “Bench cut so far” up.`)}
  else if(I.k=='sb'){const c=(tt%9)/9;aug=.47*(ss(c,.1,.45)-ss(c,.55,.9));rot=1}rope(I,d);say(I.k=='sb'?'Drilling the turn: about 120 holes loosen a 3 m pad. The real job takes about 1.5 hours; shown short.':I.k=='rig'?'Moving the rope up to the next tree, wide strap round the trunk.':I.pulling?`Winching itself up ${I.gr.toFixed(0)}°, wheels helping. Rope load about ${(I.kg*9.81*(Math.sin(I.gr*D2R)+.1*Math.cos(I.gr*D2R))/1000).toFixed(1)} kN if the wheels slip.`:I.k=='turn'?(A.pond?`At the bottom. The vac is filling with 30 L for the climb home.`:'At the bottom with the tank empty. Turning for the climb home.'):I.dir<0||job.straight?'Climbing home on its own motors, tine up.':I.depth>0?(A.tool==3?`Tines ${I.depth.toFixed(0)} cm deep lift the rocks, the tilted auger kicks them aside and the rake rolls them to the downhill edge.`:A.tool==2?`Cutting pass: tines ${I.depth.toFixed(0)} cm deep loosen the soil, the angled blade throws it to the downhill side.`:`Both tines down, about ${I.depth.toFixed(0)} cm each in loam. Gravity helps pull.`):'Heading down the trail.')}
 const dh=Math.atan2(Math.sin(h-dir.h),Math.cos(h-dir.h));dir.h=snap?h:dir.h+dh*(1-Math.exp(-dt*Math.max(4,speed*.5)));put(q,dir.h,zf,bank);
 const roll=mv*Math.min(dt*speed*V/.368,.5)*(play?1:0);wh.forEach((k,i)=>{k.w.rotation.z-=roll;const c=P.state().cfg,sp=I.k=='turn'?(i==0||i==3?1:-1)*Math.atan(c.L/c.B):(i<2?1:-1)*clamp(dh*1.2,-.45,.45);k.st.rotation.y+=(sp-k.st.rotation.y)*.15});
 const lay=job.kind=='forest'&&I.k=='go'&&I.dir>0&&A.tool==3&&!job.straight;tilt+=((lay?1:0)-tilt)*(snap?1:.12);const al=P.state().full?.8:.6;N.auger.rotation.order='ZYX';N.auger.rotation.z=-tilt*Math.PI/4;aug=aug*(1-tilt)+tilt*(N.carY-al*Math.cos(Math.PI/4)+.03);if(lay){rot=1;hood=.62}N.car.position.y=N.carY-aug;if(rot&&play)N.auger.rotation.y-=dt*(I.sd>0||!lay?9:-9);N.hoodc.position.y=hood;stones(I,job.kind=='forest'&&I.dir!=null?(I.k=='go'?I.i+I.dir*f:I.i):0);N.led.material.color.setHex(led);N.tn.position.y+=(tine-N.tn.position.y)*.2;N.blade.visible=job.kind=='forest'&&A.tool>=2;if(job.kind=='forest'&&I.k=='go'){const down=I.dir>0;N.blade.position.y+=((down?.16:.5)-N.blade.position.y)*.2;N.blade.rotation.y=(I.sd>0?1:-1)*.42}if(tine<0&&play)N.reel.rotation.z+=dt*2;
 if(job.kind=='rows')rope3.visible=false;const mapv=view=='map';wide.visible=mapv;thin.visible=!mapv;if(job.kind=='rows'){todo.visible=done.visible=mapv;seeds.visible=!mapv}canopy.visible=!(mapv&&job.kind=='forest');sc.fog.near=mapv?900:120;sc.fog.far=mapv?2600:900;rv.scale.setScalar(mapv?clamp(CT.d/45,1,8):1);
 sc.background.copy(SKY).lerp(NIGHT,night);sc.fog.color.copy(sc.background);hemi.intensity=.72-.45*night;sun.intensity=.85-.75*night;
 if(!mapv){CT.x=rv.position.x;CT.y=rv.position.y+.7;CT.z=rv.position.z}
 const kk=snap?1:1-Math.exp(-dt*6),kp=snap?1:mapv?kk:1-Math.exp(-dt*Math.max(10,speed));for(const k of['th','ph','d'])C[k]+=(CT[k]-C[k])*kk;for(const k of['x','y','z'])C[k]+=(CT[k]-C[k])*kp;snap=false;
 cam.position.set(C.x+C.d*Math.cos(C.ph)*Math.sin(C.th),C.y+C.d*Math.sin(C.ph),C.z+C.d*Math.cos(C.ph)*Math.cos(C.th));const g=nearZ(cam.position.x,-cam.position.z);if(cam.position.y<g+.4)cam.position.y=g+.4;cam.lookAt(C.x,C.y,C.z);
 const r=mapv?170:9;if(sun.shadow.camera.right!=r){Object.assign(sun.shadow.camera,{left:-r,right:r,top:r,bottom:-r,near:1,far:900});sun.shadow.camera.updateProjectionMatrix()}const k=mapv?300:60;sun.target.position.set(C.x,C.y,C.z);sun.position.set(C.x-k*.5,C.y+k*.85,C.z-k*.45);
 if(document.activeElement!==$('avpos'))$('avpos').value=T1/job.T*1000}
/* loose rocks on the trail: illustrative. They move to the downhill edge once the rake has passed. */
let tilt=0,rocksM=null,rockK='';const RG=new T.IcosahedronGeometry(1,0),RM=L(0xb9b0a0,{flatShading:true});
function makeRocks(){rocksM=null;rockK='';if(job.kind!='forest'||job.straight)return;const n=job.n*4;rocksM=new T.InstancedMesh(RG,RM,n);rocksM.castShadow=rocksM.receiveShadow=true;rocksM.frustumCulled=false;for(let i=0;i<n;i++)rocksM.setColorAt(i,col.setHSL(.09,.06+rnd(i)*.08,.5+rnd(i*3)*.25));dyn.add(rocksM)}
function stones(I,d){if(!rocksM)return;const c=P.state().cfg,tail=c.L/2+.95,clears=A.tool>=2,k=I.dir<0?'up':d.toFixed(2);if(k===rockK)return;const jump=rockK===''||snap;const lo=jump||I.dir<0?0:Math.max(0,Math.floor((d-6)*4)),hi=jump||I.dir<0?job.n*4:Math.min(job.n*4,Math.ceil((d+3)*4));rockK=k;const half=(c.B+.45)/2;
 for(let i=lo;i<hi;i++){const s0=(i+rnd(i+.3))/4,st=job.st[Math.min(job.n,Math.round(s0))],q=job.l.at(s0),a=job.l.at(s0-.5),b=job.l.at(s0+.5),m=Math.hypot(b[0]-a[0],b[1]-a[1])||1,rx=(b[1]-a[1])/m,ry=-(b[0]-a[0])/m,down=st.sd>0?-1:1,o0=(rnd(i*7)-.5)*2.6;let o=o0;const g=clears?(I.dir<0?1:ss(d-tail-s0+o0*down*.2,0,1)):0;if(Math.abs(o0)<half)o=o0+(down*(half+.05+rnd(i*5)*.35)-o0)*g;const e=q[0]+rx*o,n=q[1]+ry*o,r=.05+rnd(i*11)*.025,on=A.cut>=60&&Math.abs(o)<benchW()/2;q0.setFromAxisAngle(UP,i+g*3);M.compose(v0.set(e,(on?benchH[Math.min(job.n,Math.round(s0))]:Math.max(farZ(e,n),Math.abs(o)<benchW()/2+.1?0+benchH[Math.min(job.n,Math.round(s0))]-9*(A.cut?0:1):-1e9))+r*.35,-n),q0,s0v.set(r*1.15,r*.75,r));rocksM.setMatrixAt(i,M)}rocksM.instanceMatrix.needsUpdate=true}
const s0v=new T.Vector3();
/* winch rope to the next anchor uphill */
const rg=new T.BufferGeometry();rg.setAttribute('position',new T.BufferAttribute(new Float32Array(75),3));const rope3=new T.Line(rg,new T.LineBasicMaterial({color:0x18b4ff}));rope3.frustumCulled=false;rope3.visible=false;sc.add(rope3);
function rope(I,d){const up=I.pulling||I.k=='rig'||I.k=='sb'&&A.winch;rope3.visible=!!up;if(!up)return;const q=job.l.at(d),b=I.k=='sb'?(()=>{const g=slopeAt(farZ,q[0],q[1],6),m=Math.hypot(...g)||1;return[q[0]+g[0]/m*18,q[1]+g[1]/m*18]})():job.l.at(job.straight?Math.min(job.n,(Math.floor(d/80)+1)*80):Math.max(0,d-25)),c=P.state().cfg,bk=c.L/2+.1,h=dir.h,s=I.k=='sb'?0:job.straight?1:-1,x0=[q[0]-Math.cos(h)*bk*s,q[1]-Math.sin(h)*bk*s],z0=farZ(...x0)+.7,z1=farZ(...b)+.6,A3=rg.attributes.position;for(let i=0;i<25;i++){const f=i/24,e=x0[0]+(b[0]-x0[0])*f,n=x0[1]+(b[1]-x0[1])*f;A3.setXYZ(i,e,Math.max(farZ(e,n)+.12,z0+(z1-z0)*f),-n)}A3.needsUpdate=true}
let hk='';function hud(a,bad=[]){const s=a.map((x,i)=>`<div class="${bad[i]?'bad':''}"><b>${x[0]}</b><span>${x[1]}</span></div>`).join('');if(s!=hk)$('avhud').innerHTML=hk=s}
const C={th:0,ph:.4,d:7,x:0,y:0,z:0},CT={...C};
function setView(v){view=v;const m=v=='map',nar=stage.clientWidth<600?1.3:1;if(m){if(A.scene=='rows')Object.assign(CT,{th:1.25,ph:.72,d:200*nar,x:52,y:-9,z:-6});else{const p=job.st.map(s=>s.q),e=p.map(q=>q[0]),n=p.map(q=>q[1]),a=(Math.min(...e)+Math.max(...e))/2,b=(Math.min(...n)+Math.max(...n))/2,s=Math.max(Math.max(...e)-Math.min(...e),Math.max(...n)-Math.min(...n));Object.assign(CT,{th:1.0,ph:.75,d:Math.max(130,s*1.35)*nar,x:a,y:farZ(a,b),z:-b})}}else Object.assign(CT,A.scene=='rows'?{th:1.0,ph:.3,d:6.6*nar}:{th:1.45,ph:.3,d:8*nar});
 setSpeed(m?(A.scene=='rows'?600:60):10);for(const b of $('avviews').children)b.setAttribute('aria-pressed',b.dataset.v==v);snap=true;kick()}
function setSpeed(s){speed=s;$('avspeed').value=s}
function size(){const w=stage.clientWidth,h=stage.clientHeight;ren.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();kick()}
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;if(calm){play=false;$('avplay').textContent='Play'}
let test=false;const draw=()=>ren.render(sc,cam);function kick(){if(!job||!rv)return;if(!on||calm||test){step(0);draw()}}
function loop(t){requestAnimationFrame(loop);const dt=Math.min(.05,(t-last)/1000);last=t;if(!test&&on&&!document.hidden&&(!calm||play)){step(dt);draw()}}
/* pointer */
const el=ren.domElement,ptr=new Map();el.addEventListener('pointerdown',e=>{ptr.set(e.pointerId,[e.clientX,e.clientY]);el.setPointerCapture(e.pointerId)});for(const k of['pointerup','pointercancel'])el.addEventListener(k,e=>ptr.delete(e.pointerId));
el.addEventListener('pointermove',e=>{const o=ptr.get(e.pointerId);if(!o)return;const dx=e.clientX-o[0],dy=e.clientY-o[1];if(ptr.size==1){if(e.shiftKey&&view=='map'){const k=CT.d*.0014;CT.x-=k*(dx*Math.cos(C.th)+dy*Math.sin(C.th));CT.z-=k*(-dx*Math.sin(C.th)+dy*Math.cos(C.th))}else{CT.th-=dx*.006;CT.ph=clamp(CT.ph+dy*.005,.03,1.5)}}else{const b=[...ptr.entries()].find(k=>k[0]!=e.pointerId)[1];CT.d=clamp(CT.d*Math.hypot(o[0]-b[0],o[1]-b[1])/Math.max(1,Math.hypot(e.clientX-b[0],e.clientY-b[1])),2.5,900)}ptr.set(e.pointerId,[e.clientX,e.clientY]);kick()});
el.addEventListener('wheel',e=>{e.preventDefault();CT.d=clamp(CT.d*Math.exp(e.deltaY*.001),2.5,900);kick()},{passive:false});

/* ---------- controls and results ---------- */
function ui(){const rows=A.scene=='rows';$('avrowsc').hidden=!rows;$('avforc').hidden=rows;for(const b of $('avscenes').children)b.setAttribute('aria-pressed',b.dataset.s==A.scene);
 for(const[k,u]of[['rows',''],['fall',' m'],['space',' m'],['water',' L'],['tank',' L']]){$('av-'+k).value=A[k];$('avo-'+k).textContent=A[k]+u}$('av-trail').value=A.trail;for(const k of['pond','winch','sb'])$('av-'+k).checked=A[k];$('av-src').value=A.src;$('av-cut').value=A.cut;$('avo-cut').textContent=A.cut+'%'+(job.W0&&A.cut?', '+benchW().toFixed(1)+' m wide':'');$('av-tool').value=A.tool;$('av-depth').value=A.depth;$('avo-depth').textContent=A.depth+' cm';$('av-ftank').value=A.ftank;$('avo-ftank').textContent=A.ftank+' L';
 if(rows){const j=job;$('avres').innerHTML=[[fmt(j.pts.length),'plants'],[fmt(j.total)+' m','of row'],[j.day,j.day>1?'days':'day'],[j.refills,'refill trips'],[j.steep.toFixed(0)+'°','steepest slope planted'],[fmt(j.pts.length*A.water)+' L','water'],['~'+(j.total*.0129).toFixed(0)+' kg','drip tape for these rows'],[fmt(j.used/10)/100+' kWh','energy for the job']].map(x=>`<div><b>${x[0]}</b><span>${x[1]}</span></div>`).join('');$('avnote').textContent=j.refills>=3?`${j.perFill} plants use up the ${A.tank} L tank. A bigger tank or a water point on the slope saves the most time.`:'The lowest row goes in first, so refill trips never cross new plants.'}
 else{const l=job.lim,j=job;$('avres').innerHTML=[[l.climb.toFixed(0)+'°','steepest climb'],[l.tip.toFixed(0)+'°','static tip angle'],[l.width.toFixed(2)+' m','overall width'],[j.maxG.toFixed(0)+'°','steepest on this line'],[j.straight?'none':j.medS.toFixed(0)+'°','typical side slope, uncut'],[j.straight?'n/a':j.pinch,'mapped trees to dodge'],[j.straight?'n/a':j.W0.toFixed(2)+' m','full bench width'],[j.straight||A.tool!=2||j.stop?'n/a':j.passes,'cutting passes left'],[j.straight||A.tool!=2||j.stop?'n/a':'~'+Math.ceil(j.passes/j.perDay),j.stop||A.tool!=2?'sunny days of cutting':'sunny days, '+j.perDay+' passes a day'],[j.straight?'n/a':fmt(Math.round(j.vol*(1-A.cut/100)/10)*10)+' m³','soil left to cut'],[j.straight?'n/a':j.sbs.length,'tight turns to drill, one a day']].filter(x=>x[0]!=='n/a'&&x[0]!=='none').map(x=>`<div><b>${x[0]}</b><span>${x[1]}</span></div>`).join('');$('avnote').textContent=j.straight&&!j.stop?`Up on the winch: ${j.items.filter(i=>i.k=='rig').length} rope moves, ${(j.wh/1000).toFixed(2)} kWh, ${(j.T/3600).toFixed(1)} hours with 2 minutes a move shown; allow 10 by hand.`:j.stop?(j.stop.why=='climb'?'Fails on climb. Turn on the winch to try again.':'Too far sideways to work here yet. Someone has to cut a starter bench about 0.7 to 0.9 m wide first.'):`Passes, down and back: ${(j.wh/1000).toFixed(2)} kWh of the ${P.state().full?'4.80':'1.44'} kWh battery.`}
 const B=P.state().cfg;$('avrov').textContent=`${P.state().full?'Full':'Lite'}, ${B.B.toFixed(1)} m track, ${job.kind=='rows'?fmt(P.state().r.m+A.tank-10):fmt(P.state().r.m+A.tank-10)} kg with a full tank`;
 for(const b of $('avsize').children)b.setAttribute('aria-pressed',b.dataset.z==(!P.state().full&&B.B==.9&&B.L==1.8&&B.P=='p1'?'narrow':!P.state().full&&B.B==2&&B.L==2&&B.P=='pc'?'std':!P.state().full&&B.B==1.5&&B.L==1.5&&B.P=='p1'?'sq15':'x'))}
const re=()=>{const v=view;build();if(v=='map'&&A.scene=='forest'){const s=speed;setView('map');setSpeed(s)}play=!calm;$('avplay').textContent=play?'Pause':'Play';kick()};
for(const k of['rows','fall','space','water','tank'])$('av-'+k).addEventListener('input',e=>{A[k]=+e.target.value;re()});
$('av-trail').innerHTML=TN.map((n,i)=>`<option value="${i}">${n}</option>`).join('');$('av-trail').addEventListener('change',e=>{A.trail=+e.target.value;re();setView(view)});
$('av-src').addEventListener('change',e=>{A.src=+e.target.value;re()});for(const k of['cut','tool','depth','ftank'])$('av-'+k).addEventListener('input',e=>{A[k]=+e.target.value;re()});for(const k of['pond','winch','sb'])$('av-'+k).addEventListener('change',e=>{A[k]=e.target.checked;re()});
const setScene=s=>{A.scene=s;view='follow';re();setView('follow')};
$('avscenes').onclick=e=>{const b=e.target.closest('[data-s]');b&&setScene(b.dataset.s)};$('avviews').onclick=e=>{const b=e.target.closest('[data-v]');b&&setView(b.dataset.v)};
$('avsize').onclick=e=>{const b=e.target.closest('[data-z]');if(b)P.set(b.dataset.z=='narrow'?{L:1.8,B:.9,P:'p1'}:b.dataset.z=='sq15'?{L:1.5,B:1.5,P:'p1'}:{L:2,B:2,P:'pc'})};
$('avspeed').onchange=e=>{speed=+e.target.value};$('avplay').onclick=()=>{if(T1>=job.T-1){T1=0;snap=true;play=true}else play=!play;$('avplay').textContent=play?'Pause':'Play';kick()};
$('avpos').addEventListener('input',e=>{T1=Math.min(job.T-.01,e.target.value/1000*job.T);snap=true;kick()});$('avpos').addEventListener('change',e=>e.target.blur());
$('avcopy').onclick=async()=>{const t='id,row,easting_mga55,northing_mga55,height_ahd_m,slope_deg\n'+job.pts.map((p,i)=>[i+1,p.row,(S.e0+p.e).toFixed(2),(S.n0+p.n).toFixed(2),(p.z+S.ahd).toFixed(2),p.sl.toFixed(1)].join(',')).join('\n');try{await navigator.clipboard.writeText(t);$('avcopy').textContent=`Copied ${job.pts.length} points`}catch(e){$('avcopy').textContent='Copy was blocked'}setTimeout(()=>$('avcopy').textContent='Copy planting points',2200)};
window.onRover=()=>{takeRover();re()};
takeRover();build();setView('follow');Object.assign(C,CT);say('');step(0);
const rob=new ResizeObserver(size);rob.observe(stage);const iob=new IntersectionObserver(e=>{on=e[0].isIntersecting});iob.observe(stage);requestAnimationFrame(loop);
window.avTest={nearZ,A,job:()=>job,limits,shot(o){test=true;Object.assign(A,o.a||{});view=o.v||'follow';build();setView(view);if(o.cam)Object.assign(CT,o.cam);T1=o.t!=null?o.t:job.T*o.f;play=false;snap=true;step(0);for(let i=0;i<30;i++)step(.03);draw()}};
$('avstage').dataset.ready=1}

if(!T||!P)say('The 3D library did not load, so this run cannot be shown.');
else Promise.all([get('../phenomobile/avonside.json'),get('../phenomobile/avonside.jpg','blob').then(b=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=URL.createObjectURL(b)}))]).then(([s,i])=>start(s,i)).catch(e=>{console.error(e);say('The Avonside survey did not load. Reload the page to try again.')});
const go=$('goav');if(go)go.onclick=()=>$('avonside').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
}
