# Solar bike camp: Small and Large design note (2 December 2026)

This note supersedes the towing and power-box sections of [solar_ecart_4panel_concept.md](../docs/solar_ecart_4panel_concept.md) and closes the Large items left open in `solar_bike_camp_handover.md`. All figures are concept-level estimates. Road-use law and electrical codes are deliberately not considered; limits are physical only.

## 1. Decisions applied

1. Small: two-wheel e-bike towing the existing four-panel trailer (4 x 200 W, 1.48 x 0.67 m), power box on the trailer, plus a 100 L top box rated for 50 kg.
2. Large: an electric three-wheeler towing a self-contained trailer with four wide panels (4 x 550 W, 2.278 x 1.134 m) in two hinged pairs, and a structural 297 L under-box rated for 100 kg in place of the deck board.
3. The trailer is self-contained in both sizes. The tow vehicle unhitches and works alone.

## 2. The two designs

![Small and Large on the road and at camp, drawn at one scale](../figures/fig_large_vs_small.png)

*All four views share one scale; the figure is 1.75 m tall. Road views show the flat-stack mode. Camp views show the trailer parked under its own roof with the power box aboard. Vehicle shapes are schematic.*

| Design                            |   kWp | Roof (m)    |   Structure |   Modules |   Power box |   Winch kit |   Dry (kg) |   Tools |   Food + water |   Loaded (kg) | Cargo box                          |
|:----------------------------------|------:|:------------|------------:|----------:|------------:|------------:|-----------:|--------:|---------------:|--------------:|:-----------------------------------|
| Small: 4 x 200 W glass, top box   |   0.8 | 2.72 x 1.49 |          57 |        44 |          25 |           0 |        125 |      19 |             30 |           174 | 100 L on top of stack, 50 kg limit |
| Large: 4 x 550 W glass, under-box |   2.2 | 4.56 x 2.29 |         130 |       114 |          52 |          17 |        314 |      37 |             50 |           401 | 297 L under stack, 100 kg limit    |

Masses in kg. Source table: [bikecamp_large_small_mass.csv](../data/bikecamp_large_small_mass.csv). Small gains 5.1 kg over the earlier figure for the top box, its two cross bars and straps. The box payloads match what was already budgeted: tools plus food and water are 49 kg on Small (50 kg limit) and 87 kg on Large (100 kg limit).

## 3. Large trailer

### 3.1 Mass by item

| Item                                                 |    kg |
|:-----------------------------------------------------|------:|
| PV modules                                           | 114   |
| L-angle frames (30x30x3, slotted)                    |  16.5 |
| Ladder chassis: 2 rails 60x60x3 + A-frame drawbar    |  13.3 |
| Axle beam 60x60x4, 4 cross-bearers 50x50x3, brackets |  11.6 |
| Telescopic legs x6 (50x2 / 45x2) + feet              |  15.4 |
| Eave beams: 4 halves 50x50x2 + spigots               |  10.1 |
| Wheels 2 x trailer type + stub axles (est.)          |  20   |
| Hitch, chain, overrun brake (est.)                   |   9   |
| Guy lines, 6 anchors, sockets (est.)                 |   5   |
| Structural under-box (replaces deck board)           |  26.9 |
| Gutter + water bag (est.)                            |   2.5 |
| LiFePO4 51.2 V 30 Ah x2 (3.07 kWh)                   |  25   |
| MPPT 150 V / 45 A (Victron 150/45 class)             |   3   |
| Inverter 48 V 3 kVA                                  |  19   |
| Wiring, protection, enclosure (est.)                 |   5   |
| 12 V winch, 1134 kg line pull                        |   6.7 |
| 12 V buffer battery + DC-DC (est.)                   |   7.5 |
| Snatch block, straps, ground anchor (est.)           |   3   |

Source table: [bikecamp_large_trailer_items.csv](../data/bikecamp_large_trailer_items.csv). Items marked (est.) have no source. The trailer is 1.40 m over tyres, inside the 1.46 m width of both candidate three-wheelers.

