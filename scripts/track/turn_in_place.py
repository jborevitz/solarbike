"""Can the machines turn on the spot, and what does that save on the 13-turn line?

    pip install numpy scipy numba tifffile imagecodecs
    python3 scripts/track/turn_in_place.py PYLIDARTERRAIN_FOLDER
Reads data/track_centreline.csv and the 1 m ground (data/dem in pylidarterrain).
Writes data/track_turn_in_place.csv, data/track_turn_in_place_centreline.csv and forest-track/corner.json.
Heights m AHD, positions MGA zone 55. Calculated, assumes loose ground: the ground model cannot see rock.
"""
import csv, json, os, sys, tempfile
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HERE)); PLT = sys.argv[1]
import tifffile
with tifffile.TiffFile(f'{PLT}/data/dem/avonside_dem_1m.tif') as t:
    z = t.asarray(); tie = t.pages[0].tags['ModelTiepointTag'].value; sc = t.pages[0].tags['ModelPixelScaleTag'].value
assert sc[0] == 1 and np.isfinite(z).all()
tmp = tempfile.mkdtemp(); e0, n1 = tie[3], tie[4]
# creek: only the mapped sections of Jacob's Creek are used here, as a distance check
C = np.array([[float(r['easting']), float(r['northing'])] for r in csv.DictReader(open(f'{PLT}/data/dem/jacobs_creek_sections_1m.csv'))])
ch = np.zeros(z.shape, bool); ch[(n1-C[:, 1]).astype(int), (C[:, 0]-e0).astype(int)] = True
np.savez(tmp+'/dem.npz', z=z, e0=e0, n1=n1, res=1.); np.savez(tmp+'/prep.npz', chan=ch, e0=e0, n1=n1)
os.environ['TRACK_DEM'], os.environ['TRACK_PREP'] = tmp+'/dem.npz', tmp+'/prep.npz'
sys.path.insert(0, f'{ROOT}/scripts')
import design_track as D
from design_track import *

# ---------- 1. do the wheels clear? plan view, metres, one front corner; the other three mirror it
def clearance(L, Bt, parts, tyre=.10, r=.368, a=None):
    """parts: name, x0, x1, z0, z1, y0, y1 boxes. Returns steer angle and gap from the turned tyre to each part."""
    a = np.arctan2(L/2, Bt/2) if a is None else np.radians(a); out = {}                      # wheel must point along the circle round the machine's centre
    u = np.array([np.cos(a), -np.sin(a)]); v = np.array([np.sin(a), np.cos(a)]); c = np.array([L/2, Bt/2])   # u: along the tyre, inward and forward
    for nm, x0, x1, z0, z1, y0, y1 in parts:
        best = 9.
        for y in np.linspace(max(y0, .0), min(y1, 2*r), 12) if y0 < 2*r else []:
            half = np.sqrt(max(0, r*r-(y-r)**2)); q = np.array([(X, Z) for X in np.linspace(x0, x1, 80) for Z in np.linspace(z0, z1, 40)])-c
            k = np.maximum(np.abs(q@u)-half, 0); w = np.maximum(np.abs(q@v)-tyre/2, 0); inside = (k == 0) & (w == 0)
            best = min(best, 0 if inside.any() else np.hypot(k, w).min())
        out[nm] = best
    return np.degrees(a), out
HB = .17   # buggy floor height
BUGGY = [('frame rail', -1, 1, .44, .48, HB+.01, HB+.05), ('end bar', .88, .92, 0, .65, HB+.01, HB+.05), ('sliding post', .88, .92, .61, .65, HB+.02, HB+.92), ('tub side', -.55, .71, .46, .49, HB, HB+.29), ('front bumper', 1.01, 1.05, 0, .52, HB+.08, HB+.12)]
TRIM = [('frame rail', -1, 1, .44, .48, HB+.01, HB+.05), ('end bar', .88, .92, 0, .58, HB+.01, HB+.05), ('sliding post', .88, .92, .54, .58, HB+.02, HB+.92), ('tub side', -.55, .71, .46, .49, HB, HB+.29), ('front bumper', 1.01, 1.05, 0, .42, HB+.08, HB+.12)]
print('buggy as drawn first touches at', next(a for a in range(20, 90) if min(clearance(1.8, 1.5, BUGGY, a=a)[1].values()) == 0), 'degrees of steer')
rows = []
for nm, B_, parts in (('Mountain Buggy, posts 7 cm in, bumper 10 cm shorter each side', 1.5, TRIM), ('Phenomobile, standard', 1.5, []), ('Phenomobile, narrow', .9, []), ('Mountain Buggy as drawn', 1.5, BUGGY)):
    a, g = clearance(1.8, B_, parts); rad = np.hypot(.9, B_/2)
    print(f'{nm}: wheels turn {a:.0f} deg, wheel circle {2*rad+.1:.2f} m across', {k: round(100*v, 1) for k, v in g.items()}, 'cm gaps')
    rows.append((nm, round(a), round(2*rad+.1, 2), min(g, key=g.get) if g else 'none: frame is above the tyres', round(100*min(g.values()), 1) if g else ''))

