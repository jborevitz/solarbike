/* The three vehicles, drawn to scale in metres. x forward, y up, z to the right, ground at y=0.
   window.RIGS = {bike(), pheno(), buggy()}; each returns {g, wheels, ...}. BUG holds the Mountain Buggy's numbers. */
window.BUG=(()=>{
const L=1.8,B=1.5,R=.368,AX=.368,G=9.81;
/* heights (floor clearance, m) of the eight bolt holes, 50 mm apart */
const H=[.12,.17,.22,.27,.32,.37,.42,.47],SEAT=.16;
const cuts=[['Side rail',2,2],['End bar',2,1.3],['Middle bar',2,.92],['Sliding post, drilled every 50 mm',4,.9],['Rear tie bar',1,1.3]];
const strutM=cuts.reduce((a,c)=>a+c[1]*c[2],0);
/* name, kg, height: a = above ground, r = above the floor */
const MASS=[['Four Phenomobile corners: wheel, fork, motors',53.2,'a',.45],['Slotted steel strut frame',strutM*2.6,'r',.25],['Floor, skid plate, tub sides',10,'r',.09],['Bench, two four-point harnesses',9,'r',.3],['Roll cage, steel tube',15,'r',.98],['Solar panel 200 W and mounts',11.3,'r',1.29],['Lever, cross-shaft, four lift chains',6,'r',.15],['Steering wheel, slide rail, sensors',4,'r',.48],['Battery, 24 V 60 Ah',13,'r',.14],['Controllers, solar charger, wiring',9,'r',.16],['Disc brakes and brake bar',5,'a',.33],['Guards, side nets, bumpers, flag',9,'r',.35],['Brackets, bolts, braces',8,'r',.35]];
const KIDS=[['12-year-old',42,.24],['14-year-old',50,.26]];
const GEAR=[['4.5 km/h',1.25,92],['6.5 km/h',1.81,63.6],['8.5 km/h',2.36,48.7]];
const COST=[['Four 26 × 4.0 wheels, tyres, tubes',1088,'listing'],['Four steel fat-bike forks and headsets',1044,'listing'],['Four head-tube brackets, made to slide',560,'estimate'],['Four MY1016Z3 drive motors, two-stage chains',840,'listing'],['Four RoboClaw 2x30A controllers',960,'listing'],['Four worm steering motors, sprockets, sensors',692,'listing'],['Battery, 24 V 60 Ah lithium iron phosphate',560,'estimate'],['Slotted strut, three 6 m lengths',348,'listing'],['Plates, braces, bolts, strut nuts',370,'estimate'],['Fuses, contactor, converters, wiring, box',500,'estimate'],['Solar panel, 200 W, as on the Small trailer',200,'project'],['Solar charger that boosts to 24 V',160,'estimate'],['Mains or trailer charger, 24 V 20 A',190,'estimate'],['Roll cage: steel tube, bending, welding',750,'estimate'],['Bench, headrests, two four-point harnesses',520,'estimate'],['Ratchet lever, cross-shaft, four chains, sprockets',320,'estimate'],['Steering wheel, slide rail, two angle sensors',280,'estimate'],['Four disc brakes, two circuits, brake bar',480,'estimate'],['Floor, skid plate, sides, nets, wheel guards',520,'estimate'],['Drive computer, parent remote stop, beacon',540,'estimate']];
const D=Math.PI/180;
function calc(h,gear=0,kids=true){let m=0,mz=0,spr=0;for(const[,k,t,y]of MASS){m+=k;mz+=k*(t=='a'?y:y+h);if(t=='r')spr+=k}const empty=m;if(kids)for(const[,k,y]of KIDS){m+=k;mz+=k*(y+SEAT+h)}
 const cg=mz/m,w=m*G,F=4*GEAR[gear][2]/R;let mot=0,grip=0;for(let a=0;a<45;a+=.1){if(Math.sin(a*D)+.1*Math.cos(a*D)<=F/w)mot=a;if(Math.sin(a*D)+.1*Math.cos(a*D)<=.5*Math.cos(a*D))grip=a}
 const whm=(.1*w)/.55/3600+25/GEAR[gear][1]/3600,sprN=spr*G;
 return{h,seat:h+SEAT,m,empty,cg,tip:Math.atan(B/2/cg)/D,climb:Math.min(mot,grip),v:GEAR[gear][1],whkm:whm*1000,range:1440*.8/(whm*1000),sun:200*5*.78,lift:sprN,hand:sprN*.0186/.6/.5,strokes:Math.ceil(.05/(2*Math.PI*.0186)*6),top:h+1.31}}
return{L,B,R,AX,H,SEAT,cuts,strutM,MASS,KIDS,GEAR,COST,calc,cost:COST.reduce((a,c)=>a+c[1],0),SIDE:15}})();

