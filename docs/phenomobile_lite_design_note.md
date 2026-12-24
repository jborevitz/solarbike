# Phenomobile Lite: design note (updated 24 Dec 2026)

Small solar four-wheel farm rover for phenotyping, soil sampling, planting and light drip-line work. Concept level; nothing built or tested. The [interactive 3D page](https://jborevitz.github.io/solarbike/phenomobile/) ([source](../phenomobile/index.html)) holds the model, sliders, cut list, full parts list and the Avonside field runs.

## Decisions taken as defaults (change freely)
- Lite frame: six 2.0 m bars of 41 x 41 x 2.5 mm slotted steel strut, cut from two 6 m lengths. Forks bolt along the slots, so track runs from about 0.9 to 1.7 m and wheelbase to about 1.8 m. Strut twists easily, so brace every corner diagonally.
- 1.8 m wheelbase, 1.5 m track, 30 degree solar tent, tools on the centreline under the tent.
- Solar is 2 x 500 W on both versions. On the Lite these are compact 1.76 x 1.13 m panels, about A$221 each. The narrow forest frame carries one 500 W panel laid flat.
- The target for the Lite base model is A$10,000 in parts; real listings put it at A$11,254. Tines, blade, tilting auger, winch and hole camera are add-ons (A$2,200 together).
- Each corner = 26 x 4 in fat-bike wheel, rigid fork, headset, steering motor, 24 V 350 W MY1016Z3 gearmotor (300 rpm version) stepped down about 9:1 by two chains to the disc-brake mount. All four wheels steer and drive.
- Battery is 24 V 60 Ah, not 48 V 30 Ah: same energy, and it suits 24 V motors and controllers that stop at 34 V.
- Batteries central, not in the wheels. Stock e-bike hub motors rejected for Lite: they overheat pulling at 2 km/h, and geared ones freewheel (no reverse, no motor braking).
- No robot arm: auger, camera hood and seed/water tube are 40 cm apart; the rover rolls forward to swap tools.
- Fv/Fm only at night (crop dark-adapted); daytime gives reflectance and steady fluorescence.

## Calculated numbers
| | Lite | Lite, narrow | Full |
|---|---|---|---|
| Wheelbase x track, m | 1.8 x 1.5 | 1.8 x 0.9 | 2.0 x 1.5 |
| Mass with 10 L of water, kg | 212 | 180 | 375 |
| Wheel torque, Nm | 92 | 92 | 130 |
| Torque per wheel if skid-steered, Nm | 138 | 195 | 271 |
| Pull left for tools, N | 792 | 707 | 1,045 |
| Rip depth sand / loam / clay, one tine, cm | 12.0 / 9.2 / 7.8 | 10.7 / 8.2 / 6.9 | 15.8 / 12.1 / 10.3 |
| 75 mm auger depth in moist loam, mm | 340 | 340 | 850 |
| Static tip angle | 41° | 29° | 42° |
| Solar at 5 sun hours, kWh/day | 3.4 | 1.95 | 3.4 |
| Sample sites a day, 100 m apart | 108 | 107 | 108 |
| Parts, A$ | 11,254 | 10,895 | 68,150 |
| Parts + 10%, A$ | 12,379 | 11,985 | 74,965 |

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
- **Bench cutting:** needs a starter bench about 0.7 m wide first, then about 53 passes with the narrow frame on the bike trail. The south trail needs no starter and about 32 passes, so test there first.
- **Switchbacks:** 11 on the bike trail. Drilling about 120 holes to loosen a 3 m turning pad takes about 1.5 hours and 0.7 kWh each.
- **A year's plan:** farm work by day, then one cutting pass on the stored charge. A pass and the trip use about 0.86 kWh of the 1.44 kWh battery.

Assumed: 45 kPa to cut soil and half the pull wasted (pass counts good to a factor of two either way), 85 s per plant, 8 m terrain grid in the forest, no roots, logs or banks mapped. Rocks drawn on the trails are illustrative. The creek line may be dry; check pumping rules.

Terrain and trees: drone survey near the house; 2018 LiDAR, © State of New South Wales (Spatial Services); wider terrain Copernicus DEM GLO-30.

## First corner, controllers and software
Order list with sizes, links and what to check: [phenomobile_first_corner.csv](../data/phenomobile_first_corner.csv). About A$1,080 in listed parts and A$400 in estimates; postage, test battery and radio handset extra.
- **Motor version:** the MY1016Z3 is sold at 300 and 480 rpm. The 480 rpm one has about a third less torque.
- **Two chain stages:** 9:17 then 9:44 gives about 92 Nm at the wheel and 1.25 m/s. One stage gives about 50 Nm, enough to climb only about 8° with a full tank.
- **Chain clearance:** only about 2 mm between chain and tyre by calculation. Put the second-stage shaft low on the fork, beside the spokes, and measure with the wheel in the fork first.
- **Steering:** a self-locking worm motor (about 20 Nm) through 3:1 sprockets gives about 50 Nm, against an estimated 20 to 32 Nm to scrub a loaded tyre round.
- **Controllers:** one RoboClaw 2x30A per corner, one channel to drive and one to steer with an angle sensor. AgriCruiser needed firmware 4.28 for the serial link to work.
- **Software:** Basicmicro Motion Studio for the first corner. Then a Pixhawk 6C with ArduPilot Rover, Mission Planner and RTK satellite guidance. ArduPilot does not work out a separate angle for each independently steered wheel, so that needs a Lua script.

## Compared with AgriCruiser
[AgriCruiser](https://arxiv.org/abs/2509.25056v2) ([files](https://github.com/StructuresComp/agri-cruiser)) is built and field-tested for spraying flat rows. It has two driven wheels in front and two 12-inch swivelling casters behind; the main photo is taken from the back. An earlier four-wheel-drive version, which had to skid to turn, bogged in soil. We keep four driven wheels for slopes and avoid skidding by steering all four. Taken from it: adjustable width, braces at every corner, and testing in soft soil early.

## Open
Fork and headset side load, more so with a full tank and a blade; auger pivot and winch mount strength; how many rocks are loose or buried; tent wind uplift; real push and motor heat at 2 km/h; safety around people and livestock; licence and base software (Acorn and ArduPilot are candidates).

## Next step
Build one corner on a bench and measure push and temperature at 2 km/h. Then trial tines, blade and winch on the south trail.