### 3.2 Roof and chassis checks

| Check                                                            | Result                                                                    |
|:-----------------------------------------------------------------|:--------------------------------------------------------------------------|
| eave beam 50x50x2, 2.30 m half-span, self-weight                 | 17 MPa, 5.4 mm (L/429)                                                    |
| eave beam 50x50x2, 2.30 m half-span, self-weight + gust downward | 38 MPa, 12.1 mm (L/191)                                                   |
| middle leg 45x2 inner (chosen), Euler at 2.40 m                  | Pcr 7413 N vs 926 N (factor 8.0)                                          |
| middle leg 35x2 inner (Small section), Euler at 2.40 m           | Pcr 3356 N vs 926 N (factor 3.6)                                          |
| gust uplift at 54 km/h vs roof dead weight                       | uplift 1724 N vs weight 1521 N; hold-down at 1.5x = 1064 N over 6 anchors |
| 2 rails 60x60x3, bed overhang bending at 2.5 g                   | 2814 N.m -> 114 MPa                                                       |
| under-box floor 1.5 mm, 100 kg cargo at 2.5 g, 0.57 m strip span | 108 MPa                                                                   |
| under-box floor 2.0 mm, 100 kg cargo at 2.5 g, 0.57 m strip span | 61 MPa                                                                    |
| cross-bearer 50x50x3 carrying 1/5 of gross at 2.5 g              | 34 MPa                                                                    |

Reading:

1. The roof is 4.56 x 2.29 m (10.4 m2) on six legs, so each eave beam half spans 2.30 m, less than the 2.72 m span on Small. The 50x50x2 beam section carries over unchanged.
2. The legs do not carry over. The Small 35x2 inner tube gives an Euler factor of only 3.6 on the middle leg at 2.40 m; a 50x2 outer with 45x2 inner restores it to 8.0.
3. Gust uplift at 54 km/h exceeds the roof's dead weight, as on Small. Guy lines to six ground anchors are mandatory.
4. Two 60x60x3 chassis rails reach 114 MPa at an assumed 2.5 g dirt-road load factor. That is acceptable for bolted 6061-T6 but close to the strength of a welded joint; use bolted or gusseted joints, or 60x60x4 rails.
5. The under-box floor needs 2.0 mm sheet; 1.5 mm reaches 108 MPa under the 100 kg load.

Source table: [bikecamp_structural_checks.csv](../data/bikecamp_structural_checks.csv).

### 3.3 Road modes and stability

| Configuration                          |   Mass (kg) |   CG height (m) |   Top (m) |   Static rollover (g) |   Static tip crosswind (km/h) |
|:---------------------------------------|------------:|----------------:|----------:|----------------------:|------------------------------:|
| Small, flat stack, no box              |         120 |            0.37 |      0.54 |                  1.11 |                           262 |
| Small, flat stack + 50 kg top box      |         174 |            0.49 |      0.98 |                  0.83 |                           140 |
| Large, flat stack                      |         401 |            0.46 |      0.72 |                  1.4  |                           331 |
| Large, A-frame (upper pair as tent)    |         401 |            0.54 |      1.63 |                  1.21 |                           125 |
| Large, inverted T (upper pair on edge) |         401 |            0.55 |      1.76 |                  1.18 |                           115 |

The three road modes of the four-panel concept apply unchanged: lower hinged pair flat, upper pair flat, opened as a tent (1.01 m high, about 1208 L bay) or stood on edge. On Small, the loaded top box lowers static rollover from 1.11 g to 0.83 g and is carried in flat-stack mode only. Source table: [bikecamp_road_stability.csv](../data/bikecamp_road_stability.csv).

## 4. Cargo-box load paths