if(window.THREE)window.RIGS=(()=>{
const T=THREE,PI=Math.PI,V=(a,b,c)=>new T.Vector3(a,b,c),UP=V(0,1,0);
const M=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.65,metalness:.1,...o});
const mat={al:M(0xc9ced2,{metalness:.35,roughness:.45}),dk:M(0x2b2d31),tyre:M(0x1c1c1e,{roughness:.95}),fork:M(0xd9481c,{roughness:.45}),pv:M(0x10294f,{roughness:.25,metalness:.3}),pvf:M(0xdfe4e8,{metalness:.3}),steel:M(0x8c949b,{metalness:.5,roughness:.4}),box:M(0xf1f1ec),blue:M(0x3c8fc4),green:M(0x3f8f3a),yel:M(0xf2b81c),hose:M(0x161616),ply:M(0xc9a56b,{roughness:.9}),red:M(0xc20f39),seat:M(0x33363c,{roughness:.9}),teal:M(0x1f9f88),post:M(0x59636d,{metalness:.4})};
const mesh=(g,m,p,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p&&p.add(o);return o};
const box=(w,h,d,m,p,x,y,z)=>mesh(new T.BoxGeometry(w,h,d),m,p,x,y,z);
const cyl=(a,b,h,m,p,x,y,z,s=18)=>mesh(new T.CylinderGeometry(a,b,h,s),m,p,x,y,z);
const cz=(r,h,m,p,x,y,z,s=24)=>{const o=cyl(r,r,h,m,p,x,y,z,s);o.rotation.x=PI/2;return o};
const ball=(r,m,p,x,y,z)=>mesh(new T.SphereGeometry(r,16,12),m,p,x,y,z);
/* a round bar whose ends can be moved */
const bar=(r,m,p,r2=r)=>{const o=cyl(r2,r,1,m,p,0,0,0,10);o.set=(a,b)=>{const d=b.clone().sub(a),l=d.length()||1e-4;o.position.copy(a).addScaledVector(d,.5);o.scale.set(1,l,1);o.quaternion.setFromUnitVectors(UP,d.divideScalar(l));return o};return o};
const rod=(a,b,r,m,p)=>bar(r,m,p).set(V(...a),V(...b));

function wheel(R,w,p,o={}){const g=new T.Group();p.add(g);mesh(new T.TorusGeometry(R-w/2,w/2,12,44),mat.tyre,g);const n=34,kn=new T.InstancedMesh(new T.BoxGeometry(.02,.012,w*.86),mat.tyre,n),d=new T.Object3D();for(let i=0;i<n;i++){const q=i/n*2*PI;d.position.set(Math.cos(q)*(R-.004),Math.sin(q)*(R-.004),0);d.rotation.set(0,0,q+PI/2);d.updateMatrix();kn.setMatrixAt(i,d.matrix)}g.add(kn);
 const rr=R-w*.92,rim=mesh(new T.CylinderGeometry(rr,rr,w*.7,36,1,true),mat.steel.clone(),g);rim.material.side=T.DoubleSide;rim.rotation.x=PI/2;for(let i=0;i<18;i++){const q=i/18*2*PI,s=i%2?1:-1;rod([Math.cos(q+.35*s)*.04,Math.sin(q+.35*s)*.04,s*.035],[Math.cos(q)*rr,Math.sin(q)*rr,0],.0024,mat.steel,g).castShadow=false}cz(o.hub||.03,.13,o.hubm||mat.steel,g);return g}
