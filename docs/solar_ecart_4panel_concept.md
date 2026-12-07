# Solar eCart, four-panel bike-trailer concept

Concept-level sizing. Masses are built from section properties plus allowances and have not been through detailed design; joints, hinges and the hitch are not yet engineered.

## 1. Panel size decides everything

Four of the 2.28 x 1.13 m modules from the two-panel design weigh 114 kg on their own and make a trailer about 1.36 m wide. A two-wheeler cannot tow that. The trailer only works with modules about 0.67 m wide, which lets the wheels sit outboard of the stack and keeps the trailer at 0.89 m over the tyres.

| Panel set                               |   kWp |   Trailer, power box on bike (kg) |   Trailer, power box aboard (kg) |   Width over tyres (m) | Roof (m)    |   Roof (m2) |
|:----------------------------------------|------:|----------------------------------:|---------------------------------:|-----------------------:|:------------|------------:|
| 4 x 200 W glass, framed                 |  0.8  |                              95.5 |                            120.2 |                   0.9  | 2.72 x 1.49 |        4.05 |
| 4 x 185 W glass-free, framed            |  0.74 |                              74.6 |                             99.3 |                   0.91 | 2.74 x 1.51 |        4.14 |
| 4 x 430 W glass-free laminate           |  1.72 |                             107.1 |                            131.8 |                   1.31 | 4.36 x 2.06 |        9    |
| 4 x 550 W glass (earlier design module) |  2.2  |                             182.1 |                            206.8 |                   1.36 | 4.56 x 2.29 |       10.44 |

The two large sets are lower bounds: their eave beams and wheels were not resized for the longer span and higher load.

![Trailer mass against bike towing yardstick](../figures/fig_tow_mass.png)

## 2. One kit, three road modes

The four frames are joined into two hinged pairs. Each pair closes back to back, so glass faces outward and the module frames, not the glass, carry load. The lower pair always lies flat on the deck rails. The upper pair lies flat, opens into a tent, or stands on edge.

![Road modes](../figures/fig_road_modes.png)

| Mode       | Panel set   |   Dry mass (kg) |   Centre of mass (m) |   Top (m) |   Static rollover (g) |   Side area (m2) |   Static tip crosswind (km/h) |   Panels exposed |
|:-----------|:------------|----------------:|---------------------:|----------:|----------------------:|-----------------:|------------------------------:|-----------------:|
| Flat stack | glass200    |            95.5 |                 0.39 |      0.54 |                  1.05 |             0.28 |                           234 |                1 |
| A-frame    | glass200    |            95.5 |                 0.46 |      1.05 |                  0.9  |             1.04 |                            97 |                2 |
| Inverted T | glass200    |            95.5 |                 0.47 |      1.13 |                  0.88 |             1.15 |                            90 |                2 |
| Flat stack | earc185     |            74.6 |                 0.37 |      0.54 |                  1.1  |             0.28 |                           208 |                1 |
| A-frame    | earc185     |            74.6 |                 0.42 |      1.05 |                  0.96 |             1.04 |                            86 |                2 |
| Inverted T | earc185     |            74.6 |                 0.43 |      1.13 |                  0.95 |             1.15 |                            79 |                2 |

Stability figures are for the unladen trailer with the power box on the bike. Cargo placed low improves them. Rollover and crosswind values are static estimates, not handling limits.

Only one or two panels face the sky in the road modes. The array is wired as one four-panel string, and two panels (about 40 V) cannot charge a 48 V battery through a step-down controller. Charging therefore happens in camp mode.

## 3. Camp mode

The four telescopic legs and four eave-beam halves ride as the eight deck rails. At camp they come off, the two pairs open flat and splice into one 2.72 x 1.49 m roof at 2.00 m (low eave) to 2.26 m (high eave), with a 10 degree fall to a gutter. The stripped chassis keeps its spine, axle and wheels, so it still rolls and serves as a bench.

![Camp mode](../figures/fig_canopy_camp.png)

