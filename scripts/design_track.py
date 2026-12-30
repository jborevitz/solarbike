"""Find and measure the new 2 m forest track, top pond (P1141) down to Eva's pond (P981).

DRAFT, PAUSED 29 Dec 2026. DO NOT USE ITS ROUTES: it does not know about Jacob's Creek, and every line it found
crosses the creek 5 to 9 times. It also uses the 8 m viewer terrain. Before restarting: block the creek, and swap in
finer ground. See "Paused" in docs/track_redesign_brief.md.

Needs: pip install numpy scipy numba. Functions only: search() -> centreline() -> measure().

Method
1. Search. Shortest-path search over position (2 m cells) and heading (3 degree steps). A step is 4 m of gently
   curving track; a switchback is one 4.5 m radius arc. Each switchback costs as much as TURN metres of track, plus
   more on steep ground, so the cheapest line is the one with the fewest turns that still holds the target grade.
2. Smooth, and slide sideways past mapped trees.
3. Height profile: closest to a full bench cut, never steeper than MAXG.
4. Soil, by drawing the finished track on a 0.25 m grid and subtracting it from the hill.
"""
import base64, csv, json, os, sys
import numpy as np
from numba import njit
from scipy.ndimage import gaussian_filter, gaussian_filter1d, distance_transform_edt
from scipy.optimize import linprog
from scipy.sparse import coo_matrix
from scipy.spatial import cKDTree

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
A = json.load(open(f'{ROOT}/phenomobile/avonside.json')); F = A['far']; AHD = A['ahd']
Z = np.frombuffer(base64.b64decode(F['z']), '<i2').reshape(F['h'], F['w']).astype(float) * .1
TOP, EVA = [np.array(next(p[1:3] for p in A['points'] if k in p[0])) for k in ('P1141', 'P981')]
RING = 11.            # the track starts and ends this far from the pond centres, m
MAXG = .14            # steepest finished grade, 8 degrees
R = 5.0               # switchback radius on the centreline, m
EDGE = 9.             # keep the centreline this far inside the boundary, m
CUTB, FILLB = 1.5, .85  # cut bank and fill slope, rise over run (as drawn in the viewer)
TURN = 400.

def zat(e, n, G=Z):
    u = (np.asarray(e) - F['x0']) / 8; v = (F['y1'] - np.asarray(n)) / 8
    c = np.clip(np.floor(u).astype(int), 0, F['w'] - 2); r = np.clip(np.floor(v).astype(int), 0, F['h'] - 2)
    f, g = u - c, v - r; a, b, d, k = G[r, c], G[r, c+1], G[r+1, c], G[r+1, c+1]
    return np.where(f + g < 1, a + (b-a)*f + (d-a)*g, k + (d-k)*(1-f) + (b-k)*(1-g))

T = np.frombuffer(base64.b64decode(A['trees']), '<i2').reshape(-1, 4) / 10
TREES = cKDTree(T[:, :2])
PONDS = np.array([p[1:3] for p in A['points'] if p[0].startswith(('Pond', 'Weir'))])
N_, S_ = [np.array(b).reshape(-1, 2) for b in A['boundary']]
N_ = N_[np.argsort(N_[:, 0])]; S_ = S_[np.argsort(S_[:, 0])]

# planning rasters, 2 m
RES, GX, GY, GW, GH = 2., 300., 60., 300, 240
gx = GX + RES * (np.arange(GW) + .5); gy = GY - RES * (np.arange(GH) + .5); E, N = np.meshgrid(gx, gy)
inside = (N < np.interp(E, *N_.T)) & (N > np.interp(E, *S_.T)); inside[[0, -1]] = False; inside[:, [0, -1]] = False
clear = distance_transform_edt(inside) * RES
plan = zat(E, N, gaussian_filter(Z, .6))
gn, ge = np.gradient(plan, -RES, RES); steep = np.hypot(ge, gn)
ok = clear > EDGE
for p in (*PONDS, EVA): ok &= np.hypot(E - p[0], N - p[1]) > 9
ok &= ~((E > 830))                                   # the 60 degree bank and the pump
treed = np.minimum(TREES.query(np.c_[E.ravel(), N.ravel()], k=1)[0].reshape(E.shape), 9)

