# Solar bike camp: parts lists and costing, Small and Large (3 December 2026)

Parts cost for a single unit of each trailer at Australian retail prices, with a low and a high for every line. This follows the design in [solar_bike_camp_design_note.md](../docs/solar_bike_camp_design_note.md). Fleet operation and the lease model are not covered.

!`Use case and market`

## 1. Result

| | Small | Large |
|---|---|---|
| Trailer parts, all groups | A$4,047 to A$6,570 | A$8,897 to A$12,821 |
| In US dollars | US$2,684 to US$4,358 | US$5,901 to US$8,504 |
| Parts mass | 144 kg | 351 kg |

Trailer plus tow vehicle:

| Set                                                              |   A$ low |   A$ high |   US$ low |   US$ high |
|:-----------------------------------------------------------------|---------:|----------:|----------:|-----------:|
| Small trailer + AWD fat e-bike                                   |    6,086 |     8,669 |     4,037 |      5,750 |
| Small trailer + UBCO 2x2                                         |   11,546 |    15,569 |     7,659 |     10,327 |
| Large trailer + Euler HiLoad (Indian price, landed cost unknown) |   15,905 |    19,829 |    10,550 |     13,153 |

Exchange rates used (2 December 2026): A$1.5076, Rs 92.93 and Rp 18,399 per US dollar. Source table: [bikecamp_set_prices.csv](../data/bikecamp_set_prices.csv).

## 2. How to read these numbers

1. They are parts only. Fabrication labour, freight, assembly, wheel brakes, spares, warranty and margin are excluded.
2. Every price was read from web-search extracts of retail listings by a research sub-agent, not from live pages, and some extracts are months to years old (aluminium sections up to about four years). Treat every figure as provisional.
3. GST status is stated on only 13 of the 69 price rows; the rest are unverified.
4. Three components have no Australian listing and are priced from US listings converted to A$: the 550 W module (low end), the 51.2 V 30 Ah battery, and the 1200 VA inverter (US 120 V variant). The single Australian 550 W listing found is from a low-confidence seller.
5. Aluminium is costed pro rata by the metre or square metre plus 10% for offcuts. Buying whole 6.5 m lengths and full sheets for one unit costs more.
6. Lines marked "allowance, not sourced" are my estimates: A$190 to A$440 on Small and A$470 to A$990 on Large.
7. Parts masses reconcile with the design note to within 1 kg.
8. Tools are priced on one 18 V swappable-battery platform (Ozito PXC listings used as the example). Any platform with a chainsaw, pump and drill on a common battery fits the design.

## 3. Cost by group

### Small

| Group                          |   Mass (kg) |   A$ low |   A$ high |   US$ low |   US$ high |
|:-------------------------------|------------:|---------:|----------:|----------:|-----------:|
| Solar                          |          44 |      600 |     1,320 |       398 |        876 |
| Frame                          |          10 |      384 |       464 |       255 |        308 |
| Chassis                        |          24 |      272 |       530 |       180 |        352 |
| Canopy                         |          16 |      269 |       507 |       178 |        336 |
| Cargo                          |           5 |       41 |        96 |        27 |         64 |
| Water                          |           4 |      399 |       650 |       265 |        431 |
| Power                          |          25 |    1,530 |     2,094 |     1,015 |      1,389 |
| Tools                          |          16 |      552 |       909 |       366 |        603 |
| TRAILER WITHOUT TOOLS OR WINCH |         128 |    3,495 |     5,661 |     2,318 |      3,755 |
| TOTAL PARTS                    |         144 |    4,047 |     6,570 |     2,684 |      4,358 |

### Large