| Panel set   | Element                               | Load case                                 | Result                                                                          |
|:------------|:--------------------------------------|:------------------------------------------|:--------------------------------------------------------------------------------|
| glass200    | Eave beam 50x50x2 Al box, 2.72 m span | self-weight                               | 17 MPa; deflection 8 mm (span/362)                                              |
| glass200    | Eave beam 50x50x2 Al box, 2.72 m span | self-weight + 54 km/h gust (downward)     | 36 MPa; deflection 16 mm (span/169)                                             |
| glass200    | Leg, 35x2 inner tube at 2.26 m        | roof weight + gust + 150 N guy pretension | Euler 3781 N vs 463 N per leg (factor 8.2)                                      |
| glass200    | Canopy hold-down                      | 54 km/h gust uplift, 1.5x factor          | uplift 669 N vs dead weight 657 N; anchors must supply 346 N total (87 N each)  |
| earc185     | Eave beam 50x50x2 Al box, 2.72 m span | self-weight                               | 11 MPa; deflection 5 mm (span/560)                                              |
| earc185     | Eave beam 50x50x2 Al box, 2.72 m span | self-weight + 54 km/h gust (downward)     | 30 MPa; deflection 13 mm (span/202)                                             |
| earc185     | Leg, 35x2 inner tube at 2.26 m        | roof weight + gust + 150 N guy pretension | Euler 3781 N vs 412 N per leg (factor 9.2)                                      |
| earc185     | Canopy hold-down                      | 54 km/h gust uplift, 1.5x factor          | uplift 669 N vs dead weight 450 N; anchors must supply 553 N total (138 N each) |

The wind pressure is the one used in the two-panel analysis (850 N on 5.15 m2 at 54 km/h). Guy lines and four ground anchors are required, not optional: the glass-free roof weighs less than the gust uplift.

## 4. Adjustable L-angle frame

![Frame kit](../figures/fig_frame_kit.png)

Each frame is four corner pieces and four slotted rails in 25 x 25 x 3 aluminium angle. The drawn adjustment range (1.20 to 1.75 m long, 0.54 to 0.80 m wide) takes four of the seven modules checked. Wider modules fit a larger frame but push the trailer past 1 m.

## 5. Bike

| Bike                       |   Kerb (kg) |   2/3 kerb (kg) | Pack                             | Payload                      | India                                                              | Notes                                                                                                    |
|:---------------------------|------------:|----------------:|:---------------------------------|:-----------------------------|:-------------------------------------------------------------------|:---------------------------------------------------------------------------------------------------------|
| Sur-Ron Light Bee X (2025) |          57 |              38 | 60 V 40 Ah (2.4 kWh), removable  | max load 100 kg              | not sold officially (import)                                       | 2026 model: 72 V 35 Ah, 10 kW, about 59 kg. No rack or tow point.                                        |
| UBCO 2x2 (3.1 kWh)         |          71 |              47 | 50 V 52 Ah (3.1 kWh), removable  | 150 kg incl. rider           | not sold officially (NZ/AU/US/EU/UK)                               | Two hub motors (2WD), 50 km/h, front and rear racks, 19 lugs, 12 V and USB outlets. No tow rating found. |
| Sur-Ron Ultra Bee          |          88 |              59 | 74 V 55 Ah (4.1 kWh)             | not found                    | not sold officially (import)                                       | 21-25 kW peak quoted.                                                                                    |
| Ultraviolette Shockwave    |         120 |              80 | 4 kWh, fixed (voltage not found) | two-seater; rating not found | yes - Rs 1.75 lakh ex-showroom, deliveries reported from July 2026 | Road-legal dual-sport, 505 N.m at the wheel, switchable ABS.                                             |
| Sur-Ron Storm Bee F        |         127 |              85 | 104 V platform                   | not found                    | not sold officially (import)                                       | Full-size enduro; weight quoted as about 280 lb.                                                         |

The two-thirds-of-kerb figure is the UK road rule for motorcycles towing trailers (also 150 kg and 1 m wide at most). It is a road yardstick, not an off-road limit, and none of these bikes has a published tow rating that I found.

## 6. Battery, inverter, controller

![Single-line diagram](../figures/fig_single_line.png)