@njit(cache=True)
def search(plan, steep, ok, treed, g0, turn, sw, mw, maxg, res, gx0, gy0, st, en, R, ring):
    H, W = plan.shape; NH = 120; dth = 2*np.pi/NH; n = H*W*NH
    cost = np.full(n, np.inf); px = np.zeros(n); py = np.zeros(n); par = np.full(n, -1); act = np.zeros(n, np.int16); done = np.zeros(n, np.bool_)
    cap = 1 << 25; hk = np.empty(cap); hv = np.empty(cap, np.int64); m = 0
    def z(x, y):
        u = (x-gx0)/res-.5; v = (gy0-y)/res-.5; c = int(u); r = int(v); f = u-c; g = v-r
        return (plan[r, c]*(1-f)+plan[r, c+1]*f)*(1-g)+(plan[r+1, c]*(1-f)+plan[r+1, c+1]*f)*g
    def idx(x, y, h): return (int((gy0-y)/res)*W+int((x-gx0)/res))*NH+h
    for h in range(NH):
        for b in range(36):
            X = st[0]+ring*np.cos(b*np.pi/18); Y = st[1]+ring*np.sin(b*np.pi/18)
            if not ok[int((gy0-Y)/res), int((X-gx0)/res)]: continue
            i = idx(X, Y, h); cost[i] = 0; px[i] = X; py[i] = Y; hk[m] = 0; hv[m] = i; m += 1
    best = -1
    while m:
        i = hv[0]; m -= 1; k = hk[m]; v = hv[m]; a = 0
        while True:
            b = 2*a+1
            if b >= m: break
            if b+1 < m and hk[b+1] < hk[b]: b += 1
            if hk[b] >= k: break
            hk[a] = hk[b]; hv[a] = hv[b]; a = b
        hk[a] = k; hv[a] = v
        if done[i]: continue
        done[i] = True; x, y, h = px[i], py[i], i % NH; z0 = z(x, y)
        if (x-en[0])**2+(y-en[1])**2 < (ring+2)**2: best = i; break
        for q in range(7+2*7):
            if q < 7:
                dh = (0, 1, -1, 2, -2, 4, -4)[q]; h2 = (h+dh) % NH; am = (h+dh/2)*dth; X = x+4*np.cos(am); Y = y+4*np.sin(am)
                c = int((X-gx0)/res); r = int((gy0-Y)/res)
                if c < 1 or r < 1 or c > W-3 or r > H-3 or not ok[r, c]: continue
                g = (z0-z(X, Y))/4
                if g > maxg or g < -.05: continue
                t = max(0., 2.-treed[r, c])
                w = 4*(1+3*((g-g0)/g0)**2 + 1.2*t + 6*max(0., steep[r, c]-.55)) + .25*dh*dh
            else:
                j = q-7; s = 1 if j < 7 else -1; nb = 48+4*(j % 7); h2 = (h+s*nb) % NH; an = nb*dth
                cx = x-s*R*np.sin(h*dth); cy = y+s*R*np.cos(h*dth); good = True; ss = 0.; mx = 0.
                for u in range(1, 9):
                    b = h*dth+s*an*u/8; X = cx+s*R*np.sin(b); Y = cy-s*R*np.cos(b); c = int((X-gx0)/res); r = int((gy0-Y)/res)
                    if c < 1 or r < 1 or c > W-3 or r > H-3 or not ok[r, c]: good = False; break
                    ss += steep[r, c]/8
                if not good: continue
                L = R*an; miss = abs(z0-z(X, Y)-.11*L)
                w = L+turn*(1+sw*(ss/.45)**2)+mw*miss**2
            j = idx(X, Y, h2)
            if done[j]: continue
            d = cost[i]+w
            if d < cost[j]:
                cost[j] = d; px[j] = X; py[j] = Y; par[j] = i; act[j] = q; a = m; m += 1
                while a:
                    p = (a-1) >> 1
                    if hk[p] <= d: break
                    hk[a] = hk[p]; hv[a] = hv[p]; a = p
                hk[a] = d; hv[a] = j
    o = []
    while best >= 0: o.append((px[best], py[best], best % NH, act[best])); best = par[best]
    return o[::-1]

def resample(p, d):
    s = np.r_[0, np.cumsum(np.hypot(*np.diff(p, axis=0).T))]; q = np.linspace(0, s[-1], int(round(s[-1]/d))+1)
    return np.c_[np.interp(q, s, p[:, 0]), np.interp(q, s, p[:, 1])]
def smooth(p, sg):
    q = np.vstack([2*p[0]-p[1:60][::-1], p, 2*p[-1]-p[-60:-1][::-1]]); return gaussian_filter1d(q, sg, axis=0)[59:-59]