/* Phenomobile corner. out=1 turns the drive to the outside, for the buggy */
function corner(p,sx,sz,L,B,out){const R=.368,Y=.95,c=new T.Group();c.position.set(sx*L/2,0,sz*B/2);p.add(c);rod([0,Y+.07,0],[0,Y-.12,0],.032,mat.al,c);cyl(.045,.045,.09,mat.dk,c,0,Y+.12,0);const st=new T.Group();c.add(st);
 rod([0,Y,0],[0,.79,0],.019,mat.steel,st);box(.06,.05,.24,mat.fork,st,0,.785,0);for(const s of[1,-1])rod([0,.785,s*.1],[0,R,s*.1],.019,mat.fork,st);
 const w=wheel(R,.1,st);w.position.y=R;const k=out?sz:-sz;cz(.105,.006,mat.steel,w,0,0,k*.07,36);if(out)cz(.088,.004,mat.al,w,0,0,k*.082,36);const mo=cz(.05,.12,mat.dk,st,0,.62,k*.165);mo.name='mo';box(.09,.09,.05,mat.steel,st,0,.62,k*.125);for(const s of[1,-1])rod([s*.02,.62,k*.078],[s*.1,R+.02,k*.078],.005,mat.dk,st);if(out)box(.045,.06,.02,mat.red,st,-.07,R+.06,k*.105);return{st,w,x:sx*L/2,z:sz*B/2,R}}
function panel(l,w,p){const g=new T.Group();p.add(g);box(l,.035,w,mat.pvf,g);box(l-.04,.006,w-.04,mat.pv,g,0,.018,0);const nx=Math.round(l/.17),nz=Math.round(w/.17);for(let i=1;i<nx;i++)box(.004,.002,w-.05,mat.pvf,g,-l/2+i*l/nx,.0215,0).castShadow=false;for(let i=1;i<nz;i++)box(l-.05,.002,.004,mat.pvf,g,0,.0215,-w/2+i*w/nz).castShadow=false;return g}

/* ---------- people: simple jointed figures ---------- */
function joint(a,b,l1,l2,pole){const d=b.clone().sub(a);let l=d.length();const mx=(l1+l2)*.998;if(l>mx){b.copy(a).addScaledVector(d,mx/l);d.copy(b).sub(a);l=mx}d.divideScalar(l);const x=(l1*l1-l2*l2+l*l)/(2*l),h=Math.sqrt(Math.max(0,l1*l1-x*x)),q=pole.clone().addScaledVector(d,-pole.dot(d)).normalize();return a.clone().addScaledVector(d,x).addScaledVector(q,h)}
function person(p,H,o){const g=new T.Group();p.add(g);const skin=M(o.skin,{roughness:.8}),shirt=M(o.shirt,{roughness:.9}),pant=M(o.pant,{roughness:.9}),hel=M(o.helmet,{roughness:.35}),shoe=M(0x3a332e);
 const torso=mesh(new T.CylinderGeometry(.092*H,.075*H,1,16),shirt,g),hips=ball(.08*H,pant,g),chest=ball(.09*H,shirt,g),neck=bar(.03*H,skin,g),head=new T.Group();g.add(head);const hd=ball(.062*H,skin,head);hd.scale.set(.95,1.18,.88);const dome=mesh(new T.SphereGeometry(.078*H,20,12,0,2*PI,0,PI*.56),hel,head,-.004*H,.012*H,0);dome.scale.set(1.08,1.02,.96);const pk=box(.05*H,.008*H,.1*H,hel,head,.088*H,.034*H,0);pk.rotation.z=.1;for(const s of[1,-1]){ball(.0075*H,mat.dk,head,.057*H,.004*H,s*.022*H);rod([.0,.02*H,s*.064*H],[.02*H,-.062*H,s*.02*H],.004*H,mat.dk,head)}if(o.hair){const h=ball(.05*H,M(o.hair,{roughness:1}),head,-.045*H,-.055*H,0);h.scale.set(.6,1.2,1)}
 const lim=[1,-1].map(s=>({s,ua:bar(.029*H,shirt,g,.024*H),fa:bar(.022*H,skin,g,.018*H),el:ball(.024*H,skin,g),sh:ball(.034*H,shirt,g),ha:ball(.025*H,skin,g),th:bar(.045*H,pant,g,.035*H),sn:bar(.034*H,pant,g,.024*H),kn:ball(.037*H,pant,g),fo:box(.15*H,.045*H,.055*H,shoe,g)}));
 const belts=[1,-1].map(()=>bar(.013,mat.red,g));
 return{g,H,head,pose(q){const hip=V(...q.hip),t=q.lean,dir=V(Math.sin(t),Math.cos(t),0),fw=V(Math.cos(t),-Math.sin(t),0),top=hip.clone().addScaledVector(dir,.3*H);hips.position.copy(hip);chest.position.copy(top).addScaledVector(dir,-.02*H);chest.scale.set(.75,.6,1.15);torso.position.copy(hip).addScaledVector(dir,.145*H);torso.scale.set(.75,.29*H,1.08);torso.quaternion.setFromUnitVectors(UP,dir);
  const hb=top.clone().addScaledVector(dir,.115*H).addScaledVector(V(1,0,0),.012*H);neck.set(top,hb);head.position.copy(hb);head.rotation.set(0,q.look||0,0);
  lim.forEach((l,i)=>{const sh=top.clone().addScaledVector(dir,-.012*H);sh.z+=l.s*.112*H;const ha=V(...q.hands[i]),el=joint(sh,ha,.17*H,.165*H,V(-.35,-1,l.s*.7));l.sh.position.copy(sh);l.ua.set(sh,el);l.fa.set(el,ha);l.el.position.copy(el);l.ha.position.copy(ha);
   const hj=hip.clone();hj.z+=l.s*.05*H;const an=V(...q.feet[i]),kn=joint(hj,an,.245*H,.235*H,V(q.stand?1:.5,1,l.s*.12));l.th.set(hj,kn);l.sn.set(kn,an);l.kn.position.copy(kn);l.fo.position.copy(an).add(V(.04*H,-.02*H+.0,0));l.fo.rotation.z=q.toe||0;
   belts[i].visible=!!q.belt;if(q.belt)belts[i].set(top.clone().addScaledVector(fw,.07*H).add(V(0,0,l.s*.055*H)),hip.clone().addScaledVector(dir,.03*H).addScaledVector(fw,.075*H).add(V(0,0,l.s*.02*H)))})}}}

