"""Rebuild the Phenomobile Lite tables and figures from phenomobile/index.html.

Needs: pip install playwright && playwright install chromium
Run from the repo root: python3 scripts/export_phenomobile.py [local three.min.js r128]
"""
import csv, functools, http.server, os, re, sys, threading
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=ROOT + '/phenomobile'))
threading.Thread(target=srv.serve_forever, daemon=True).start()
FIG = ROOT + '/figures/'
BASE = dict(scene='forest', tool=3, depth=3, ftank=30, cut=0, pond=False, winch=False, sb=False, trail=1)
ROWS = dict(scene='rows', src=0, tank=30, rows=5, fall=1.5, space=2, water=.15)

def write(name, rows):
    with open(f'{ROOT}/data/{name}', 'w', newline='') as f:
        csv.writer(f, lineterminator='\n').writerows(rows)

with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'])
    pg = b.new_page(viewport={'width': 1600, 'height': 1000})
    pg.on('pageerror', lambda e: print('PAGE ERROR', e.message))
    if len(sys.argv) > 1:
        lib = open(sys.argv[1], 'rb').read()
        pg.route('**/three.min.js', lambda r: r.fulfill(body=lib, content_type='text/javascript'))
    pg.goto(f'http://127.0.0.1:{srv.server_port}/index.html')
    pg.wait_for_selector('#avstage[data-ready]', timeout=90000)

    # budget
    q = """([v,c])=>{const r=calcRover(v,c);return [r.m,r.net,r.skid,r.rip(.65)*10,r.rip(.85)*10,r.rip(1)*10,
      r.aug(20e3,.075)*1000,r.pv,Math.min(r.sites,108),r.tip,r.len,r.cost,r.cost*1.1].map(x=>Math.round(x*100)/100)}"""
    out = [['version','mass_kg','net_pull_N','skid_steer_torque_per_wheel_Nm','rip_depth_sand_mm','rip_depth_loam_mm','rip_depth_clay_mm','auger_75mm_loam_depth_mm','solar_kWh_per_day_at_5_sun_hours','sites_per_day','static_tip_deg','frame_length_m','parts_aud','parts_aud_plus_10pct']]
    for n, v, L, B, P in (('lite','lite',1.8,1.5,'pc'), ('lite_narrow_forest','lite',1.8,.9,'p1'), ('full','full',2,1.5,'p500')):
        out.append([n] + pg.evaluate(q, [v, dict(L=L, B=B, P=P, H=5)])); print(out[-1])
    write('phenomobile_budget.csv', out)

    # parts, read from the page source
    src = open(ROOT + '/phenomobile/index.html').read()
    item = re.compile(r"\['([^']*)',(\d+)(?:,'([^']*)')?\]")
    bom = src[src.index('const BOM={lite:['):]
    lite, full = bom[:bom.index('full:[')], bom[bom.index('full:['):bom.index(']]}')+2]
    add = re.search(r'const ADD=(\[\[.*?\]\]);', src).group(1)
    pars = [['version','group','price_aud','price_basis']]
    pars += [['lite', g, c, s or 'estimate'] for g, c, s in item.findall(lite)]
    extra = round(out[1][12]) - sum(int(x[2]) for x in pars[1:])
    pars += [['lite', 'Slotted strut and aluminium lengths', extra, 'strut from listing']]
    pars += [['lite add-on', g, c, s or 'estimate'] for g, c, s in item.findall(add)]
    pars += [['full', g, c, s or 'estimate'] for g, c, s in item.findall(full)]
    write('phenomobile_parts.csv', pars)

    # Avonside tests
    job = """()=>{const j=avTest.job();if(j.kind=='rows')return{plants:j.pts.length,row:j.total,days:j.day,refills:j.refills,steep:j.steep,kwh:j.used/1000,h:j.T/3600};
      return{m:j.n,stop:j.stop&&j.stop.why,at:j.stop&&j.stop.i,kwh:j.wh/1000,h:j.T/3600,passes:j.passes,perDay:j.perDay,vol:j.vol,maxG:j.maxG,medS:j.medS,width:j.lim.width,W0:j.W0,cut:avTest.A.cut,rig:j.items.filter(i=>i.k=='rig').length,climb:j.lim.climb,mot:j.lim.mot}}"""
    size = lambda z: pg.evaluate("z=>document.querySelector(`[data-z=${z}]`).click()", z)
    T = [['rover','test','distance_m','result','energy_kWh','hours_moving','cutting_passes','passes_per_5h_sun_day','soil_to_cut_m3','steepest_grade_deg','median_side_slope_deg','rover_width_m','bench_width_m','plants','days','tank_refills','rope_moves']]
    tests = [('Plant 5 contour rows, 30 L tank, house tank', ROWS), ('Same rows, 10 L tank', {**ROWS, 'tank': 10}),
      ('South trail, uncut: move rocks', BASE), ('South trail, uncut: cut bench', {**BASE, 'tool': 2, 'depth': 4}),
      ('Bike trail, uncut: cut bench', {**BASE, 'trail': 0, 'tool': 2, 'depth': 4}),
      ('Bike trail, 20% starter bench: cut bench', {**BASE, 'trail': 0, 'tool': 2, 'depth': 4, 'cut': 20}),
      ('Bike trail, full bench: drive only', {**BASE, 'trail': 0, 'tool': 0, 'cut': 100}),
      ('Straight up the hill, wheels only', {**BASE, 'trail': 3, 'tool': 0}),
      ('Straight up the hill, winch', {**BASE, 'trail': 3, 'tool': 0, 'winch': True})]
    for z in ('std', 'narrow'):
        size(z)
        for lab, o in tests:
            pg.evaluate("a=>avTest.shot({a,v:'follow',f:.5})", o); d = pg.evaluate(job)
            if 'plants' in d:
                T.append([z, lab, round(d['row']), 'passes', round(d['kwh'], 2), round(d['h'], 1), '', '', '', round(d['steep'], 1), '', '', '', d['plants'], d['days'], d['refills'], '']); continue
            cut = 'cut bench' in lab and not d['stop']; st = 'Straight' in lab
            res = {'side': f"stops at {d['at']} m: side slope", 'climb': f"stops at {d['at']} m: too steep"}.get(d['stop'], 'passes')
            T.append([z, lab, d['m'], res, round(d['kwh'], 2), round(d['h'], 2), d['passes'] if cut else '', d['perDay'] if cut else '', round(d['vol']*(1-d['cut']/100)) if cut else '', round(d['maxG'], 1), '' if st else round(d['medS'], 1), round(d['width'], 2), '' if st else round(d['W0'], 2), '', '', '', d['rig'] or ''])
            print(z, lab, res, d['kwh'], d['passes'], round(d['climb'], 1), round(d['mot'], 1))
    write('phenomobile_avonside_tests.csv', T)

    # figures
    pg.add_style_tag(content="#stage,#avstage{width:1070px!important;height:667px!important;min-height:0!important;max-width:none!important}#stage button{display:none!important}")
    pg.wait_for_timeout(500); size('std')
    for n, m, s in (('lite', 'drive', .2), ('drill', 'drill', 5), ('night', 'scan', 3.45)):
        pg.evaluate("([m,s])=>rover.shot(m,s)", [m, s]); pg.wait_for_timeout(150)
        pg.locator('#stage').screenshot(path=f'{FIG}fig_phenomobile_{n}.png')
    cut = {**BASE, 'tool': 2, 'depth': 4}
    for n, z, o in (('rows', 'std', dict(a=ROWS, v='map', f=.6)), ('planting', 'std', dict(a=ROWS, v='follow', t=6460, cam=dict(d=5, ph=.2))),
      ('rocks', 'narrow', dict(a=BASE, v='follow', f=.25, cam=dict(d=5.5, ph=.4, th=-.6))),
      ('bench', 'narrow', dict(a={**cut, 'trail': 0, 'cut': 45}, v='follow', f=.2, cam=dict(th=3.9, ph=.28, d=6))),
      ('winch', 'narrow', dict(a={**cut, 'trail': 3, 'winch': True}, v='follow', f=.6, cam=dict(th=2.6, ph=.22, d=7))),
      ('trail_map', 'narrow', dict(a={**cut, 'trail': 0}, v='map', f=.4))):
        size(z); pg.evaluate("o=>avTest.shot(o)", o)
        pg.locator('#avstage').screenshot(path=f'{FIG}fig_phenomobile_avonside_{n}.png')
    print(pg.inner_text('#costline')); print(pg.inner_text('#stock')); print(pg.inner_text('#cut'))
