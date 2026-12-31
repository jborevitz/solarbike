# Status

Updated 31 Dec 2026. Read this after `README.md`.

## Done
- **Rock digger versions 4, 6 and 7**: `rock-digger/` ([live](https://jborevitz.github.io/solarbike/rock-digger/)), `grip-digger/` ([live](https://jborevitz.github.io/solarbike/grip-digger/)), `wedge-module/` ([live](https://jborevitz.github.io/solarbike/wedge-module/)). Version 5 is `squeeze-digger/`. Each is one hand-written page. Version 4 also loads the terrain files in `phenomobile/`, so do not move those.
- **Growing the forest track** (`growing-track/`, [live](https://jborevitz.github.io/solarbike/growing-track/)): gully to 2 m bench by tine, flush and stone. About 1,170 m from the top pond to turn 10, by Eva's Pond.
- **Squeeze Digger** (`squeeze-digger/`, [live page](https://jborevitz.github.io/solarbike/squeeze-digger/)): design 5 of the rock digger. One cable squeezes it from 2 m to 1.5 m square; the same stroke digs and lifts. Single self-contained page.
- **Mountain Buggy** (`mountain-buggy/`, [live page](https://jborevitz.github.io/solarbike/mountain-buggy/)): two-child buggy on the Phenomobile's wheels, plus a viewer that drives the solar bike, Phenomobile or buggy round the Avonside paddock, the bike trail and the machine trails. Design note, tables and figures come with it; `scripts/export_buggy.py` rebuilds them.
- **Phenomobile Lite 3D page** (`phenomobile/`): rover model, sliders, parts and cut list, and modelled field runs at Avonside (contour planting, rock moving, bench cutting, switchback drilling, winching). [Live page](https://jborevitz.github.io/solarbike/phenomobile/).
- **Real parts** for the wheel corners, a slotted-strut frame with adjustable width and length, and a 24 V battery.
- **Data and figures** rebuilt from the page by `scripts/export_phenomobile.py`.
- Nothing is half done. Nothing physical has been built or ordered.

## Next
**Next chat: redesign the forest track** for fewest turns, gentle grade and 2 m width, cut slowly by the Phenomobile. Brief: [docs/track_redesign_brief.md](docs/track_redesign_brief.md).

1. Order the first corner: `data/phenomobile_first_corner.csv`. Check the notes in its last column first.
2. Fit the wheel in the fork, measure chain clearance, then make the bracket and second-stage shaft.
3. Bench test: push, motor heat at 2 km/h, steering force. Then try it in the paddock, not on concrete.
4. Buy the other three corners only if it passes.
5. Write and simulate the ArduPilot Lua script for four independently steered wheels.
6. Later: trial tines, blade and winch on the 220 m south trail.

## Decisions
- **Rock diggers** (Justin, 30 Dec): 2 m square that squeezes to 1.5 m; 1.5 m masts with a folding zigzag frame; plate hinges at a fixed height; one corner module for 3 to 6 wheels or 2 by 3. The centre hub carries solar, battery and communications with a sand auger that holds the plate tips, and no centre wheel.
- **Forest track grows with water** (Justin, 30 Dec): small tine and two lines of boulders first, widened over a few years.
- **Mountain Buggy** (Justin): side by side seats, sliding steering wheel, lever and handle with locking bolts for height, roll cage with a 200 W solar roof. Go-kart tub and 4.5 km/h gearing confirmed 29 Dec.
- **Four driven, steered wheels**, not AgriCruiser's two plus casters: better grip on slopes, no skidding in turns.
- **Slotted strut bars, 2.0 m**, so width and length bolt to suit. Weighs more than aluminium and needs bracing.
- **24 V 60 Ah battery**: suits the motors and the 34 V controllers. Same energy as before.
- **Wet/dry vac instead of a pump**: mud ruined a transfer pump.
- **Standard frame for open rows, narrow frame for forest trails.**
- **Farm work by day, one slope pass on the stored charge**, spread over a year.

## Open questions for Justin
- Growing track: where would water leave Jacobs Creek, and how often does it run hard enough to flush? Has the NSW water department been asked about approval?
- Rock diggers: is 24 cm under the closed bowl enough for the track, or should the hinges go higher? How big are the biggest boulders to move?
- New track: the buggy is about 1.95 m wide, so narrow the buggy or widen the 2 m track?
- Mountain Buggy: who will engineer the roll cage and harness, and do SafeWork and the insurer accept under-16s in it?
- Mountain Buggy: what is the 60° bank about 85 m before the pump on the machine trail?
- Mountain Buggy: does about 1.95 m overall width fit the gates and trails?
- Is about A$11,250 in parts acceptable, or should something come off to get back to A$10,000?
- What is being planted? Plugs over 40 mm need a wider drop tube.
- How many rocks per square metre on the south trail, and are they loose or half-buried?
- Do the north-east creek line and the ponds hold water, and may it be taken?
- Can the saved 1178.5 m contour be pegged again? It is about 3 m out of level on the drone survey.

## Known limits
- On the Phenomobile page the fork crown is drawn inside the wheel. The Mountain Buggy viewer has it above the tyre.
- All rover results are calculated. Bench-cutting pass counts could be out by a factor of two either way.
- Listing prices were read from web pages on 24 Dec 2026; live stock was not confirmed. The wheel listing is old.
- Rocks drawn on the forest trails are illustrative.

## Where things are
- Terrain, trees and house shape come from [pylidarterrain's Avonside viewer](https://jborevitz.github.io/pylidarterrain/avonside-3d/). `scripts/prep_avonside.md` says how `phenomobile/avonside.json` was made.
- Design note: `docs/phenomobile_lite_design_note.md`. AgriCruiser files: https://github.com/StructuresComp/agri-cruiser
- Private working copy of the page on claude.ai: "Phenomobile Lite" (opens only for Justin).