/* ---------- Mountain Buggy ---------- */
function buggy(){const{L,B,H:HS,SEAT}=BUG,g=new T.Group(),wheels=[],b=new T.Group();g.add(b);const X=L/2,PZ=B/2-.12,RZ=.46;
 for(const sx of[1,-1])for(const sz of[1,-1]){const c=corner(g,sx,sz,L,B,1);wheels.push(c);
  box(.075,.2,.075,mat.dk,g,sx*X,.9,sz*PZ);box(.05,.07,.09,mat.al,g,sx*X,.93,sz*(B/2-.06));cyl(.014,.014,.13,mat.steel,g,sx*(X+.03),.9,sz*PZ).rotation.z=PI/2;const kb=cyl(.026,.026,.022,mat.red,g,sx*(X+.095),.9,sz*PZ,6);kb.rotation.z=PI/2;
  const fg=new T.CylinderGeometry(.42,.42,.13,26,1,true,PI*.64,PI*.72);fg.rotateX(PI/2);const f=mesh(fg,mat.dk.clone(),c.st,0,.368,0);f.material.side=T.DoubleSide}
 /* sliding body, y measured from the floor */
 for(const s of[1,-1])box(2,.041,.041,mat.post,b,0,.03,s*RZ);for(const x of[X,-X])box(.041,.041,1.3,mat.post,b,x,.03,0);for(const x of[.3,-.55])box(.041,.041,.92,mat.post,b,x,.03,0);
 const holes=new T.InstancedMesh(new T.BoxGeometry(.044,.022,.014),mat.hose,4*15),m4=new T.Matrix4();let n=0;for(const sx of[1,-1])for(const sz of[1,-1]){box(.041,.9,.041,mat.post,b,sx*X,.47,sz*PZ);for(let i=0;i<15;i++)holes.setMatrixAt(n++,m4.makeTranslation(sx*X,.12+i*.05,sz*PZ));rod([sx*X,.62,sz*PZ],[sx*(X-.36),.05,sz*(RZ+.02)],.012,mat.post,b)}b.add(holes);
 box(.041,.041,1.3,mat.post,b,-X,.88,0);
 box(1.34,.012,.9,mat.al,b,.05,.005,0);for(const s of[1,-1]){box(1.26,.24,.02,mat.yel,b,.08,.16,s*.47);box(1.26,.025,.035,mat.dk,b,.08,.285,s*.47)}const nose=box(.02,.3,.92,mat.yel,b,.75,.15,0);nose.rotation.z=-.22;
 for(const s of[1,-1]){box(.44,.07,.42,mat.seat,b,-.33,.125,s*.225);const bk=box(.07,.5,.42,mat.seat,b,-.575,.38,s*.225);bk.rotation.z=.2;const hr=box(.06,.16,.2,mat.seat,b,-.665,.79,s*.225);hr.rotation.z=.12;rod([-.63,.6,s*.225],[-.66,.75,s*.225],.012,mat.steel,b)}
 /* cage and roof */
 const c=mat.fork,r=.019;for(const s of[1,-1]){rod([-.74,.05,s*RZ],[-.74,1.25,s*.42],r,c,b);rod([-.74,1.25,s*.42],[.52,1.25,s*.42],r,c,b);rod([.52,1.25,s*.42],[X,.9,s*PZ],r,c,b);rod([-.74,1.15,s*.42],[-X,.9,s*PZ],r,c,b);for(const x of[-.74,.52])ball(r*1.02,c,b,x,1.25,s*.42);rod([-.74,.62,s*.445],[-.52,.29,s*.47],.012,c,b)}for(const x of[-.74,.52])rod([x,1.25,-.42],[x,1.25,.42],r,c,b);rod([-.74,.68,-.44],[-.74,.68,.44],r,c,b);
 const pn=panel(1.48,.67,b);pn.position.set(-.14,1.295,0);
 /* battery and controls behind the bench */
 box(.24,.2,.44,mat.box,b,-.875+.02,.15,0);box(.2,.1,.3,mat.dk,b,-.85,.31,0);
 rod([1.03,.1,-.5],[1.03,.1,.5],.02,mat.yel,b);for(const s of[1,-1]){rod([1.03,.1,s*.4],[X,.04,s*.4],.016,mat.yel,b);const l=cyl(.04,.04,.04,mat.box,b,X+.03,.42,s*PZ);l.rotation.z=PI/2}
 rod([-X,.9,-.5],[-X-.04,2.0,-.5],.005,mat.box,b);const fl=box(.26,.17,.004,mat.fork,b,-X-.17,1.9,-.5);fl.castShadow=false;
 /* full-width brake bar, slide rail, steering wheel */
 rod([.62,.15,-.38],[.62,.15,.38],.018,mat.red,b);for(const s of[1,-1])rod([.62,.15,s*.36],[.7,.03,s*.36],.012,mat.steel,b);
 rod([.17,.5,-.46],[.17,.5,.46],.017,mat.al,b);for(const s of[1,-1])rod([.17,.5,s*.46],[.3,.05,s*.46],.016,mat.al,b);
 const sw=new T.Group();b.add(sw);sw.position.set(0,0,0);box(.06,.06,.1,mat.dk,sw,.17,.5,0);rod([.16,.51,0],[.03,.57,0],.014,mat.steel,sw);const tilt=new T.Group();tilt.position.set(.02,.575,0);tilt.rotation.z=PI-.45;sw.add(tilt);const spin=new T.Group();tilt.add(spin);const rim=mesh(new T.TorusGeometry(.145,.013,10,32),mat.dk,spin);rim.rotation.y=PI/2;for(const a of[0,2.094,4.189])rod([0,0,0],[0,Math.sin(a+PI/2)*-.14,Math.cos(a+PI/2)*.14],.009,mat.steel,spin);const hb=cyl(.03,.03,.03,mat.fork,spin);hb.rotation.z=PI/2;
 /* lift lever: ratchet handle, cross-shaft, chains to the four posts */
 rod([-.42,.09,-.5],[-.42,.09,.575],.011,mat.steel,b);cz(.045,.03,mat.steel,b,-.42,.09,.555);const lev=new T.Group();lev.position.set(-.42,.09,.58);b.add(lev);rod([0,0,0],[0,.42,0],.012,mat.red,lev);const gr=cyl(.018,.018,.13,mat.dk,lev,0,.47,0);box(.02,.03,.02,mat.steel,lev,0,.38,.015);for(const s of[1,-1]){for(const x of[X-.03,-X+.03])rod([-.42,.09,s*.5],[x,.09,s*(PZ-.03)],.004,mat.hose,b);for(const x of[X-.035,-X+.035])rod([x,.09,s*(PZ-.03)],[x,.8,s*(PZ-.03)],.004,mat.hose,b)}
 const kids=[person(b,1.5,{skin:0xd9a37c,shirt:0x1f9f88,pant:0x3b4a68,helmet:0xf2b81c,hair:0x5a3a22}),person(b,1.63,{skin:0xd9a37c,shirt:0x8a3f8f,pant:0x5b5f52,helmet:0xe9edf0,hair:0x3a2618})];
 const S={h:.17,z:.225,steer:0};
 const api={g,wheels,kids,body:b,S,lev,LEN:L,TR:B,name:'buggy',
  update(o){/* h floor height, z wheel position, steer rad, lift 0..1 kids standing by the lever, pump phase */Object.assign(S,o);b.position.y=S.h;sw.position.z=S.z;spin.rotation.x=S.steer*2.6;lev.rotation.z=-.12-(S.lift?.22+.25*Math.sin(S.pump||0):0);
   const cr=S.steer*2.6,tl=V(-Math.cos(.45),Math.sin(.45),0),u=V(Math.sin(.45),Math.cos(.45),0);const rimP=a=>{const q=a+cr;return[.02+u.x*.145*Math.sin(q)+tl.x*.012,.575+u.y*.145*Math.sin(q),S.z+.145*Math.cos(q)]};
   kids.forEach((k,i)=>{const z=i?.225:-.225,H=k.H;if(S.lift){const y0=-S.h;if(i){lev.updateMatrix();const e=V(0,.47,0).applyMatrix4(lev.matrix);k.pose({hip:[-.62,y0+.49*H,.98],lean:.42,feet:[[-.42,y0+.05,1.1],[-.7,y0+.05,.98]],hands:[[e.x+.02,e.y-.05,e.z+.02],[e.x,e.y+.01,e.z]],look:.9,stand:1})}else k.pose({hip:[1.02,y0+.5*H,1.42],lean:.03,feet:[[1.1,y0+.05,1.44],[.92,y0+.05,1.42]],hands:[[1.12,y0+.46*H,1.6],[.98,y0+.93,1.02]],look:1.3,stand:1});return}
    const hip=[-.36+(i?-.02:.0),SEAT+.075*H,z],ax=hip[0]+.452*H,feet=[1,-1].map(s=>[Math.min(ax,.5),.075,z+s*.085]),mid=Math.abs(S.z)<.13,drv=mid||Math.sign(S.z)==(i?1:-1);let hands;const gz=s=>[.165,.52,z+s*.12];if(mid)hands=i?[gz(1),rimP(-.2)]:[rimP(PI+.2),gz(-1)];else if(drv)hands=[rimP(.15),rimP(PI-.15)];else hands=[gz(1),gz(-1)];k.pose({hip,lean:-.24,feet,hands,look:0,belt:1,toe:.75})})}};
 api.update({});return api}