# ---------- 2. one corner on a plane hillside, same method as site_options.py
CUT, FIL = CUTB, FILLB
PAD = 1.6         # radius of the level pad, m
FLAT = 5.         # both legs stay almost level this far from the point; any less and the lower leg undercuts the upper one
def dig(legs, discs, x0, y0, x1, y1, ground, q=.1, reach=9.):
    X, Y = np.meshgrid(np.arange(x0, x1, q), np.arange(y0, y1, q)); g = ground(X, Y); cut = np.full(X.shape, np.inf); fil = np.full(X.shape, -np.inf); P = np.c_[X.ravel(), Y.ravel()]
    for p, y, hw in legs:
        d, i = cKDTree(p).query(P, distance_upper_bound=reach); ok = np.isfinite(d); i = np.where(ok, i, 0); o = np.where(ok, np.maximum(0, d-np.broadcast_to(hw, len(p))[i]), np.inf).reshape(X.shape); yy = y[i].reshape(X.shape)
        cut = np.minimum(cut, yy+o*CUT); fil = np.maximum(fil, yy-o*FIL)
    for cx, cy, y, r in discs:
        o = np.maximum(0, np.hypot(X-cx, Y-cy)-r); cut = np.minimum(cut, y+o*CUT); fil = np.maximum(fil, y-o*FIL)
    f = np.minimum(np.maximum(g, np.minimum(fil, cut)), cut); return X, Y, g, f
def plane(G, L=25., g0=.10, stub=0.):
    a = max(np.arcsin(g0/G), np.radians(12)); s = np.arange(0, L+.01, .25); lv = G*np.cos(a); legs = []
    for sg in (1, -1): legs.append((s[:, None]*[-np.cos(a), sg*np.sin(a)], sg*np.maximum(0, s-FLAT)*g0-lv*1., 1.))
    X, Y, g, f = dig(legs, [(0, 0, -PAD*G*.5, PAD)], -L-8, -14, 8, 14, lambda x, y: G*y); return np.clip(g-f, 0, None).sum()*.01, np.clip(f-g, 0, None).sum()*.01
for G in (.4, .5): c, f = plane(G); print(f'plane hillside {G:.0%}: turn in place cut {c:.0f} m3, fill {f:.0f} m3')