1. Small, top box. The box sits on two 25x25x3 cross bars whose feet bear on the frame corners, so the load runs down the stacked frame corners to the deck and never through glass. Bar stress: 43 N.m -> 92 MPa (bar feet bear on frame corners, not on glass). The box must come off before the A-frame is opened or the roof is raised.
2. Large, under-box. A 2.25 x 1.10 x 0.12 m sheet-aluminium box (27 kg estimated) sits on the rails and cross-bearers and is the deck. The panel stack rides on its rim; cargo loads go through the floor to the cross-bearers, not through any panel frame. Access is by a tail door because the stack covers the top. The box stays in place in every road mode and at camp.

## 5. Power system

Small is unchanged: see [ecart4_power_system.csv](../data/ecart4_power_system.csv) and [fig_single_line.png](../figures/fig_single_line.png).

Large:

| Component             | Selection                                                                   |    kg | Key numbers                                                                                                                                  | Basis                                                                             |
|:----------------------|:----------------------------------------------------------------------------|------:|:---------------------------------------------------------------------------------------------------------------------------------------------|:----------------------------------------------------------------------------------|
| PV array              | 4 x 550 W glass modules, 2.278 x 1.134 m, wired 2 in series x 2 in parallel | 114   | about 76 V at max power and about 98 V cold open-circuit per string (earlier design note); array current about 29 A (2200 W / 76 V, derived) | module data from the earlier 2-panel design; confirm against the chosen datasheet |
| Charge controller     | MPPT 150 V / 45 A (Victron SmartSolar 150/45 class); 150/60 for headroom    |   3   | nominal PV 2600 W at 48 V (3440 W for 150/60); PV short-circuit limit 50 A; charge current up to 43 A (2200 W / 51.2 V, derived)             | sourced                                                                           |
| Battery               | 2 x LiFePO4 51.2 V 30 Ah in parallel (3.07 kWh), each BMS 40 A continuous   |  25   | 3 kVA inverter at 2400 W draws about 50 A; PV charge at 43 A is 0.72 C                                                                       | pack data from the 4-panel note                                                   |
| Inverter              | Pure sine 48 V 3 kVA (Victron Phoenix Smart 48/3000 class)                  |  19   | 2400 W at 25 C, 2200 W at 40 C, 6000 W peak, 15 W zero-load                                                                                  | sourced                                                                           |
| Winch supply          | 12 V buffer battery + 48-to-12 V DC-DC                                      |   7.5 | winch draws 132 A at full load; 5% duty cycle                                                                                                | winch sourced; buffer battery and converter are estimates                         |
| Wiring and protection | isolators, string fuses, battery fuse, enclosure                            |   5   |                                                                                                                                              | estimate                                                                          |

Wiring the four wide modules as two strings of two keeps the cold open-circuit voltage near 98 V, so a 150 V controller is sufficient. This resolves the open controller item in the handover, which arose from six narrow modules in series (about 140 V). Source table: [bikecamp_large_power_system.csv](../data/bikecamp_large_power_system.csv).

## 6. Energy

Daily work loads are unchanged from [bikecamp_daily_loads.csv](../data/bikecamp_daily_loads.csv): 2.39 kWh/day (Small) and 3.22 kWh/day (Large) at the DC bus.

| Site                     | Case              |   Small PV (kWh/day) |   Small surplus (kWh/day) |   Large PV (kWh/day) |   Large surplus (kWh/day) |
|:-------------------------|:------------------|---------------------:|--------------------------:|---------------------:|--------------------------:|
| Delhi, India             | annual            |                 3.02 |                      0.63 |                 8.32 |                      5.1  |
| Delhi, India             | worst month (Jan) |                 1.79 |                     -0.6  |                 4.93 |                      1.71 |
| Alice Springs, Australia | annual            |                 3.86 |                      1.47 |                10.63 |                      7.41 |
| Alice Springs, Australia | worst month (Jun) |                 2.62 |                      0.23 |                 7.22 |                      4    |
| Niamey, Niger            | annual            |                 3.75 |                      1.36 |                10.32 |                      7.1  |
| Niamey, Niger            | worst month (Dec) |                 3.45 |                      1.06 |                 9.49 |                      6.27 |
| Dodoma, Tanzania         | annual            |                 3.85 |                      1.46 |                10.57 |                      7.35 |
| Dodoma, Tanzania         | worst month (May) |                 3.36 |                      0.97 |                 9.25 |                      6.03 |

