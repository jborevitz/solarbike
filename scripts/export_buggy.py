"""Rebuild the Mountain Buggy tables and figures from mountain-buggy/.

Needs: pip install playwright && playwright install chromium
Run from the repo root: python3 scripts/export_buggy.py [local three.min.js r128]
"""
import csv, functools, http.server, os, sys, threading
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=ROOT))
threading.Thread(target=srv.serve_forever, daemon=True).start()

def write(name, rows):
    with open(f'{ROOT}/data/{name}', 'w', newline='') as f:
        csv.writer(f, lineterminator='\n').writerows(rows)

with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'])
    pg = b.new_page(viewport={'width': 1500, 'height': 950})
    pg.on('pageerror', lambda e: print('PAGE ERROR', e.message))
    if len(sys.argv) > 1:
        lib = open(sys.argv[1], 'rb').read()
        pg.route('**/three.min.js', lambda r: r.fulfill(body=lib, content_type='text/javascript'))
    pg.goto(f'http://127.0.0.1:{srv.server_port}/mountain-buggy/index.html')
    pg.wait_for_selector('#stage[data-ready]', timeout=90000)
    pg.evaluate("bug.shot({s:{cam:'close'}})")

    rows = pg.evaluate("""()=>BUG.H.flatMap(h=>BUG.GEAR.map((g,i)=>{const c=BUG.calc(h,i);return[h,c.seat,c.top,g[0],c.empty,c.m,c.cg,c.tip,c.climb,c.whkm,c.range].map(x=>typeof x=='number'?Math.round(x*100)/100:x)}))""")
    write('buggy_settings.csv', [['floor_clearance_m','seat_height_m','roof_height_m','gearing','mass_empty_kg','mass_two_kids_kg','centre_of_mass_height_m','static_tip_deg','climb_limit_deg','Wh_per_km','range_km_at_80pct_battery']] + rows)
    write('buggy_parts.csv', [['group','price_aud','price_basis']] + pg.evaluate('BUG.COST'))
    write('buggy_mass.csv', [['group','kg']] + pg.evaluate("[...BUG.MASS.map(m=>[m[0],Math.round(m[1]*10)/10]),...BUG.KIDS.map(k=>[k[0],k[1]])]"))
    write('buggy_cut_list.csv', [['part','qty','length_m']] + pg.evaluate('BUG.cuts'))
    for r, n in enumerate(('paddock loop', 'bike trail', 'machine trail to Eva\'s pond', 'machine trail toward the pump', 'new forest track')):
        print(n, {k: round(v, 1) if v is not None else v for k, v in pg.evaluate('r=>bug.probe(r)', r).items()})

    for n, o in (('mountain_buggy', "{s:{cam:'close',hi:1},d:300,cam:{th:2.45,ph:.2,d:4.3}}"), ('mountain_buggy_lever', "{s:{cam:'close',hi:4},d:300,lift:1,cam:{th:1.75,ph:.16,d:5}}"),
                 ('mountain_buggy_family', "{s:{cam:'line',hi:1}}"), ('mountain_buggy_stones', "{s:{cam:'chase',hi:4},d:108,sec:1,cam:{th:.9,ph:.16,d:4.8}}"),
                 ('mountain_buggy_seat', "{s:{cam:'seat',hi:1},d:318,sec:1}"), ('mountain_buggy_farm', "{s:{cam:'map',hi:1},d:60,sec:1}"),
                 ('mountain_buggy_bike_trail', "{s:{cam:'chase',hi:1,route:1},d:430,sec:1}"), ('mountain_buggy_machine_trail', "{s:{cam:'chase',hi:1,route:2},d:700,sec:1}"),
                 ('mountain_buggy_forest_track', "{s:{cam:'chase',v:'buggy',hi:1,route:4,bench:true},d:340,sec:1}"), ('mountain_buggy_forest_track_map', "{s:{cam:'map',hi:1,route:4},d:300}")):
        pg.evaluate(f'bug.shot({o})')
        pg.locator('#stage').screenshot(path=f'{ROOT}/figures/fig_{n}.png')