| Group                          |   Mass (kg) |   A$ low |   A$ high |   US$ low |   US$ high |
|:-------------------------------|------------:|---------:|----------:|----------:|-----------:|
| Solar                          |         114 |    1,227 |     1,596 |       814 |      1,059 |
| Frame                          |          16 |      788 |       908 |       523 |        602 |
| Chassis                        |          54 |      808 |     1,166 |       536 |        773 |
| Canopy                         |          30 |      592 |     1,039 |       393 |        689 |
| Cargo                          |          27 |      393 |       540 |       261 |        358 |
| Water                          |           6 |      399 |       650 |       265 |        431 |
| Power                          |          52 |    2,877 |     3,861 |     1,908 |      2,561 |
| Winch                          |          17 |      565 |     1,106 |       375 |        734 |
| Tools                          |          35 |    1,248 |     1,955 |       828 |      1,297 |
| TRAILER WITHOUT TOOLS OR WINCH |         299 |    7,084 |     9,760 |     4,699 |      6,474 |
| TOTAL PARTS                    |         351 |    8,897 |    12,821 |     5,901 |      8,504 |

Source table: [bikecamp_cost_summary.csv](../data/bikecamp_cost_summary.csv).

Reading:

1. The power box is the largest group on both trailers, at 32 to 38% of Small and 30 to 32% of Large parts cost.
2. On Small the panels swing the total most: the same 200 W module is listed from A$150 to A$330.
3. Water is A$399 to A$650 on both because the listings found were a branded gravity filter and a marine bladder; cheaper equivalents are an easy saving.
4. Tools and the winch kit are 14% of Small and 20 to 24% of Large; a customer who already owns a tool platform does not need them.

## 4. Parts list: Small