/* ---------- Phenomobile Lite, tools up ---------- */
function pheno(o={}){const L=1.8,B=o.B||1.5,Y=.95,g=new T.Group(),wheels=[],a=PI/6,w=1.13,l=1.76,ew=w*Math.cos(a),eh=w*Math.sin(a),E=Y+.1;
 for(const s of[1,-1])box(L+.1,.05,.05,mat.al,g,0,Y,s*(B/2-.12));for(const x of[-L/2+.02,-.62,.62,L/2-.02])box(.05,.05,B-.2,mat.al,g,x,Y,0);
 for(const sx of[1,-1])for(const sz of[1,-1]){wheels.push(corner(g,sx,sz,L,B,0));box(.09,.12,.12,mat.al,g,sx*L/2,Y-.02,sz*(B/2-.08))}
 box(l,.045,.045,mat.al,g,0,E+eh-.03,0);if(o.track)panel(l,w,g).position.set(0,E+eh+.02,0);else for(const s of[1,-1]){const p=panel(l,w,g);p.position.set(0,E+eh/2,s*ew/2);p.rotation.x=s*a}for(const x of[-.62,.62])box(.04,eh+.08,.04,mat.al,g,x,Y+eh/2+.04,0);cyl(.012,.012,.16,mat.steel,g,.7,E+eh+.06,0);cyl(.06,.07,.035,mat.box,g,.7,E+eh+.15,0);
 box(.34,.16,.32,mat.box,g,-.6,Y+.105,B*.22);box(.34,.16,.3,mat.yel,g,-.6,Y+.105,-B*.213);
 /* track-cutting outfit: twin tines behind, a swinging plow in front. Each group lifts by its y */
 if(o.track){const tn=new T.Group(),bl=new T.Group(),pl=new T.Group();g.add(tn,bl);for(const s of[1,-1]){box(.5,.04,.04,mat.al,g,-L/2-.2,Y,s*(B/2-.12));box(.05,.95,.03,mat.steel,tn,-L/2-.42,.42,s*B*.42);const t=box(.17,.035,.045,mat.red,tn,-L/2-.36,-.03,s*B*.42);t.rotation.z=.5;box(.36,.045,.045,mat.al,bl,L/2+.16,.62,s*.22);rod([L/2+.32,.62,s*.22],[L/2+.42,.2,s*.18],.02,mat.steel,bl)}box(.05,.05,B+.05,mat.al,g,-L/2-.42,Y,0);pl.position.set(L/2+.46,0,0);bl.add(pl);const bw=mesh(new T.CylinderGeometry(.3,.3,1.05,18,1,true,PI*1.18,PI*.5),mat.yel.clone(),pl,.27,.2,0);bw.material.side=T.DoubleSide;bw.rotation.x=PI/2;return{g,wheels,LEN:L,TR:B,name:'pheno',tn,bl,pl,update(){}}}
 cyl(.14,.14,.4,mat.steel,g,0,Y-.27,-.3,24);cyl(.145,.145,.09,mat.dk,g,0,Y-.03,-.3,24);rod([-.4,Y+.03,.04],[-.4,.34,0],.022,mat.green,g);cyl(.13,.04,.2,mat.green,g,-.4,Y+.12,.08,4);
 for(const s of[1,-1])box(.03,1,.03,mat.al,g,.52,.84,s*.09);box(.05,.04,.24,mat.al,g,.52,1.3,0);box(.05,.04,.24,mat.al,g,.52,.38,0);cyl(.055,.055,.17,mat.dk,g,.4,.95,0);cyl(.012,.012,.5,mat.steel,g,.4,.62,0);for(let i=0;i<6;i++){const f=cyl(.05,.05,.006,mat.steel,g,.4,.42+i*.07,0);f.rotation.z=.25}cyl(.09,.14,.18,mat.dk,g,0,.6,0,24);rod([0,.7,0],[0,Y,0],.014,mat.steel,g);
 box(.05,.05,B+.2,mat.al,g,-L/2-.42,Y,0);for(const s of[1,-1]){box(.5,.04,.04,mat.al,g,-L/2-.2,Y,s*(B/2-.12));box(.05,.62,.022,mat.steel,g,-L/2-.42,.78,s*B/2)}cz(.17,.18,mat.fork,g,-L/2+.17,.72,0);
 rod([L/2+.3,.5,-.4],[L/2+.3,.5,.4],.018,mat.yel,g);for(const s of[1,-1])rod([L/2,Y,s*.35],[L/2+.3,.5,s*.35],.012,mat.al,g);box(.07,.06,.14,mat.dk,g,L/2+.05,Y+.1,0);
 return{g,wheels,LEN:L,TR:B,name:'pheno',update(){}}}

