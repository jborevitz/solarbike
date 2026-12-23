# Phenomobile Lite: design note (23 Dec 2026)

Small solar four-wheel farm rover for phenotyping, soil sampling, planting and light drip-line work. Concept level; nothing built or tested. The [interactive 3D page](https://jborevitz.github.io/solarbike/phenomobile/) ([source](../phenomobile/index.html)) holds the model, sliders, cut list and full parts list.

## Decisions taken as defaults (change freely)
- 2.0 m wheelbase, 1.5 m track, 30 degree solar tent, tools on the centreline under the tent.
- "~500 W" was read as 500 W total for Lite (2 x 250 W, fits inside the wheels) and 2 x 500 W for Full (overhangs the track).
- Each corner = 26 x 4 in fat-bike wheel, rigid fork, headset, steering motor, 350 W 24/36 V gearmotor chained 6:1 to the disc-brake mount. All four wheels steer.
- Batteries central, not in the wheels. Stock e-bike hub motors rejected for Lite: they overheat pulling at 2 km/h, and geared ones freewheel (no reverse, no motor braking).
- No robot arm: auger, camera hood and seed/water tube are 40 cm apart; the rover rolls forward to swap tools.
- Fv/Fm only at night (crop dark-adapted); daytime gives reflectance and steady fluorescence.

## Calculated numbers
| | Lite | Full |
|---|---|---|
| Mass, kg | 172 | 375 |
| Wheel torque, Nm | 61 | 130 |
| Torque per wheel if skid-steered, Nm | 124 | 271 |
| Pull left for tools, N | 491 | 1,045 |
| Rip depth sand / loam / clay, cm | 7.4 / 5.7 / 4.8 | 15.8 / 12.1 / 10.3 |
| 75 mm auger depth in moist loam, mm | 340 | 850 |
| Solar at 5 sun hours, kWh/day | 1.7 | 3.4 |
| Sample sites a day, 100 m apart | 95 | 108 (time-limited) |
| Parts + 10%, A$ | 10,949 | 74,965 |
| Parts + 10%, US$ (0.663) | 7,300 | 49,700 |

Assumptions: rolling drag 10% of weight, traction limit 40% of weight, drivetrain efficiency 55% / 70%, solar yield = flat sun x cos 30 x 0.78, auger wall shear 12 / 20 / 40 kPa, ASABE D497 draft for a 5 cm chisel point at 2 km/h (range +/-50%). Most prices are estimates; Full is almost entirely estimates. Labour, freight and duty excluded.

## Open
Fork and headset side load; tent wind uplift; real push and motor heat at 2 km/h; whether the A$ or US$ limit applies; safety around people and livestock; licence and base software (Acorn and ArduPilot are candidates).

## Next step
Build one corner on a bench and measure push and temperature at 2 km/h.