Reading: at 2.2 kWp Large carries its full work load in every month at every site, including Delhi in January (surplus 1.71 kWh/day). Small still runs a deficit there (-0.60 kWh/day). Source table: [bikecamp_energy_by_site.csv](../data/bikecamp_energy_by_site.csv).

Distance the surplus buys (80% charging efficiency assumed):

| Site                     | Case              | Vehicle                       |   Surplus (kWh/day) |   km/day, road, solo |   km/day, dirt, solo |   km/day, dirt, with trailer |
|:-------------------------|:------------------|:------------------------------|--------------------:|---------------------:|---------------------:|-----------------------------:|
| Delhi, India             | annual            | AWD fat e-bike, 2 x 1 kW hubs |                0.63 |                   16 |                   11 |                            6 |
| Delhi, India             | worst month (Jan) | AWD fat e-bike, 2 x 1 kW hubs |               -0.6  |                    0 |                    0 |                            0 |
| Delhi, India             | annual            | Mahindra Treo Zor (pickup)    |                5.1  |                   44 |                   26 |                           18 |
| Delhi, India             | annual            | Euler HiLoad EV               |                5.1  |                   39 |                   21 |                           15 |
| Delhi, India             | worst month (Jan) | Mahindra Treo Zor (pickup)    |                1.71 |                   14 |                    8 |                            6 |
| Delhi, India             | worst month (Jan) | Euler HiLoad EV               |                1.71 |                   13 |                    7 |                            5 |
| Alice Springs, Australia | annual            | AWD fat e-bike, 2 x 1 kW hubs |                1.47 |                   39 |                   26 |                           16 |
| Alice Springs, Australia | worst month (Jun) | AWD fat e-bike, 2 x 1 kW hubs |                0.23 |                    6 |                    4 |                            2 |
| Alice Springs, Australia | annual            | Mahindra Treo Zor (pickup)    |                7.41 |                   64 |                   38 |                           26 |
| Alice Springs, Australia | annual            | Euler HiLoad EV               |                7.41 |                   57 |                   31 |                           22 |
| Alice Springs, Australia | worst month (Jun) | Mahindra Treo Zor (pickup)    |                4    |                   34 |                   20 |                           14 |
| Alice Springs, Australia | worst month (Jun) | Euler HiLoad EV               |                4    |                   30 |                   16 |                           12 |

All sites and both designs: [bikecamp_vehicle_km_per_day.csv](../data/bikecamp_vehicle_km_per_day.csv). The dirt-road consumption figures are computed, not measured: road consumption from pack size and real-world range, plus rolling resistance of 0.05 on dirt against 0.015 on road and an 80% drivetrain efficiency, all assumed.

## 7. Tow vehicles and pulling

| Vehicle                                     |   Kerb (kg) |   GVW (kg) |   Clearance (mm) |   Pack (kWh) |   Tractive effort (N) |   Wh/km road |   Wh/km dirt, solo |   Wh/km dirt + trailer | Basis of tractive effort                                                 |
|:--------------------------------------------|------------:|-----------:|-----------------:|-------------:|----------------------:|-------------:|-------------------:|-----------------------:|:-------------------------------------------------------------------------|
| AWD fat e-bike, 2 x 1 kW hubs               |          35 |        nan |              nan |         1.1  |                   303 |           30 |                 44 |                     73 | 100 N.m quoted by one maker, 0.33 m wheel radius (assumed)               |
| Mahindra Treo Zor (pickup)                  |         445 |        995 |              123 |         7.37 |                   828 |           92 |                155 |                    223 | tractive effort inferred from the 7% gradeability rating at 995 kg GVW   |
| Mahindra Treo Zor, rating read as 7 degrees |         445 |        995 |              123 |         7.37 |                  1335 |           92 |                155 |                    223 | sensitivity: one listing gives the rating as 7 degrees, not 7%           |
| Euler HiLoad EV                             |         656 |       1413 |              300 |        12.4  |                  3052 |          103 |                191 |                    259 | tractive effort inferred from the 21% gradeability rating at 1413 kg GVW |