| Group   | Item                             | Specification                                     |   Qty | Unit   |   Mass (kg) |   A$ low |   A$ high | Price basis                                                                                   |
|:--------|:---------------------------------|:--------------------------------------------------|------:|:-------|------------:|---------:|----------:|:----------------------------------------------------------------------------------------------|
| Solar   | PV module                        | 200 W mono, 12 V class, 1480 x 670 x 30 mm, glass |  4    | pc     |        44   |      600 |     1,320 | AU listings                                                                                   |
| Frame   | Panel frames, slotted L-angle    | 25x25x3 Al angle; 4 frames                        | 19.8  | m      |         9.5 |      304 |       304 | AU listing, pro-rata + 10% offcuts                                                            |
| Frame   | Hinges, corner pieces, fasteners | 2 hinge lines, 16 corners, stainless fixings      |  1    | set    |         0   |       80 |       160 | allowance, not sourced                                                                        |
| Chassis | Spine + drawbar                  | 50x50x3 Al box                                    |  2.33 | m      |         3.5 |       48 |        61 | AU listings (low is ~4 years old), pro-rata + 10% offcuts                                     |
| Chassis | Axle beam                        | 50x50x3 Al box                                    |  0.85 | m      |         1.3 |       18 |        22 | AU listings (low is ~4 years old), pro-rata + 10% offcuts                                     |
| Chassis | Cross-bearers + brackets         | 2 x 40x40x4 Al angle (priced as 30x30x3 angle)    |  1.4  | m      |         1.6 |       30 |        30 | AU listing, pro-rata + 10% offcuts                                                            |
| Chassis | Wheels + stub axles              | pair, 20 x 3.0 in, about 100 kg each              |  1    | pair   |         8   |      116 |       248 | AU 16 in wheelbarrow-type wheels; axle not found, A$40-80 allowance                           |
| Chassis | Hitch, safety chain              | pivot hitch to bike rack or frame                 |  1    | set    |         6   |       31 |       110 | bicycle-trailer hitch only (no moped coupling found) + chain allowance A$20-40                |
| Chassis | Deck board                       | 9 mm ply, 1.49 x 0.68 m                           |  1    | pc     |         3.6 |       30 |        60 | allowance, not sourced                                                                        |
| Canopy  | Telescopic legs, outer           | 40 x 2 Al tube, 4 x 1.45 m                        |  5.8  | m      |         4.9 |       51 |        56 | AU listings, pro-rata + 10% offcuts                                                           |
| Canopy  | Telescopic legs, inner           | 35 x 2 Al tube, 4 x 1.10 m                        |  4.4  | m      |         2.5 |       39 |        43 | not found; 40 x 2 tube price used                                                             |
| Canopy  | Eave beams                       | 50x50x2 Al box, 4 halves                          |  5.52 | m      |         6.1 |       75 |        79 | AU listings (~4 years old), pro-rata + 10% offcuts                                            |
| Canopy  | Ground anchors                   | screw-in                                          |  4    | pc     |         1.6 |       72 |       260 | AU listings                                                                                   |
| Canopy  | Guy lines                        | rope or ratchet strap                             |  4    | pc     |         1.4 |       32 |        69 | AU ratchet tie-downs                                                                          |
| Water   | Gutter, downpipe                 | PVC or folded Al, 2.8 m                           |  1    | set    |         0.7 |       30 |       100 | allowance, not sourced                                                                        |
| Water   | Collapsible water container      | 50-100 L                                          |  1    | pc     |         0.8 |      174 |       225 | AU marine bladder                                                                             |
| Water   | Gravity water filter             | ceramic or hollow fibre                           |  1    | pc     |         2   |      195 |       325 | AU listings                                                                                   |
| Cargo   | Top box                          | 100 L lidded crate                                |  1    | pc     |         4   |       20 |        75 | AU listings                                                                                   |
| Cargo   | Top-box cross bars + straps      | 2 x 0.70 m 25x25x3 angle                          |  1.4  | m      |         1.1 |       21 |        21 | AU listing, pro-rata + 10% offcuts                                                            |
| Power   | Battery                          | LiFePO4 51.2 V 30 Ah (1.54 kWh), 40 A BMS         |  1    | pc     |        12.5 |      482 |       618 | US listing converted; no AU 30 Ah pack found (AU 100 Ah pack pro-rata gives a similar figure) |
| Power   | Charge controller                | MPPT 150 V / 35 A                                 |  1    | pc     |         1.3 |      252 |       335 | AU listings                                                                                   |
| Power   | Inverter                         | pure sine 48 V 1200 VA                            |  1    | pc     |         7.4 |      450 |       504 | low: US 120 V variant converted; high: AU bracketing models; no AU 230 V 48/1200 price found  |
| Power   | Enclosure                        | weatherproof case                                 |  1    | pc     |         2   |      150 |       319 | AU listings                                                                                   |
| Power   | Cable, MC4 leads, isolator, fuse |                                                   |  1    | set    |         1.5 |      196 |       318 | AU leads, isolator, fuse + cable allowance A$50-100                                           |
| Tools   | Cordless chainsaw kit            | 18 V platform, with battery and charger           |  1    | kit    |         3.6 |      128 |       224 | AU; deal report and 2023 RRP                                                                  |
| Tools   | Spare tool batteries             | 18 V 4.0 Ah (72 Wh)                               |  3    | pc     |         1.9 |      207 |       207 | AU listing                                                                                    |
| Tools   | Extra fast charger               | same platform                                     |  1    | pc     |         0.3 |       40 |        75 | low: battery + charger pack; high: multi-charger; single charger not listed alone             |
| Tools   | Submersible pump                 | 350 W dirty-water                                 |  1    | pc     |         4.2 |       85 |        85 | AU listing                                                                                    |
| Tools   | Induction cooktop                | single zone                                       |  1    | pc     |         2.5 |       42 |       198 | AU; low is a member deal                                                                      |
| Tools   | Hand cable puller                | 1-2 t                                             |  1    | pc     |         4   |       50 |       120 | allowance, not sourced                                                                        |

## 5. Parts list: Large