# ---------- 3. the 13-turn line with every loop replaced by a point turn
R0 = [r for r in csv.DictReader(open(f'{ROOT}/data/track_centreline.csv')) if r['line'] == '13 turns']
p0 = resample(np.array([[float(r['easting']), float(r['northing'])] for r in R0]), .5)
m0, d0 = measure(p0, .12); print('loops, as before:', {k: round(float(m0[k]), 1) for k in ('length_m', 'tight_turns', 'soil_cut_m3', 'soil_fill_m3', 'trees_in_cut', 'm_steeper_than_12pct')})
NPT = int(os.environ.get('POINT_TURNS', 11))      # turns 1..NPT are point turns; the rest keep their loop, on gentle ground
LOOPS = []                                        # centres of the loops that stay
def inloop(l): return np.min([np.hypot(*(l-c).T) for c in LOOPS], axis=0) < 7.5 if LOOPS else np.zeros(len(l), bool)
def solve(legs):
    """One height profile through all the legs; level at each point turn."""
    parts = []; s0 = 0.
    for p in legs:
        s, h = geometry(p); nx, ny = np.sin(h), -np.cos(h); lean = gaussian_filter1d((zat(p[:, 0]+3*nx, p[:, 1]+3*ny)-zat(p[:, 0]-3*nx, p[:, 1]-3*ny))/6, 2); parts.append((s+s0, zat(*p.T), lean, h)); s0 += s[-1]
    # stations: legs share their end point
    s = np.concatenate([a[0][(1 if k else 0):] for k, a in enumerate(parts)]); zc = np.concatenate([a[1][(1 if k else 0):] for k, a in enumerate(parts)]); lean = np.concatenate([a[2][(1 if k else 0):] for k, a in enumerate(parts)])
    piv = np.cumsum([len(p)-1 for p in legs])[:-1]; dp = np.min([np.abs(s-s[k]) for k in piv], axis=0) if len(piv) else np.full(len(s), 99.)
    lo_ = np.concatenate([inloop(l)[(1 if k else 0):] for k, l in enumerate(legs)]); n = len(s); ds = np.diff(s); want = gaussian_filter1d(zc-np.abs(lean)*np.where(lo_, 0, np.where(dp < PAD, .5*PAD, 1.)), 3); I = np.arange(n); J = I[:-1]; K = I[:-2]; rows, cols, vals, rhs = [], [], [], []; o = 0
    def add(r, c, v): rows.append(r+o); cols.append(c); vals.append(np.broadcast_to(v, len(r)).astype(float))
    add(I, I, -1); add(I, n+I, -1); rhs.append(-want); o += n
    add(I, I, 1); add(I, 2*n+I, -1); rhs.append(want); o += n
    mid = (dp[1:]+dp[:-1])/2; add(J, J, 1); add(J, J+1, -1); rhs.append(np.where(mid < FLAT, .01, MAXG)*ds); o += n-1
    add(J, J, 1); add(J, J+1, -1); add(J, 3*n+J, -1); rhs.append(.12*ds); o += n-1
    add(J, J+1, 1); add(J, J, -1); rhs.append(np.zeros(n-1)); o += n-1
    lim = np.where(dp[1:-1] < FLAT+4, .04, .01)*ds[1:]*ds[:-1]          # grade may change faster beside a stopping point
    for sg in (1, -1):
        for a, c in ((0, 1), (1, -2), (2, 1)): add(K, K+a, sg*c)
        rhs.append(lim); o += n-2
    M = coo_matrix((np.concatenate(vals), (np.concatenate(rows), np.concatenate(cols))), (o, 4*n)).tocsr()
    r = linprog(np.r_[np.zeros(n), np.ones(n), 1.6*np.ones(n), np.full(n, 25.)], M, np.concatenate(rhs), bounds=[(None, None)]*n+[(0, None)]*3*n, method='highs'); assert r.status == 0, r.message
    y = r.x[:n]; b = np.r_[0, piv, n-1]; return s, y, zc, lean, [y[b[k]:b[k+1]+1] for k in range(len(legs))], piv
def cutfill(legs, ys, box=None, q=.25, full=False):
    P = np.vstack(legs); x0, y0 = (P.min(0)-10 if box is None else box[:2]); x1, y1 = (P.max(0)+10 if box is None else box[2:])
    r = dig([(p, y, np.where(inloop(p), 1.5, 1.)) for p, y in zip(legs, ys)], [(*legs[k][-1], ys[k][-1], PAD) for k in range(len(legs)-1)], x0, y0, x1, y1, lambda X, Y: zat(X, Y), q)
    return r if full else (np.clip(r[2]-r[3], 0, None).sum()*q*q, np.clip(r[3]-r[2], 0, None).sum()*q*q)