Source table: [bikecamp_vehicles.csv](../data/bikecamp_vehicles.csv).

| Vehicle                                     | Surface      |   Traction limit (N) |   Motor limit (N) | Limited by   |   Max grade with trailer (%) |   Drawbar pull, solo, level (N) |   Same with 300 kg in the bed (N) |
|:--------------------------------------------|:-------------|---------------------:|------------------:|:-------------|-----------------------------:|--------------------------------:|----------------------------------:|
| AWD fat e-bike, 2 x 1 kW hubs               | firm dirt    |                  614 |               303 | motor        |                          5.7 |                             247 |                               nan |
| AWD fat e-bike, 2 x 1 kW hubs               | loose or wet |                  430 |               303 | motor        |                          5.7 |                             247 |                               nan |
| Mahindra Treo Zor (pickup)                  | firm dirt    |                 1659 |               828 | motor        |                          4.1 |                             570 |                               423 |
| Mahindra Treo Zor (pickup)                  | loose or wet |                 1161 |               828 | motor        |                          4.1 |                             570 |                               423 |
| Mahindra Treo Zor, rating read as 7 degrees | firm dirt    |                 1659 |              1335 | motor        |                          9.7 |                            1077 |                               930 |
| Mahindra Treo Zor, rating read as 7 degrees | loose or wet |                 1161 |              1335 | traction     |                          7.8 |                             824 |                               930 |
| Euler HiLoad EV                             | firm dirt    |                 2280 |              3052 | traction     |                         15.4 |                            1805 |                              2544 |
| Euler HiLoad EV                             | loose or wet |                 1596 |              3052 | traction     |                          9.3 |                            1155 |                              2038 |

Source table: [bikecamp_vehicle_pull_limits.csv](../data/bikecamp_vehicle_pull_limits.csv). Rider 80 kg; friction 0.5 on firm dirt and 0.35 on loose or wet ground; 60% of the three-wheeler's weight on its driven rear axle; rolling resistance 0.05 (all assumed).

![Pull required by each task against the pull each puller can supply](../figures/fig_pull_capability.png)

*Dots are the pull each task needs; whiskers on the tine rows are the plus or minus 50% range quoted with ASABE D497. Bands are drawbar pull on level dirt with the trailer left at camp: light three-wheeler from the 7% to the 7 degree reading of its gradeability rating; heavy three-wheeler from loose ground unladen to firm ground with 300 kg in the bed; winch from single line to snatch block. This figure replaces [fig_tow_mass.png](../figures/fig_tow_mass.png), which was built on a legal yardstick.* Task table: [bikecamp_task_pull.csv](../data/bikecamp_task_pull.csv).

Reading:

1. The light three-wheeler (Mahindra Treo Zor class) is motor-limited. Its tractive effort, inferred from the gradeability rating, is 0.83 kN on the 7% reading most listings give and 1.34 kN if the rating is 7 degrees. With the 401 kg trailer on dirt it climbs 4.1% (9.7% on the 7 degree reading). Its 123 mm ground clearance is also low for dirt tracks.
2. The heavy three-wheeler (Euler HiLoad class) is traction-limited at 1.6 to 2.3 kN, climbs 9 to 15% with the trailer, has 300 mm clearance, and with 300 kg in its bed pulls 2.0 to 2.5 kN. That covers a 300 kg log dragged on the ground and a ripper tine in sand at the central estimate, but not a ripper tine in clay.
3. The winch remains the tool for deep ripping and large rocks, pulling from a ground anchor.
4. Recommendation: the heavy class for Large if towing performance on dirt is the priority. Two consequences need design work. Its pack is 72 V, so it cannot share the trailer's 48 V bus and must charge through the inverter. Its charger is about 3.3 kW (12.4 kWh in 3.5 to 4 h, derived), above the 2.4 kW the 3 kVA inverter delivers, so a current-limited or smaller charger is needed. The light class has a 48 V pack and a charger of about 1.9 kW (derived), which fit the trailer as specified.
5. Availability of either vehicle outside India was not checked.

