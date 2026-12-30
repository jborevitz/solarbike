"""Crossing-site sections and corner options, computed as run on 29 Dec 2026. Paths are from that session: edit them.
Needs TRACK_DEM and TRACK_PREP as in ../design_track.py, and jacobs_creek_sections_1m.csv from pylidarterrain data/dem."""
import sys,csv,pickle;sys.path.insert(0,'/home/claude/solarbike/scripts')
import design_track as D
from design_track import *
raw=gaussian_filter(np.load(os.environ['TRACK_DEM'])['z'].astype(float),.6)
S=[r for r in csv.DictReader(open('/home/claude/work/zip/jacobs_creek_sections_1m.csv'))];C=np.array([[float(r['easting']),float(r['northing'])] for r in S]);cd=np.array([float(r['dist']) for r in S])
G={}
# ---- crossing: rock drive-over weir at the sites
for name,dist in(('F / weir 3',582.5),('H / weir 7',760.),('Weir 9',837.5)):
    j=np.argmin(np.abs(cd-dist));t=C[min(j+3,len(C)-1)]-C[max(j-3,0)];t/=np.hypot(*t);n=np.array([-t[1],t[0]]);n=n if n[1]>0 else -n   # n points north
    o=np.arange(-20,20.01,.25);z=zat(*(C[j]+o[:,None]*n).T,raw);bed=z[np.abs(o)<2.5].min();ob=o[np.abs(o)<2.5][np.argmin(z[np.abs(o)<2.5])]
    along=np.arange(-14,14.01,.25);zl=zat(*(C[j]+ob*n+along[:,None]*t).T,raw)
    # rock in a drive-over weir: crest 3 m wide 1 m above the bed, 1.5:1 upstream, 3:1 downstream
    q=.25;A_,O_=np.meshgrid(np.arange(-8,14,q),np.arange(-14,14,q));g=zat(*(C[j]+O_[...,None]*n+A_[...,None]*t).transpose(2,0,1),raw)
    def rock(h,cw=3.,us=1.5,ds=3.):
        top=bed+h-np.where(A_<-cw/2,(-cw/2-A_)/us,np.where(A_>cw/2,(A_-cw/2)/ds,0));m=np.clip(top-g,0,None);m[np.abs(O_-ob)>9]=0;return m.sum()*q*q
    sp={h:float((o[(o>ob)&(z>bed+h)].min() if ((o>ob)&(z>bed+h)).any() else 20)-(o[(o<ob)&(z>bed+h)].max() if ((o<ob)&(z>bed+h)).any() else -20)) for h in(.5,1.,1.5,2.)}
    G[name]=dict(o=o-ob,z=z-bed,along=along,zl=zl-bed,bed=bed,rock1=rock(1.),rock06=rock(.6),span=sp,xy=C[j])
    print(name,'bed %.1f'%bed,'rock for 1.0 m weir %.0f m3, 0.6 m sill %.0f m3'%(G[name]['rock1'],G[name]['rock06']),'width between banks',sp,'bed fall along creek %.0f%%'%(100*(zl[along>=-5][0]-zl[along<=5][-1])/10))
    for side,sg in(('south',-1),('north',1)):
        k=(np.abs(o-ob)<=14)&((o-ob)*sg>0);x=np.abs(o-ob)[k];zz=(z-bed)[k];i=np.argsort(x);print('   ',side,'bank rise at 4,8,12 m: ',np.round(np.interp([4,8,12],x[i],zz[i]),1))
# ---- corners on a plane hillside
def soil(legs,grad,hw_pad,q=.1):
    a=np.vstack([l[0] for l in legs]);x0,y0=a.min(0)-7;x1,y1=a.max(0)+7;X,Y=np.meshgrid(np.arange(x0,x1,q),np.arange(y0,y1,q));g=grad*Y   # uphill is +Y
    cut=np.full(X.shape,np.inf);fil=np.full(X.shape,-np.inf);on=np.zeros(X.shape,bool)
    for p,y,hw in legs:
        d,i=cKDTree(p).query(np.c_[X.ravel(),Y.ravel()]);d=d.reshape(X.shape);i=i.reshape(X.shape);o=np.maximum(0,d-hw[i]);cut=np.minimum(cut,y[i]+o*CUTB);fil=np.maximum(fil,y[i]-o*FILLB);on|=d<hw[i]
    f=np.minimum(np.maximum(g,np.minimum(fil,cut)),cut);return X,Y,g,f,on,float(np.clip(g-f,0,None).sum()*q*q),float(np.clip(f-g,0,None).sum()*q*q),float((g-f)[on].max())
def corner(kind,grad,g0=.10,L=25.):
    a=np.arcsin(g0/grad);W=2.
    if kind=='zig':
        # legs meet at a point; both run 6 m past it, level, so a machine drives in forwards and leaves backwards
        s=np.arange(0,L+.01,.25);u1=np.array([-np.cos(a),np.sin(a)]);u2=np.array([-np.cos(a),-np.sin(a)]);st=np.arange(0,6.01,.25)
        def leg(u,sg):
            p=np.vstack([(st[::-1][:,None]*[1.,0]),s[1:,None]*u]);y=np.r_[np.zeros(len(st)),sg*s[1:]*g0];lv=W/2*grad*np.cos(a);return p,y-lv,np.full(len(p),W/2)+np.where(p[:,0]>-1.5,.25,0)
        legs=[leg(u1,1),leg(u2,-1)]
    else:
        R_=kind;th=np.pi-2*a;c=np.array([0.,0.]);be=np.pi/2-a+0*a
        # clockwise turn: arrive heading east and down, leave heading west and down
        ph=np.linspace(np.pi/2-a,-np.pi/2+a,60);arc=np.c_[R_*np.cos(ph),R_*np.sin(ph)]
        u=np.array([-np.cos(a),np.sin(a)]);v=np.array([-np.cos(a),-np.sin(a)]);s=np.arange(.25,L+.01,.25)
        p=np.vstack([arc[0]+s[::-1][:,None]*u,arc,arc[-1]+s[:,None]*v]);p=resample(p,.25)
        ss=np.r_[0,np.cumsum(np.hypot(*np.diff(p,axis=0).T))];h=np.unwrap(np.arctan2(*np.gradient(p,axis=0).T[::-1]));zc=grad*p[:,1];lean=grad*np.abs(np.cos(h));mid=ss[-1]/2
        pad=np.abs(ss-mid)<R_*th/2;y,_=profile(ss,zc,lean,pad,W,.12,25.);legs=[(p,y,np.where(pad,1.5,1.))]
    r=soil(legs,grad,1.5);return dict(legs=legs,X=r[0],Y=r[1],g=r[2],f=r[3],on=r[4],cut=r[5],fill=r[6],deep=r[7])
for grad in(.40,.50):
    for kind in(4.5,3.,'zig'):
        c=corner(kind,grad);G[('corner',grad,kind)]=c;base=.5*4*grad*1.5/(1.5-grad);print('hillside %.0f%% corner %s: cut %.0f m3 fill %.0f deepest %.1f m; two plain 25 m legs would be %.0f m3'%(grad*100,kind,c['cut'],c['fill'],c['deep'],base*50))
pickle.dump(G,open('/home/claude/work/geom.pkl','wb'))