HOLD = 6.         # each leg runs straight this far from the point, m
def bend(p, turns, opt):
    """Cut the loop out. Both legs leave the point straight, opening either side of the contour, then join the old line.
    opt per turn: (metres of old line replaced each side, metres the point sits inside the loop, half the opening angle, twist of the whole corner; degrees)."""
    s, h = geometry(p); at = lambda d: np.array([np.interp(d, s, p[:, 0]), np.interp(d, s, p[:, 1])]); legs = []; prev = None; a0 = 0.
    def join(a, ta, b, tb):
        L_ = np.hypot(*(b-a)); u_ = np.linspace(0, 1, 40)[:, None]; return (2*u_**3-3*u_**2+1)*a+(u_**3-2*u_**2+u_)*L_*ta+(-2*u_**3+3*u_**2)*b+(u_**3-u_**2)*L_*tb
    for t, (w, k, half, twist) in zip(turns, opt):
        c = (at(t-10)+at(t+10))/2; q = at(t); q = q+(c-q)/np.hypot(*(c-q))*k; e, n = q
        ax = (at(t-18)+at(t+18))/2-q; ax /= np.hypot(*ax); tw = np.radians(twist); ax = np.array([ax[0]*np.cos(tw)-ax[1]*np.sin(tw), ax[0]*np.sin(tw)+ax[1]*np.cos(tw)])
        up = np.array([-ax[1], ax[0]]); up = up if (zat([e+4*up[0]], [n+4*up[1]])-zat([e-4*up[0]], [n-4*up[1]]))[0] > 0 else -up
        hf = np.radians(half); din, dout = np.cos(hf)*ax+np.sin(hf)*up, np.cos(hf)*ax-np.sin(hf)*up; tang = lambda d: (at(d+1)-at(d-1))/np.hypot(*(at(d+1)-at(d-1)))
        head = [] if prev is None else [prev]; A_ = p[(s >= a0) & (s <= t-w)]
        legs.append(np.vstack(head+[A_, join(at(t-w), tang(t-w), q+HOLD*din, -din), q[None]])); prev = np.vstack([q[None], join(q+HOLD*dout, dout, at(t+w), tang(t+w))]); a0 = t+w
    legs.append(np.vstack([prev, p[s >= a0]])); return [resample(g[np.r_[True, np.hypot(*np.diff(g, axis=0).T) > 1e-6]], .5) for g in legs]
def settle(legs, rounds=6, lim=6.):
    """Slide each leg sideways to where the hill matches the finished height, holding the point turns and the two ends still."""
    base = [l.copy() for l in legs]
    for _ in range(rounds):
        _, y, zc, lean, ys, _ = solve(legs); new = []
        for l, yy, b in zip(legs, ys, base):
            s, h = geometry(l); nx, ny = np.sin(h), -np.cos(h); ln = gaussian_filter1d((zat(l[:, 0]+3*nx, l[:, 1]+3*ny)-zat(l[:, 0]-3*nx, l[:, 1]-3*ny))/6, 2); sl = np.where(np.abs(ln) < .12, np.sign(ln+1e-9)*.12, ln)
            soft = np.clip((np.minimum(s, s[-1]-s)-HOLD)/10, 0, 1); lp = np.min([np.hypot(*(l-c).T) for c in LOOPS], axis=0) if LOOPS else np.full(len(l), 99.); soft = soft*np.clip((lp-14)/8, 0, 1); mv = gaussian_filter1d(np.clip((yy+np.abs(ln)-zat(*l.T))/sl, -2, 2)*soft, 5)*np.clip(soft*3, 0, 1); q = l+.7*mv[:, None]*np.c_[nx, ny]
            j = cKDTree(b).query(q)[1]; off = q-b[j]; q = b[j]+off*np.minimum(1, lim/np.maximum(np.hypot(*off.T), 1e-6))[:, None]
            m = ((np.minimum(s, s[-1]-s) > HOLD) & (lp > 14))[:, None]; q = np.where(m, keep_off(q, q), q); q[0], q[-1] = l[0], l[-1]
            ez = np.clip((lp-14)/4, 0, 1)[:, None]*np.clip((np.minimum(s, s[-1]-s)-HOLD+2)/4, 0, 1)[:, None]; q2 = ez*smooth(q, 5)+(1-ez)*q if len(q) > 60 else q; q2[0], q2[-1] = l[0], l[-1]; new.append(resample(q2, .5))
        legs = new
    return legs
def radius(l): s_, h = geometry(l); return 1/np.abs(np.gradient(gaussian_filter1d(h, 1.5), s_))[4:-4].max()
def undercut(legs, ys):
    """Most that a leg's own 2 m surface is dug away by the leg before or after it, m."""
    worst = []
    for k in range(len(legs)-1):
        A_, B_, ya, yb = legs[k][-40:][::-1], legs[k+1][:40], ys[k][-40:][::-1], ys[k+1][:40]; w = 0.
        for l, yy, m, ym in ((A_, ya, B_, yb), (B_, yb, A_, ya)):
            s_, h = geometry(l)
            for off in (-.75, .75):
                q = l+off*np.c_[np.sin(h), -np.cos(h)]; d_, j = cKDTree(m).query(q); v = yy-(ym[j]+np.maximum(0, d_-1)*CUT); w = max(w, v[2:].max())
        worst.append(round(float(w), 2))
    return worst