| Group   | Item                                          | Specification                                |   Qty | Unit   |   Mass (kg) |   A$ low |   A$ high | Price basis                                                                                                                 |
|:--------|:----------------------------------------------|:---------------------------------------------|------:|:-------|------------:|---------:|----------:|:----------------------------------------------------------------------------------------------------------------------------|
| Solar   | PV module                                     | 550 W class, 2278 x 1134 mm, glass           |  4    | pc     |       114   |    1,227 |     1,596 | low: US 550 W listing converted (10-unit minimum); high: AU 510 W proxy; the one AU 550 W listing (A$331) is low-confidence |
| Frame   | Panel frames, slotted L-angle                 | 30x30x3 Al angle; 4 frames                   | 31.4  | m      |        16.5 |      668 |       668 | AU listing, pro-rata + 10% offcuts                                                                                          |
| Frame   | Hinges, corner pieces, fasteners              | 2 hinge lines, 16 corners, stainless fixings |  1    | set    |         0   |      120 |       240 | allowance, not sourced                                                                                                      |
| Chassis | Ladder rails + A-frame drawbar                | 60x60x3 Al box                               |  7.18 | m      |        13.3 |      218 |       218 | AU listing for 65x65x3, pro-rata + 10% offcuts                                                                              |
| Chassis | Axle beam                                     | 60x60x4 Al box (priced as 60x60x3)           |  1.32 | m      |         3.2 |       40 |        40 | AU listing for 65x65x3, pro-rata + 10% offcuts                                                                              |
| Chassis | Cross-bearers + brackets                      | 4 x 50x50x3 Al box                           |  4.56 | m      |         8.4 |       94 |       119 | AU listings (low is ~4 years old), pro-rata + 10% offcuts                                                                   |
| Chassis | Wheels, hubs, stub axles                      | pair, at least 250 kg each                   |  1    | pair   |        20   |      349 |       515 | AU 13 in trailer wheels + hub and stub-axle pair                                                                            |
| Chassis | Coupling + safety chain                       | 50 mm ball                                   |  1    | set    |         9   |      107 |       274 | AU override coupling + chain kit; wheel brakes not priced                                                                   |
| Cargo   | Under-box, floor + walls                      | 2.0 mm Al sheet, 3.28 m2                     |  3.28 | m2     |        17.7 |      209 |       277 | AU listings per 2.4 x 1.2 m sheet, pro-rata + 10% offcuts                                                                   |
| Cargo   | Under-box, top skin                           | 1.0 mm Al sheet, 2.48 m2                     |  2.48 | m2     |         6.7 |      104 |       104 | AU listing per 2.4 x 1.2 m sheet, pro-rata + 10% offcuts                                                                    |
| Cargo   | Under-box rim, stiffeners, tail-door hardware |                                              |  1    | set    |         2.5 |       80 |       160 | allowance, not sourced                                                                                                      |
| Canopy  | Telescopic legs, outer                        | 50 x 2 Al tube, 6 x 1.45 m                   |  8.7  | m      |         9.5 |       97 |       201 | AU listings, pro-rata + 10% offcuts                                                                                         |
| Canopy  | Telescopic legs, inner                        | 45 x 2 Al tube, 6 x 1.35 m                   |  8.1  | m      |         5.9 |      214 |       214 | AU listing for 44.45 x 3.25 mm, pro-rata + 10% offcuts                                                                      |
| Canopy  | Eave beams                                    | 50x50x2 Al box, 4 halves                     |  9.2  | m      |        10.1 |      125 |       131 | AU listings (~4 years old), pro-rata + 10% offcuts                                                                          |
| Canopy  | Ground anchors                                | screw-in                                     |  6    | pc     |         2.6 |      108 |       390 | AU listings                                                                                                                 |
| Canopy  | Guy lines                                     | rope or ratchet strap                        |  6    | pc     |         2.4 |       48 |       104 | AU ratchet tie-downs                                                                                                        |
| Water   | Gutter, downpipe                              | PVC or folded Al, 4.6 m                      |  1    | set    |         1.2 |       30 |       100 | allowance, not sourced                                                                                                      |
| Water   | Collapsible water container                   | 50-100 L                                     |  1    | pc     |         1.3 |      174 |       225 | AU marine bladder                                                                                                           |
| Water   | Gravity water filter                          | ceramic or hollow fibre                      |  1    | pc     |         3   |      195 |       325 | AU listings                                                                                                                 |
| Power   | Battery                                       | 2 x LiFePO4 51.2 V 30 Ah (3.07 kWh)          |  2    | pc     |        25   |      965 |     1,236 | US listing converted; no AU 30 Ah pack found (AU 100 Ah pack pro-rata gives a similar figure)                               |
| Power   | Charge controller                             | MPPT 150 V / 45 A                            |  1    | pc     |         3   |      321 |       411 | AU listings                                                                                                                 |
| Power   | Inverter                                      | pure sine 48 V 3 kVA                         |  1    | pc     |        19   |    1,206 |     1,498 | AU listings                                                                                                                 |
| Power   | Enclosure                                     | weatherproof case                            |  1    | pc     |         3   |      150 |       319 | AU listings                                                                                                                 |
| Power   | Cable, MC4 leads, isolator, fuse              | two strings                                  |  1    | set    |         2   |      235 |       397 | AU leads, isolator, fuse + cable allowance A$50-100                                                                         |
| Winch   | 12 V winch                                    | 1134 kg line pull, synthetic rope            |  1    | pc     |         6.7 |      139 |       430 | AU listings                                                                                                                 |
| Winch   | 12 V buffer battery                           | LiFePO4 20-30 Ah                             |  1    | pc     |         4   |      100 |       239 | AU listings                                                                                                                 |
| Winch   | DC-DC converter                               | 48 V to 12 V, 30 A                           |  1    | pc     |         3.5 |      259 |       329 | AU listings                                                                                                                 |
| Winch   | Snatch block                                  | at least 2 t                                 |  1    | pc     |         2   |       48 |        60 | AU listings                                                                                                                 |
| Winch   | Tree-trunk strap                              |                                              |  1    | pc     |         1   |       19 |        48 | AU listings                                                                                                                 |
| Tools   | Cordless chainsaw kit                         | 18 V platform, with battery and charger      |  1    | kit    |         3.6 |      128 |       224 | AU; deal report and 2023 RRP                                                                                                |
| Tools   | Spare tool batteries                          | 18 V 4.0 Ah (72 Wh)                          |  7    | pc     |         4.5 |      483 |       483 | AU listing                                                                                                                  |
| Tools   | Extra fast chargers                           | same platform                                |  3    | pc     |         1.1 |      120 |       225 | low: battery + charger pack; high: multi-charger; single charger not listed alone                                           |
| Tools   | Drill/driver + hand tools                     | same platform                                |  1    | set    |         6   |      150 |       250 | drill skin sourced; hand tools A$100-200 allowance                                                                          |
| Tools   | Submersible pump                              | 350 W dirty-water                            |  1    | pc     |         4.2 |       85 |        85 | AU listing                                                                                                                  |
| Tools   | Induction cooktop                             | single zone                                  |  1    | pc     |         2.5 |       42 |       198 | AU; low is a member deal                                                                                                    |
| Tools   | 12 V transfer pump for filter                 |                                              |  1    | pc     |         1   |       40 |        90 | allowance, not sourced                                                                                                      |
| Tools   | Tine + drag scoop                             | fabricated steel                             |  1    | set    |        12   |      200 |       400 | allowance, not sourced                                                                                                      |