def geometry(p):
    d = np.gradient(p, axis=0); s = np.r_[0, np.cumsum(np.hypot(*np.diff(p, axis=0).T))]; h = np.unwrap(np.arctan2(d[:, 1], d[:, 0]))
    return s, h

def centreline(o, cap, W=2.0):
    p = [o[0][:2]]; dth = 2*np.pi/120
    for a, b in zip(o, o[1:]):
        if b[3] >= 7:
            j = b[3]-7; s = 1 if j < 7 else -1; an = (48+4*(j % 7))*dth; h = a[2]*dth; cx, cy = a[0]-s*R*np.sin(h), a[1]+s*R*np.cos(h)
            p += [(cx+s*R*np.sin(h+s*an*u/24), cy-s*R*np.cos(h+s*an*u/24)) for u in range(1, 25)]
        else: p.append(b[:2])
    p = smooth(resample(np.array(p), .5), 1.5)
    # settle the line on the hill: slide sideways to where the ground matches a steady grade, and past trees
    base = p.copy(); lim = 5.
    for rnd in range(5):
        s, h, nx, ny, zc, lean, turns, pad = frame(p); soft = gaussian_filter1d(1. - (np.min([np.abs(s-t) for t in turns], axis=0) < 16), 6)
        y, _ = profile(s, zc, lean, pad, W, cap, 25.)
        sl = np.where(np.abs(lean) < .12, np.sign(lean+1e-9)*.12, lean)
        mv = np.clip((y + W/2*np.abs(lean) - zc) / sl, -3, 3) * soft; mv = gaussian_filter1d(mv, 6)
        p = p + mv[:, None]*np.c_[nx, ny]; keep = p.copy()
        for k in range(40):
            d, i = TREES.query(p, k=3)
            for m in range(3):
                v = p - T[i[:, m], :2]; p = p + v / np.maximum(d[:, m:m+1], .05) * (np.clip(1.75 - d[:, m], 0, 1.75)*.5*soft)[:, None]
            off = p - keep; off *= np.minimum(1, 1.5 / np.maximum(np.hypot(*off.T), 1e-6))[:, None]; p = keep + smooth(off, 4)
        off = p - base; p = base + off*np.minimum(1, lim / np.maximum(np.hypot(*off.T), 1e-6))[:, None]
        q = np.linspace(0, 1, len(p)); p2 = resample(smooth(p, 2), .5); q2 = np.linspace(0, 1, len(p2)); base = np.c_[np.interp(q2, q, base[:, 0]), np.interp(q2, q, base[:, 1])]; p = p2
    return p

def frame(p):
    s, h = geometry(p); n = len(p); nx, ny = np.sin(h), -np.cos(h)          # points right of travel
    zc = zat(*p.T); lean = gaussian_filter1d((zat(p[:, 0]+3*nx, p[:, 1]+3*ny) - zat(p[:, 0]-3*nx, p[:, 1]-3*ny)) / 6, 2)
    rate = np.abs(np.array([h[min(n-1, i+16)] - h[max(0, i-16)] for i in range(n)])); turns = []; i = 0
    while i < n:                                       # same rule as the viewer: more than 1.9 rad in 16 m
        if rate[i] > 1.9:
            j = i
            while j < n and rate[j] > 1.9: j += 1
            turns.append(float(s[i+int(np.argmax(rate[i:j]))])); i = j
        else: i += 1
    pad = np.zeros(n, bool)
    for t in turns: pad |= np.abs(s-t) < 10
    return s, h, nx, ny, zc, lean, turns or [-99.], pad