T0 = d0['turns']; assert len(T0) == 13
ALL = T0; T0 = T0[:NPT]
# pick the shape of each corner by itself, on the 40 m of track either side
opt = []
for t in T0:
    s, _ = geometry(p0); w = (s > t-50) & (s < t+50); q = p0[w]; tt = t-s[w][0]; best = None
    for W_ in (14, 20, 27):
        for k, half, tw in [(a, b, c) for a in (0, 2, 4) for b in (12, 15) for c in (-12, 0, 12)]:
                try: L_ = settle(bend(q, [tt], [(W_, k, half, tw)]), 3); r = solve(L_)
                except AssertionError: continue
                c, f = cutfill(L_, r[4]); u_ = undercut(L_, r[4])[0]; sc_ = c+.5*f+400*max(0, u_-.1)+400*max(0, 1/min(map(radius, L_))-.2)
                if best is None or sc_ < best[0]: best = (sc_, W_, k, half, tw)
    opt.append(best[1:])
LOOPS = [np.array([np.interp(t, d0['s'], p0[:, 0]), np.interp(t, d0['s'], p0[:, 1])]) for t in ALL[NPT:]]
print('corner shapes', opt); legs = settle(bend(p0, T0, opt)); s, y, zc, lean, ys, piv = solve(legs); P = np.vstack([legs[0]]+[l[1:] for l in legs[1:]]); c, f = cutfill(legs, ys); gr = -np.diff(y)/np.diff(s)
near = min(np.hypot(*(P[200:-200]-C[j]).T).min() for j in range(len(C)))
near0 = min(np.hypot(*(p0[200:-200]-C[j]).T).min() for j in range(len(C)))
rx, ry, rg, rf = cutfill(legs, ys, full=True); foot = np.c_[rx[np.abs(rg-rf) > .05], ry[np.abs(rg-rf) > .05]]; trees = int((cKDTree(foot).query(T[:, :2])[0] < .3).sum())
print(f'turn in place: length {s[-1]:.0f} m, cut {c:.0f}, fill {f:.0f}, steepest {100*gr.max():.1f}%, >12% {np.diff(s)[gr > .1205].sum():.0f} m, average {100*(y[0]-y[-1])/s[-1]:.1f}%, trees in cut {trees}, boundary {D.boundary(P).min():.1f} m, creek line {near:.1f} m (was {near0:.1f})')
c0, f0 = cutfill([p0], [d0['y']]); print(f'check, old line with this digging routine and no turn widening: {c0:.0f} / {f0:.0f}')
print('tightest bend between corners, radius m', [round(float(radius(l)), 1) for l in legs])
print('undercut under a wheel at each turn, m:', undercut(legs, ys))
site = []
for k, i in enumerate(piv):
    e, n = P[i]; hill = float(np.hypot((zat([e+6], [n])-zat([e-6], [n]))/12, (zat([e], [n+6])-zat([e], [n-6]))/12)[0]); lo, hi = max(0, i-50), min(len(s)-1, i+50)
    sub = [legs[k][-51:], legs[k+1][:51]]; sy = [ys[k][-51:], ys[k+1][:51]]; cc, ff = cutfill(sub, sy); w = (d0['s'] > T0[k]-28) & (d0['s'] < T0[k]+28); lc = d0['per'][w].sum()
    site.append((f'T{k+1}', round(e, 1), round(n, 1), round(y[i], 1), round(100*hill), round(cc), round(ff), round(lc))); print(site[-1])
with open(f'{ROOT}/data/track_turn_in_place.csv', 'w', newline='') as h:
    w = csv.writer(h); w.writerow('turn,easting,northing,pad_height_m_ahd,hillside_pct,cut_m3_turn_in_place_and_25m_each_side,fill_m3,cut_m3_loop_same_stretch'.split(',')); w.writerows(site)
with open(f'{ROOT}/data/track_turn_in_place_centreline.csv', 'w', newline='') as h:
    w = csv.writer(h); w.writerow('distance_m,easting,northing,ground_m_ahd,finished_m_ahd,note'.split(',')); note = {i: f'T{k+1} turn in place' for k, i in enumerate(piv)}
    for i in sorted(set(range(0, len(s), 4)) | set(piv) | {len(s)-1}): w.writerow([round(s[i], 1), *np.round(P[i], 1), round(zc[i], 2), round(y[i], 2), note.get(i, '')])
