# Phenomobile Lite: design note (23 Dec 2026)

Small solar four-wheel farm rover for phenotyping, soil sampling, planting and light drip-line work. Concept level; nothing built or tested. The [interactive 3D page](https://jborevitz.github.io/solarbike/phenomobile/) ([source](../phenomobile/index.html)) holds the model, sliders, cut list, full parts list and the Avonside field runs.

## Decisions taken as defaults (change freely)
- 2.0 m wheelbase, 1.5 m track, 30 degree solar tent, tools on the centreline under the tent.
- Solar is 2 x 500 W on both versions. On the Lite these are compact 1.76 x 1.13 m panels, about A$221 each. The narrow forest frame carries one 500 W panel laid flat.
- The target for the Lite base model is A$10,000 in parts. Tines, blade, tilting auger, winch and hole camera are add-ons (A$2,200 together).
- Each corner = 26 x 4 in fat-bike wheel, rigid fork, headset, steering motor, 350 W 24/36 V gearmotor stepped down about 9:1 by two chains to the disc-brake mount. All four wheels steer.
- Batteries central, not in the wheels. Stock e-bike hub motors rejected for Lite: they overheat pulling at 2 km/h, and geared ones freewheel (no reverse, no motor braking).
- No robot arm: auger, camera hood and seed/water tube are 40 cm apart; the rover rolls forward to swap tools.
- Fv/Fm only at night (crop dark-adapted); daytime gives reflectance and steady fluorescence.

## Calculated numbers
| | Lite | Lite, narrow | Full |
|---|---|---|---|
| Wheelbase x track, m | 2.0 x 1.5 | 1.8 x 0.9 | 2.0 x 1.5 |
| Mass with 10 L of water, kg | 196 | 160 | 375 |
| Wheel torque, Nm | 91 | 91 | 130 |
| Torque per wheel if skid-steered, Nm | 142 | 174 | 271 |
| Pull left for tools, N | 769 | 629 | 1,045 |
| Rip depth sand / loam / clay, one tine, cm | 10.8 / 8.9 / 7.6 | 8.8 / 7.3 / 6.2 | 15.8 / 12.1 / 10.3 |
| 75 mm auger depth in moist loam, mm | 340 | 340 | 850 |
| Static tip angle | 41° | 29° | 42° |
| Solar at 5 sun hours, kWh/day | 3.4 | 1.95 | 3.4 |
| Sample sites a day, 100 m apart (time-limited) | 108 | 108 | 108 |
| Parts, A$ | 9,614 | 9,117 | 68,150 |
| Parts + 10%, A$ | 10,575 | 10,029 | 74,965 |

With both tines down, each goes about half as deep.

Assumptions: rolling drag 10% of weight, traction limit 40% of weight, drivetrain efficiency 55% / 70%, solar yield = flat sun x cos 30 x 0.78, auger wall shear 12 / 20 / 40 kPa, ASABE D497 draft for a 5 cm chisel point at 2 km/h (range +/-50%). Most prices are estimates; Full is almost entirely estimates. Labour, freight and duty excluded.

## Tools added for Avonside
- **Water:** a cordless 30 L wet/dry vac is the tank, filler and blower, so mud never passes through a pump. At 15 kPa it lifts water 1.5 m at the very most; plan on 1 m. Blowing into the bottom of the drum keeps clay stirred, and the blower clears leaves off the trail.
- **Twin tines:** one behind each rear wheel, each with its own depth actuator.
- **Angled blade with a gapped edge:** rolls 10 to 15 cm rocks (1.4 to 4.7 kg) to the downhill side and leaves the soil. Loose rocks slide with under 30 N; half-buried ones need roughly 80 to 530 N.
- **Tilting auger:** laid back 45° and turning slowly, it kicks rocks sideways over a strip 10 to 20 cm wide. It needs a spring that lets it trip back, because a 24 mm shaft should see no more than about 600 N at the tip and a stiff mount hitting fixed rock could pass 2,000 N. It also needs its own bearing to protect the gearbox.
- **Winch:** a steel drum beside the drip reel, with 100 m of 5 mm synthetic rope and a brake that holds with the power off. The pull is 0.8 to 1.2 kN straight up the hill, at about 250 W and 0.12 m/s.
- **Drip tape:** about 13 g a metre for thin 16 mm tape, so all five rows need about 10 kg.

## Avonside field runs (modelled)
Results for both frames are in [phenomobile_avonside_tests.csv](../data/phenomobile_avonside_tests.csv).
- **Contour rows:** five rows from 1178.5 m up, 1.5 m apart in height, on the slope east of the house. They were redrawn from the drone survey because the earlier 1178.5 m line rises and falls about 3 m on it. Peg them before planting.
- **Climb:** the tyres slip near 22° at a grip of 0.5. The hillside is 25 to 29°, so straight up needs the winch. The bike trail peaks near 17°.
- **Side slope:** this is what stops the rover on uncut trail. The limit used is two-thirds of the tip angle or 21°, whichever is less. The uncut hill leans about 25°.
- **Bench cutting:** needs a starter bench about 0.7 m wide first, then about 59 passes with the narrow frame on the bike trail. The south trail needs no starter and about 35 passes, so test there first.
- **Switchbacks:** 11 on the bike trail. Drilling about 120 holes to loosen a 3 m turning pad takes about 1.5 hours and 0.7 kWh each.
- **A year's plan:** farm work by day, then one cutting pass on the stored charge. A pass and the trip use about 0.78 kWh of the 1.44 kWh battery.

Assumed: 45 kPa to cut soil and half the pull wasted (pass counts good to a factor of two either way), 85 s per plant, 8 m terrain grid in the forest, no roots, logs or banks mapped. Rocks drawn on the trails are illustrative. The creek line may be dry; check pumping rules.

Terrain and trees: drone survey near the house; 2018 LiDAR, © State of New South Wales (Spatial Services); wider terrain Copernicus DEM GLO-30.

## Open
Fork and headset side load, more so with a full tank and a blade; auger pivot and winch mount strength; how many rocks are loose or buried; tent wind uplift; real push and motor heat at 2 km/h; safety around people and livestock; licence and base software (Acorn and ArduPilot are candidates).

## Next step
Build one corner on a bench and measure push and temperature at 2 km/h. Then trial tines, blade and winch on the south trail.