| Component                 | Selection                                                                    |   Mass (kg) | Key numbers                                                                                        | Price seen                                                                           | Basis                                             |
|:--------------------------|:-----------------------------------------------------------------------------|------------:|:---------------------------------------------------------------------------------------------------|:-------------------------------------------------------------------------------------|:--------------------------------------------------|
| PV modules (glass option) | 4 x 200 W mono, 12 V class, 1480 x 670 x 30 mm, wired in series              |        44   | 79 V at max power, 93 V open circuit (STC); about 100 V at 0 C assuming -0.3 %/K                   | Rs 5,800 each (Amazon.in 200 W, 148 x 66 cm listing)                                 | sourced dims/mass; cold Voc assumed coefficient   |
| PV modules (light option) | 4 x 185 W glass-free framed (Sunman eArc SMA185M class), 1497 x 676 x 35 mm  |        22.8 | same footprint and string layout as the glass option                                               | not found for this model; A$460 for a 175 W frameless eArc at an Australian retailer | sourced dims/mass; India availability not checked |
| Battery                   | LiFePO4 16S, 51.2 V 30 Ah (1.54 kWh), BMS rated 40 A continuous              |        12.5 | hob at 0.85 kW draws about 18 A (0.61 C); listings show 11.5-14 kg                                 | Rs 17,000-24,600 (Indian pack listings)                                              | sourced                                           |
| Charge controller         | MPPT, 150 V PV input, 35 A, 48 V battery                                     |         1.3 | array charges at up to about 16 A; a 100 V controller is too low for the cold open-circuit voltage | not re-priced (earlier BOM: Rs 25,000-52,000 for MPPT plus inverter)                 | mass is an estimate                               |
| Inverter                  | Pure sine, 48 V, 1200 VA (Victron Phoenix 48/1200 class)                     |         7.4 | 1000 W at 25 C, 850-900 W at 40 C, 2200-2400 W peak, 10 W zero-load, 36.8-62 V input               | EUR 308.51 (one European listing)                                                    | sourced                                           |
| Inverter (alternative)    | Pure sine, 48 V, 2 kVA                                                       |        10   | needed if the hob pulses at full power or the bike charger exceeds about 0.85 kW                   | not re-priced                                                                        | mass from the earlier 2-panel budget              |
| Wiring and protection     | DC isolator, string fuse, 60 A battery fuse, 48-to-12 V converter, enclosure |         3.5 |                                                                                                    | not priced                                                                           | estimate                                          |

## 7. Energy (Delhi, flat-plate yield from the earlier analysis)

| Panel set   | Case                  |   PV (kWh/day) |   Cooking (kWh/day) |   Surplus (kWh/day) |   Bike km at 24 Wh/km |   Bike km at 48 Wh/km |
|:------------|:----------------------|---------------:|--------------------:|--------------------:|----------------------:|----------------------:|
| glass200    | annual mean           |           3.02 |                1.65 |                1.37 |                    45 |                    22 |
| glass200    | January (worst month) |           1.8  |                1.65 |                0.14 |                     5 |                     2 |
| earc185     | annual mean           |           2.79 |                1.65 |                1.14 |                    38 |                    19 |
| earc185     | January (worst month) |           1.66 |                1.65 |                0.01 |                     0 |                     0 |

Cooking is the earlier two-meals-for-four figure. Bike distance assumes 80% inverter-plus-charger efficiency (assumed) and either the Shockwave's claimed 24 Wh/km or twice that for off-road towing (assumed).

## 8. Open items

1. Hinge, splice and leg-socket details, and how the upright pair is braced in the inverted-T mode beyond straps.
2. Hitch design for a bike with rear suspension, and the overrun brake.
3. Whether the chosen hob holds a steady 0.85 kW or pulses at full power; the answer sets the inverter size.
4. Pack voltage and charger rating of the chosen bike.
5. Road shock on glass modules off-road; not analysed.
6. The earlier finding stands that a trailer behind a two-wheeler needs its own approval for Indian public roads.

Tables: [ecart4_mass_budget.csv](../data/ecart4_mass_budget.csv), [ecart4_bike_options.csv](../data/ecart4_bike_options.csv), [ecart4_power_system.csv](../data/ecart4_power_system.csv).