/* ---------- electric bike and Small solar trailer, flat stack ---------- */
function bike(){const g=new T.Group(),f=new T.Group();g.add(f);const R=.35,W=1.25,x0=-W/2,x1=W/2,P=mat.post;
 const wr=wheel(R,.1,f,{hub:.075,hubm:mat.dk});wr.position.set(x0,R,0);const st=new T.Group();st.position.set(x1,0,0);f.add(st);const ax=.27;/* steering head leans back */const wf=wheel(R,.1,st,{hub:.075,hubm:mat.dk});wf.position.y=R;
 for(const s of[1,-1]){rod([0,R,s*.09],[-.16,.86,s*.075],.017,mat.fork,st);rod([x0,R,s*.09],[-.12,.36,s*.05],.014,P,f);rod([x0,R,s*.09],[-.24,.8,s*.03],.012,P,f)}box(.07,.04,.19,mat.fork,st,-.16,.86,0);rod([-.16,.84,0],[-.225,1.05,0],.02,mat.dk,st);rod([-.21,1.06,-.35],[-.21,1.06,.35],.012,mat.dk,st);for(const s of[1,-1])rod([-.21,1.06,s*.25],[-.225,1.06,s*.37],.018,mat.hose,st);
 rod([-.12,.36,0],[-.27,.86,0],.02,P,f);rod([-.12,.36,0],[x1-.19,.86,0],.026,P,f);rod([-.24,.78,0],[x1-.2,.96,0],.02,P,f);box(.3,.17,.1,mat.dk,f,.05,.6,0).rotation.z=.7;box(.27,.05,.15,mat.seat,f,-.3,.9,0);box(.42,.02,.14,P,f,x0-.02,.76,0);for(const s of[1,-1])rod([x0-.15,.76,s*.06],[x0,R,s*.09],.008,P,f);
 const cr=new T.Group();cr.position.set(-.12,.36,0);f.add(cr);cz(.08,.01,mat.steel,cr,0,0,.07);for(const s of[1,-1]){rod([0,0,s*.09],[s*.17,0,s*.09],.011,mat.steel,cr);box(.1,.02,.09,mat.dk,cr,s*.17,0,s*.14)}
 const ad=person(f,1.72,{skin:0xc98f68,shirt:0xd9481c,pant:0x39424e,helmet:0x2f6ea8});
 /* trailer, origin at the hitch */const HX=x0-.22,tr=new T.Group();g.add(tr);const LT=1.42;ball(.03,mat.steel,f,HX,.76,0);rod([0,.76,0],[-.28,.76,0],.025,P,tr);rod([-.28,.76,0],[-.62,.27,0],.025,P,tr);rod([-.6,.28,0],[-2.1,.28,0],.025,P,tr);
 const RW=.28,tw=[];for(const s of[1,-1]){const k=wheel(RW,.08,tr);k.position.set(-LT,RW,s*.4);tw.push(k)}box(.05,.05,.76,P,tr,-LT,.28,0);for(const s of[1,-1]){rod([-.68,.325,s*.31],[-2.14,.325,s*.31],.022,mat.fork,tr);rod([-.68,.325,s*.25],[-2.14,.325,s*.25],.02,mat.teal,tr)}for(let i=0;i<4;i++){const p=panel(1.48,.67,tr);p.position.set(-LT+.0,.375+i*.042,0)}box(.52,.3,.42,mat.ply,tr,-LT+.18,.68,0);box(.54,.03,.44,mat.dk,tr,-LT+.18,.84,0);box(.36,.2,.36,mat.box,tr,-LT-.42,.63,0);for(const x of[.05,.32])box(.03,.33,.46,mat.hose,tr,-LT+x,.69,0);
 const api={g,wheels:[{st,w:wf,R,x:x1,z:0},{st:null,w:wr,R,x:x0,z:0}],tr,tw,RW,LT,HX,f,LEN:W,TR:.4,name:'bike',ped:0,update(o={}){const s=st.rotation.y;cr.rotation.z=-api.ped;const c=Math.cos(api.ped),n=Math.sin(api.ped),bx=x1-.21*Math.cos(s),hd=[1,-1].map(k=>[bx+k*.33*Math.sin(s),1.075,k*.33*Math.cos(s)+.21*Math.sin(s)]);f.rotation.x=o.lean||0;ad.pose({hip:[-.31,.99,0],lean:.3,feet:[1,-1].map(k=>[-.12+k*.17*c-.05,.42-k*.17*n,k*.14]),hands:hd,belt:0})}};
 api.update();return api}