Full line items with unit prices: [bikecamp_parts_costing.csv](../data/bikecamp_parts_costing.csv). Every listing behind them, with URLs: [component_prices.csv](../data/component_prices.csv).

## 6. Tow vehicles

| For   | Vehicle                                                                     | Market                        |   A$ low |   A$ high |   US$ low |   US$ high | Note                                                                       |
|:------|:----------------------------------------------------------------------------|:------------------------------|---------:|----------:|----------:|-----------:|:---------------------------------------------------------------------------|
| Small | Dual-motor AWD fat-tyre e-bike (Keteles K800 class, 2 x 1000 W, 48 V 23 Ah) | Australia                     |    2,039 |     2,099 |     1,352 |      1,392 | Australian store price                                                     |
| Small | UBCO 2x2 utility bike (2 x 1 kW AWD, 3.1 kWh)                               | Australia                     |    7,499 |     8,999 |     4,974 |      5,969 | Work Bike to Special Edition                                               |
| Large | Euler HiLoad EV cargo three-wheeler                                         | India (not sold in Australia) |    7,008 |     7,008 |     4,648 |      4,648 | Rs 4.32 lakh ex-showroom converted; no freight, duty or compliance         |
| Large | Mahindra Treo Zor cargo three-wheeler                                       | India (not sold in Australia) |    5,759 |     6,392 |     3,820 |      4,240 | Rs 3.55-3.94 lakh ex-showroom converted; no freight, duty or compliance    |
| Large | Selis Pandan (500 W, 200 kg) to Selis Bromo (about 300 kg payload)          | Indonesia                     |    1,147 |     4,330 |       761 |      2,872 | from news round-ups, not dealer listings; payload below the 401 kg trailer |
| Large | CargoCraft HeavyHaul pedal-assist cargo trike (200-250 kg incl. rider)      | Australia                     |    8,450 |    12,450 |     5,605 |      8,258 | 25 km/h pedal-assist, 300 kg max total; cannot tow the Large trailer       |

