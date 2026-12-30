"""The whole forest track as a file for the Mountain Buggy viewer: mountain-buggy/track.json.

    pip install numpy scipy tifffile imagecodecs
    python3 scripts/track/viewer_track.py PYLIDARTERRAIN_FOLDER
Reads data/track_turn_in_place_centreline.csv, data/track_turn_in_place.csv, data/track_sites_to_survey.csv, phenomobile/avonside.json and the 1 m
ground in pylidarterrain (data/dem). The viewer's own ground is an 8 m grid, too coarse for a 2 m track, so this adds the
difference between the two in a strip along the line: all of it within 9 m, fading to nothing at 14 m.
Positions in the file are metres from the viewer's centre; heights use the viewer's datum (AHD - 1190.5 - 0.6).
"""
import base64, csv, json, os, sys
import numpy as np, tifffile
from scipy.ndimage import gaussian_filter, map_coordinates
from scipy.spatial import cKDTree
from scipy.interpolate import PchipInterpolator, CubicSpline
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); PLT = sys.argv[1]
A = json.load(open(f'{ROOT}/phenomobile/avonside.json')); F = A['far']; e0, n0 = A['e0'], A['n0']; DZ = A['ahd'] + .6
far = np.frombuffer(base64.b64decode(F['z']), '<i2').reshape(F['h'], F['w']) * .1
def farz(e, n):                                          # the same two triangles per cell as the viewer draws
    u, v = (e-F['x0'])/8, (F['y1']-n)/8; c, r = np.floor(u).astype(int), np.floor(v).astype(int); f, g = u-c, v-r
    a, b, d, h = far[r, c], far[r, c+1], far[r+1, c], far[r+1, c+1]; return np.where(f+g < 1, a+(b-a)*f+(d-a)*g, h+(d-h)*(1-f)+(b-h)*(1-g))
with tifffile.TiffFile(f'{PLT}/data/dem/avonside_dem_1m.tif') as t: z = t.asarray().astype(float); tie = t.pages[0].tags['ModelTiepointTag'].value
z = gaussian_filter(z, 1.)                               # as in design_track.py
dem = lambda e, n: map_coordinates(z, [tie[4]-(n+n0)-.5, e+e0-tie[3]-.5], order=1)-DZ
R = list(csv.DictReader(open(f'{ROOT}/data/track_turn_in_place_centreline.csv')))
d = np.array([float(r['distance_m']) for r in R]); p = np.array([[float(r['easting'])-e0, float(r['northing'])-n0] for r in R]); y = np.array([float(r['finished_m_ahd'])-DZ for r in R])
piv = [i for i, r in enumerate(R) if 'turn in place' in r['note']]; assert len(piv) == 11
legs = []; b = [0, *piv, len(R)-1]
for i, j in zip(b[:-1], b[1:]):                          # smooth curve through the 2 m points, one leg at a time
    k = np.r_[True, np.diff(d[i:j+1]) > .3]; k[-1] = True; q, s, h = p[i:j+1][k], d[i:j+1][k], y[i:j+1][k]
    if s[-1]-s[-2] < .8: q, s, h = np.delete(q, -2, 0), np.delete(s, -2), np.delete(h, -2)
    m = int(round((s[-1]-s[0])/.5)); t = np.linspace(s[0], s[-1], m+1); xy = CubicSpline(s, q)(t); legs.append(np.c_[xy, PchipInterpolator(s, h)(t)])
P = np.vstack(legs)
x0, x1, y0, y1 = np.floor(P[:, 0].min()-16), np.ceil(P[:, 0].max()+16), np.floor(P[:, 1].min()-16), np.ceil(P[:, 1].max()+16)
E, N = np.meshgrid(np.arange(x0, x1+1), np.arange(y1, y0-1, -1)); D = cKDTree(P[:, :2]).query(np.c_[E.ravel(), N.ravel()])[0].reshape(E.shape)
w = np.clip((14-D)/5, 0, 1); w = w*w*(3-2*w); dz = np.round(np.where(w > 0, (dem(E, N)-farz(E, N))*w, 0)*100).astype('<i2')
S = {r['site']: [float(r['easting'])-e0, float(r['northing'])-n0] for r in csv.DictReader(open(f'{ROOT}/data/track_sites_to_survey.csv'))}
T = {r['turn']: r for r in csv.DictReader(open(f'{ROOT}/data/track_turn_in_place.csv'))}
turns = []
for i in range(1, 14):
    q = P[np.hypot(*(P[:, :2]-S[f'T{i}']).T).argmin()] if i > 11 else legs[i-1][-1]
    a = [float(v) for v in q[:2]]                        # below: which way the hillside falls, and how steeply
    gx, gy = [float((dem(np.array([a[0]+u]), np.array([a[1]+v]))-dem(np.array([a[0]-u]), np.array([a[1]-v])))[0])/12 for u, v in ((6, 0), (0, 6))]
    turns.append([f'T{i}', round(a[0], 1), round(a[1], 1), round(np.degrees(np.arctan2(-gx, -gy)) % 360), round(100*np.hypot(gx, gy)), 1 if i < 12 else 0])
out = dict(note='Written by scripts/track/viewer_track.py', length=round(float(d[-1]), 1), pad=1.6, half=1.0, cut=1.5, fill=.85,
           legs=[np.round(l, 2).ravel().tolist() for l in legs], turns=turns, x0=x0, y1=y1, w=E.shape[1], h=E.shape[0], dz_cm=base64.b64encode(dz.tobytes()).decode())
json.dump(out, open(f'{ROOT}/mountain-buggy/track.json', 'w'), separators=(',', ':'))
dep = dem(P[:, 0], P[:, 1])-P[:, 2]; gr = [np.diff(l[:, 2])/np.hypot(*np.diff(l[:, :2], axis=0).T) for l in legs]
print('length', sum(np.hypot(*np.diff(l[:, :2], axis=0).T).sum() for l in legs).round(1), 'steepest', round(100*max(-g.min() for g in gr), 1), '% ; uphill', round(100*max(g.max() for g in gr), 1), '%; cut at centre', np.percentile(dep, [0, 50, 100]).round(2), 'coarse ground off by', np.percentile(np.abs(dem(P[:, 0], P[:, 1])-farz(P[:, 0], P[:, 1])), [50, 95, 100]).round(2)); print(turns, os.path.getsize(f'{ROOT}/mountain-buggy/track.json'))