def profile(s, zc, lean, pad, W, cap, pen):
    """Finished height. Downhill edge on natural ground (full bench); at turns, balanced on the centreline.
    Hard limit MAXG; anything steeper than cap costs pen metres of digging per metre of extra drop."""
    n = len(s); want = gaussian_filter1d(zc - np.where(pad, 0, W/2*np.abs(lean)), 5); ds = s[1]-s[0]
    I = np.arange(n); J = np.arange(n-1); K = np.arange(n-2); wt = np.where(pad, .5, 1.); rows, cols, vals, rhs = [], [], [], []; o = 0
    def add(r, c, v): rows.append(r+o); cols.append(c); vals.append(v)
    add(I, I, -np.ones(n)); add(I, n+I, -np.ones(n)); rhs.append(-want); o += n
    add(I, I, np.ones(n)); add(I, 2*n+I, -np.ones(n)); rhs.append(want); o += n
    add(J, J, np.ones(n-1)); add(J, J+1, -np.ones(n-1)); rhs.append(np.full(n-1, MAXG*ds)); o += n-1
    add(J, J, np.ones(n-1)); add(J, J+1, -np.ones(n-1)); add(J, 3*n+J, -np.ones(n-1)); rhs.append(np.full(n-1, cap*ds)); o += n-1
    add(J, J+1, np.ones(n-1)); add(J, J, -np.ones(n-1)); rhs.append(np.zeros(n-1)); o += n-1      # never uphill
    for sg in (1, -1):                                 # grade changes by at most 1% a metre
        for a, c in ((0, 1), (1, -2), (2, 1)): add(K, K+a, np.full(n-2, sg*c*1.))
        rhs.append(np.full(n-2, .01*ds*ds)); o += n-2
    M = coo_matrix((np.concatenate(vals), (np.concatenate(rows), np.concatenate(cols))), (o, 4*n)).tocsr()
    res = linprog(np.r_[np.zeros(n), wt, 1.6*wt, np.full(n, pen)], M, np.concatenate(rhs), bounds=[(None, None)]*n+[(0, None)]*3*n, method='highs')
    assert res.status == 0, res.message
    return res.x[:n], want

def measure(p, cap, W=2.0):
    s, h, nx, ny, zc, lean, turns, pad = frame(p); n = len(p); y, _ = profile(s, zc, lean, pad, W, cap, 25.); grade = -np.gradient(y, s)
    ds = s[1]-s[0]; curve = np.abs(np.gradient(gaussian_filter1d(h, 2), s))
    # soil, on a 0.25 m grid
    q = .25; x0, y0 = p.min(0)-8; w, hh = ((p.max(0)+8-(x0, y0))/q).astype(int); V = {'cut': 0., 'fill': 0.}; foot = []; per = np.zeros(n)
    tr = cKDTree(p)
    for r0 in range(0, hh, 200):
        X, Y = np.meshgrid(x0+q*(np.arange(w)+.5), y0+q*(np.arange(r0, min(hh, r0+200))+.5)); d, i = tr.query(np.c_[X.ravel(), Y.ravel()], distance_upper_bound=7)
        k = np.isfinite(d); X, Y, d, i = X.ravel()[k], Y.ravel()[k], d[k], i[k]; g = zat(X, Y); hw = W/2 + np.where(pad[i], .5, 0); o_ = np.maximum(0, d-hw)
        f = np.clip(g, y[i]-o_*FILLB, y[i]+o_*CUTB); dz = g-f
        V['cut'] += np.clip(dz, 0, None).sum()*q*q; V['fill'] += np.clip(-dz, 0, None).sum()*q*q; np.add.at(per, i, np.clip(dz, 0, None)*q*q)
        m = np.abs(dz) > .05; m |= d < hw; foot.append(np.c_[X[m], Y[m]])
    foot = np.vstack(foot); dt = cKDTree(foot).query(T[:, :2])[0]
    legs = ~pad
    ld = np.degrees(np.arctan(np.abs(lean)))
    out = dict(length_m=s[-1], drop_m=y[0]-y[-1], average_grade_pct=100*(y[0]-y[-1])/s[-1], steepest_grade_pct=100*grade.max(), steepest_uphill_pct=100*max(0, -grade.min()),
        m_steeper_than_12pct=float((grade > .1205).sum()*ds), tightest_radius_m=float(1/curve[4:-4].max()), tight_turns=len(turns), median_side_slope_deg=float(np.median(ld[legs])), max_side_slope_deg=float(ld.max()),
        soil_cut_m3=V['cut'], soil_fill_m3=V['fill'], cut_m3_per_m=V['cut']/s[-1], deepest_cut_at_centre_m=float((zc-y).max()), highest_fill_at_centre_m=float((y-zc).max()),
        trees_in_cut=int((dt < .3).sum()), trees_within_1m=int((dt < 1).sum()), min_boundary_m=float(boundary(p).min()))
    return out, dict(s=s, h=h, y=y, grade=grade, lean=lean, turns=turns, per=per, pad=pad, zc=zc)

def boundary(p):
    a = [resample(b, 1.) for b in (N_, S_)]; return cKDTree(np.vstack(a)).query(p)[0]