Source table: [bikecamp_vehicle_prices.csv](../data/bikecamp_vehicle_prices.csv).

Reading:

1. Small has a tow vehicle on sale in Australia now at about A$2,000 (dual-motor fat e-bike) or A$7,500 to A$9,000 (UBCO 2x2).
2. **No suitable Large tow vehicle was found on sale in Australia.** The only Australian cargo trikes found are 25 km/h pedal-assist machines with 200 to 250 kg total payload, which cannot tow a 401 kg trailer. The Euler HiLoad and Mahindra Treo Zor prices are Indian ex-showroom prices converted to A$; freight, duty and whatever is needed to operate one in Australia are not included and were not researched.
3. The Indonesian three-wheelers found carry 200 to 300 kg and are priced from news round-ups, not dealer listings.

## 7. Where cost can come down

Indian listings already in the project record, converted at today's rate, against the Australian range:

| Item                      | Indian listing (A$)   | Australian range (A$)   | Indian basis                               |
|:--------------------------|:----------------------|:------------------------|:-------------------------------------------|
| 200 W module              | 94                    | 150-330                 | Rs 5,800 each (4-panel note)               |
| 550 W module              | 250-321               | 307-399                 | Rs 28-36 per Wp TOPCon (first design note) |
| 51.2 V 30 Ah LiFePO4 pack | 276-399               | 482-618                 | Rs 17,000-24,600 (4-panel note)            |

These are retail listings in both markets, not volume quotes, so they indicate sourcing headroom only. No mass-production cost estimate has been made.

## 8. Not found or substituted

- al_tube_35 (no 35 mm OD x 2 mm round tube listing; nearest priced size is 40 x 2)
- wheel_small_axle (no priced axle or stub axle for 25.4 mm bore wheelbarrow wheels)
- inv_48_1200_au230v (no Australian listing explicitly priced for the Phoenix 48/1200 230 V AU/NZ; US 120 V price and an AU bracket supplied instead)
- batt_48v30_au (no Australian 48 V ~30 Ah LiFePO4 listing; US price and a 100 Ah AU pack supplied instead)
- tool_charger_single (no listing for the Ozito PXC fast charger alone; battery + charger pack price supplied instead)
- pv550_au_established (no single 550 W 2278 x 1134 mm module from an established Australian retailer; one low-confidence AU listing, a 510 W AU proxy and a US price supplied instead)
- hitch_small: no motorbike/moped trailer coupling found, bicycle child/cargo-trailer hitches only
- anchor: no guy-rope listing found, ratchet tie-downs only

## 9. Not done

1. Fleet operation and the lease or subscription model.
2. Fabrication labour, freight and landed cost of a Large tow vehicle in Australia.
3. Volume pricing and a 2035 cost trajectory.
4. Large frame-kit and single-line drawings; charger matching for the heavy three-wheeler.