/* ---------- one-metre-wide mini digger, for the starter shelf. Boom, stick and bucket angles in radians ---------- */
function digger(){const g=new T.Group(),top=new T.Group();for(const s of[1,-1]){const t=box(1.35,.3,.2,mat.hose,g,0,.17,s*.39);for(const x of[-.67,.67])cz(.15,.2,mat.hose,g,x,.17,s*.39);t.name='trk'}box(.7,.12,.62,mat.dk,g,0,.3,0);box(.05,.25,.98,mat.steel,g,.86,.17,0);top.position.y=.38;g.add(top);
 box(1.0,.42,.9,mat.yel,top,-.12,.27,0);box(.38,.09,.4,mat.seat,top,-.02,.54,0);box(.08,.4,.4,mat.seat,top,-.24,.74,0);for(const s of[1,-1]){rod([-.5,.45,s*.4],[-.5,1.6,s*.4],.022,mat.dk,top);rod([.3,.45,s*.4],[.3,1.6,s*.4],.022,mat.dk,top)}box(1,.05,.95,mat.yel,top,-.1,1.62,0);
 const dr=person(top,1.72,{skin:0xc98f68,shirt:0xf2b81c,pant:0x39424e,helmet:0xe9edf0});dr.pose({hip:[-.08,.63,0],lean:-.05,feet:[[.28,.52,.12],[.28,.52,-.12]],hands:[[.27,.85,.2],[.27,.85,-.2]],belt:1});
 const boom=new T.Group(),stick=new T.Group(),bk=new T.Group();boom.position.set(.42,.3,0);top.add(boom);box(1.45,.15,.13,mat.yel,boom,.72,0,0);stick.position.set(1.45,0,0);boom.add(stick);box(.95,.11,.1,mat.yel,stick,.47,0,0);bk.position.set(.95,0,0);stick.add(bk);box(.34,.28,.4,mat.steel,bk,.16,-.05,0);for(const z of[-.14,0,.14])box(.1,.03,.04,mat.dk,bk,.36,-.16,z);
 return{g,top,boom,stick,bk,wheels:[],LEN:1.35,TR:.78}}
return{buggy,pheno,bike,digger,person}})();