with open(f'{ROOT}/data/track_turn_clearance.csv', 'w', newline='') as h:
    w = csv.writer(h); w.writerow('machine,wheel_angle_deg,circle_across_tyres_m,tightest_part,gap_cm'.split(',')); w.writerows(rows)

# ---------- 4. one corner for the animation
k = int(os.environ.get('CORNER', 4))-1; ML = 22.
def cut_to(l, yy, last):
    q, v = (l[::-1], yy[::-1]) if last else (l, yy); s = np.r_[0, np.cumsum(np.hypot(*np.diff(q, axis=0).T))]; m = s <= ML; return q[m], v[m]      # starts at the point turn
A1, A2 = cut_to(legs[k], ys[k], True), cut_to(legs[k+1], ys[k+1], False); o = legs[k][-1]; two = [(A1[0], A1[1], 1.), (A2[0], A2[1], 1.)]; disc = [(*o, A1[1][0], PAD)]
bx = np.vstack([A1[0], A2[0]]); bb = (*(bx.min(0)-9), *(bx.max(0)+9)); full = dig(two, disc, *bb, zat, .1); vol = np.clip(full[2]-full[3], 0, None).sum()*.01
def narrow(l, yy, w):
    s, h = geometry(l); nx, ny = np.sin(h), -np.cos(h); up = np.sign(zat(l[:, 0]+2*nx, l[:, 1]+2*ny)-zat(l[:, 0]-2*nx, l[:, 1]-2*ny)); return l-(1-w/2)*(up[:, None]*np.c_[nx, ny]), yy, w/2
gr_ = np.array([(zat([o[0]+3], [o[1]])-zat([o[0]-3], [o[1]]))[0], (zat([o[0]], [o[1]+3])-zat([o[0]], [o[1]-3]))[0]]); gr_ /= np.hypot(*gr_); R1 = 1.15
st_ = dig([narrow(*A1, 1.1), narrow(*A2, 1.1)], [(*(o-gr_*(PAD-R1)), A1[1][0], R1)], *bb, zat, .1); v1 = np.clip(st_[2]-st_[3], 0, None).sum()*.01
passes = (vol-v1)/(60/160*(2*ML/62)); print(f'corner T{k+1}, {ML:.0f} m each side: cut {vol:.0f} m3, starter shelf {v1:.0f} m3, rover {vol-v1:.0f} m3, about {passes:.0f} passes, {passes*3*2*ML/62/60:.1f} h, {passes*3/160*2*ML/62:.1f} charges')
m = 1.; ge = np.arange(np.floor(bx[:, 0].min()-34), np.ceil(bx[:, 0].max()+34)+1, m); gn_ = np.arange(np.floor(bx[:, 1].min()-34), np.ceil(bx[:, 1].max()+34)+1, m); GE, GN = np.meshgrid(ge, gn_); zz = zat(GE, GN); z0 = A1[1][0]
ft = np.c_[full[0][np.abs(full[2]-full[3]) > .05], full[1][np.abs(full[2]-full[3]) > .05]]; w = (T[:, 0] > ge[0]+1) & (T[:, 0] < ge[-1]-1) & (T[:, 1] > gn_[0]+1) & (T[:, 1] < gn_[-1]-1); tt = T[w]; cutd = cKDTree(ft).query(tt[:, :2])[0] < .3
rd = lambda a, n=2: np.round(np.asarray(a, float), n).tolist()
json.dump(dict(name=f'T{k+1}', easting=round(float(o[0]), 1), northing=round(float(o[1]), 1), height=round(float(z0), 1), hillside_pct=site[k][4], pad=PAD, x0=float(ge[0]-o[0]), y0=float(gn_[0]-o[1]), w=len(ge), h=len(gn_), z_cm=np.round((zz-z0)*100).astype(int).ravel().tolist(),
    legs=[dict(p=rd(a-o), y=rd(v-z0, 3)) for a, v in (A1, A2)], trees=[[*rd(t[:2]-o), round(float(t[3]), 1), int(c_)] for t, c_ in zip(tt, cutd)], cut_m3=round(float(vol), 1), starter_m3=round(float(v1), 1), passes=round(float(passes)), hours=round(float(passes*3*2*ML/62/60), 1), charges=round(float(passes*3/160*2*ML/62), 1)),
    open(f'{ROOT}/forest-track/corner.json', 'w'), separators=(',', ':')); print('trees shown', len(tt), 'in the cut', int(cutd.sum()))
