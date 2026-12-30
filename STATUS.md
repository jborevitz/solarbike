# Status

Updated 30 Dec 2026. Read this after `README.md`.

## Done
- **Mountain Buggy** (`mountain-buggy/`, [live page](https://jborevitz.github.io/solarbike/mountain-buggy/)): two-child buggy on the Phenomobile's wheels, plus a viewer that drives the solar bike, Phenomobile or buggy round the Avonside paddock, the bike trail and the machine trails. Design note, tables and figures come with it; `scripts/export_buggy.py` rebuilds them.
- **Phenomobile Lite 3D page** (`phenomobile/`): rover model, sliders, parts and cut list, and modelled field runs at Avonside (contour planting, rock moving, bench cutting, switchback drilling, winching). [Live page](https://jborevitz.github.io/solarbike/phenomobile/).
- **Real parts** for the wheel corners, a slotted-strut frame with adjustable width and length, and a 24 V battery.
- **Data and figures** rebuilt from the page by `scripts/export_phenomobile.py`.
- Nothing is half done. Nothing physical has been built or ordered.

## Next
**Forest track** (branch `new-forest-track`, not yet on main so not live). See [docs/new_forest_track.md](docs/new_forest_track.md).
- Done 30 Dec: the whole 13-turn track is a route in the Mountain Buggy viewer, on 1 m ground, with turning on the spot. The time-lapse of T4 now shows rock slabs lifted and laid as a dry-stone edge.
- Next: walk the turns and note slab, rubble or soil and which way slabs lean. Fly F and T10 to T13 first, low enough to see 10 cm slabs, then the rest of `data/track_sites_to_survey.csv`. Time two people laying 2 m of edge. Then rework the volumes for the other corners.
- Drains at each turn are not designed.

1. Order the first corner: `data/phenomobile_first_corner.csv`. Check the notes in its last column first.
2. Fit the wheel in the fork, measure chain clearance, then make the bracket and second-stage shaft.
3. Bench test: push, motor heat at 2 km/h, steering force. Then try it in the paddock, not on concrete.
4. Buy the other three corners only if it passes.
5. Write and simulate the ArduPilot Lua script for four independently steered wheels.
6. Later: trial tines, blade and winch on the 220 m south trail.

## Decisions
- **The turns are rock** (Justin, 30 Dec): most turns and the steep south-facing cuts are building slabs of about 10 to 20 cm, not soft soil. So lift and stack, not plow. Rover pass counts apply only to soil banks.
- **Forest track line** (Justin, 29 Dec): 13 turns. Turn in place if the machines can: checked, the Phenomobile can and the buggy needs its posts 7 cm further in.
- **Assumed until Justin says otherwise:** crossing F starts as a low sill, raised to a drive-over weir after a wet season; buggy and track widths unchanged.
- **Forest track** (Justin, 29 Dec): creek crossings come in stages, with trails reaching the candidate sites first. The creek bottom is bedrock; the ridge just south is the best ground.
- **Mountain Buggy** (Justin): side by side seats, sliding steering wheel, lever and handle with locking bolts for height, roll cage with a 200 W solar roof. Go-kart tub and 4.5 km/h gearing confirmed 29 Dec.
- **Four driven, steered wheels**, not AgriCruiser's two plus casters: better grip on slopes, no skidding in turns.
- **Slotted strut bars, 2.0 m**, so width and length bolt to suit. Weighs more than aluminium and needs bracing.
- **24 V 60 Ah battery**: suits the motors and the 34 V controllers. Same energy as before.
- **Wet/dry vac instead of a pump**: mud ruined a transfer pump.
- **Standard frame for open rows, narrow frame for forest trails.**
- **Farm work by day, one slope pass on the stored charge**, spread over a year.

## Open questions for Justin
- New track: low sill first at F, or go straight to a weir or bridge?
- New track: move the buggy's posts 7 cm in so it can turn on the spot?
- New track: is a part-built stone edge the right idea, and who knows dry-stone work?
- New track: what share of each bank is usable slab? 60% is a guess.
- New track: where should spare stone go? The first sill at F is one use.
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
- Rocks drawn on the forest trails are illustrative. On the new track they are drawn round the steeper turns and on steep ground facing south-east to south-west, not from a survey.

## Where things are
- Terrain, trees and house shape come from [pylidarterrain's Avonside viewer](https://jborevitz.github.io/pylidarterrain/avonside-3d/). `scripts/prep_avonside.md` says how `phenomobile/avonside.json` was made.
- Design note: `docs/phenomobile_lite_design_note.md`. AgriCruiser files: https://github.com/StructuresComp/agri-cruiser
- Private working copy of the page on claude.ai: "Phenomobile Lite" (opens only for Justin).
- Private working copy of the forest-track time-lapse: https://claude.ai/artifact/PbMXpy7DerU7cDk4rGNG6q (opens only for Justin).
- Podcast episodes on this work: [Ground Truth](https://github.com/jborevitz/regenpodcast) 19 (buggy) and 20 (track), 30 Dec 2026.
- Private working copy of the buggy viewer with the forest track: https://claude.ai/artifact/7VxRhoGzKeryij5hLKatBr (opens only for Justin).