## 8. Superseded

1. The two-thirds-of-kerb towing yardstick and every conclusion drawn from it, including [fig_tow_mass.png](../figures/fig_tow_mass.png).
2. The option of carrying the power box on the bike.
3. The provisional six-panel Large in the handover (294 kg loaded, 1.2 kWp, two-wheeler tow).

Still valid for Small: [fig_road_modes.png](../figures/fig_road_modes.png), [fig_canopy_camp.png](../figures/fig_canopy_camp.png), [fig_frame_kit.png](../figures/fig_frame_kit.png), [fig_single_line.png](../figures/fig_single_line.png).

## 9. Assumptions without a source

Dynamic load factor 2.5; rolling resistance 0.05 on dirt and 0.015 on road; friction 0.5 and 0.35; 60% rear-axle weight share; drivetrain efficiency 80%; charging efficiency 80%; two-wheeler consumption 30 Wh/km on road; guy pretension 150 N per leg; module electrical values taken from the earlier two-panel note rather than a datasheet; every mass marked (est.). Tractive effort for both three-wheelers is inferred from published gradeability at gross vehicle weight, not from a torque curve and gear ratio, and the listings disagree on those ratings (Treo Zor 7%, 7 degrees or 10 degrees; HiLoad 21%, 30% or 20 degrees). The lower value was used for each.

## 10. Not done

1. Intro graphic (use case and market). A separate two-page market brief is in preparation.
2. Fleet operation: how units share power and roof when they meet.
3. Cost of Small and Large.
4. Large frame-kit and single-line drawings; the hinge and corner detail for 28.5 kg modules is not drawn, and the 30x30x3 frame section is not checked in the tent and on-edge modes.
5. Charger matching for the heavy three-wheeler.
6. "Oritzo" is still read as Ozito PXC 18 V; not confirmed.

## Sources added in this session

- Mahindra Treo Zor: 8 kW, 42 N.m, 7% gradeability, GVW 995 kg, 3 h 50 min charge: https://www.trucksbuses.com/3-wheeler/load/mahindra-treo-zor/specifications ; pickup kerb 445 kg, 7.37 kWh, 80 km range: https://trucks.cardekho.com/en/trucks/mahindra/treo-zor/2216pickup ; width 1460 mm, clearance 123 mm, rating given as 7 degrees: https://cv.91wheels.com/three-wheelers/mahindra/treo-zor/specifications
- Euler HiLoad EV: kerb 656 kg, GVW 1413 kg, 12.4 kWh at 72 V, 88.55 N.m, clearance 300 mm: https://stridegreen.in/showroom/euler-vehicle.html ; gradeability 21%: https://www.91motors.com/auto-rickshaws/euler/hiload-ev ; 30% for the 1495 kg variant, charging time, real-world range: https://trucks.cardekho.com/en/trucks/euler/hi-load/specifications and https://trucks.cardekho.com/en/trucks/euler/hi-load/2200-deliver-van
- Victron SmartSolar MPPT 150/45 and 150/60: 2600 W and 3440 W nominal PV at 48 V, 50 A PV short-circuit limit, 3 kg: https://www.powerbox.com.au/products/victron-smartsolar-mppt-150-45-150-100
- Earlier sources (panels, battery, inverters, winch, tools, ASABE D497, bikes) are listed in the handover and the four-panel note.

## Code

`bikecamp_large_rebase.py` reproduces every table here from the saved inputs. `bikecamp_sketch.py` is the drawing helper. The earlier session's cells are preserved in `bikecamp_sketch_cells_recovered.py` and `bikecamp_calc_cells_recovered.py`.
