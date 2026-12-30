# Next session: redesign the forest track, and cut it with the Phenomobile

Written 29 Dec 2026 as a starting brief. Numbers marked * are quick hand calculations, not modelled results.

## Paused 29 Dec 2026: Jacob's Creek, and finer ground first
**Restarted the same day on 1 m ground. Results: [new_forest_track.md](new_forest_track.md). This section is kept as history; its last bold line turned out too pessimistic for a 2 m track.**

Justin stopped the route work: crossing Jacob's Creek can be very hard, and the terrain is too coarse to judge it.

**The creek changes the brief.** It runs from the top pond (P1141) down the middle of the block to Eva's pond (P981). A first search on the 8 m viewer terrain ignored it. The few-turn lines it found (5 to 9 turns, 1.25 to 1.9 km) all crossed the creek 5 to 9 times, so they are rejected. The [earlier trail study](https://github.com/jborevitz/pylidarterrain/blob/main/docs/trails.md) kept to the spur south of the creek, 60 to 100 m wide, and crossed only at ponds and the weir. Its bike trail needs 11 turns at up to 20% grade, and its 1.2 m machine route 35 landings at up to 15%. It also found no route for a 2.5 m vehicle bench at up to 25%, with turns on hillside of 40% or less. **So few turns, gentle grade, 2 m width and no creek crossings probably cannot all be met.**

**What ground data exists**

![Survey coverage](../figures/fig_track_survey_coverage.png)

| Source | Covers | Detail |
|---|---|---|
| Viewer terrain, 8 m | All | Up to 7 m from the LiDAR ground in places. Too coarse |
| 2018 LiDAR points ([pylidarterrain](https://github.com/jborevitz/pylidarterrain/tree/main/data/point_clouds)) | All | 0.32 ground points per m2 here. Along the creek the nearest one is typically 0.8 m away, at worst 2.9 m |
| Drone, 27 Dec 2026 ([ForestPoints2Trees](https://github.com/jborevitz/ForestPoints2Trees/tree/main/sites/ribbon-oaks)), on GitHub | 100 m square round the top pond | About 0.1 m or better between points |
| Same flights, not finished | About the top 284 m of the 458 m of creek between the ponds, to E 645 in viewer metres | 99 of 248 photos processed, on Justin's Mac |
| Lower creek, P1010, weir, Eva's pond | No drone photos | Needs a new flight |

**Does the drone see the ground under trees?** Partly. In the published square, the lowest drone points sit within 0.3 m of the LiDAR ground at 74% of open spots and 55% of spots under trees; one in ten under trees is 4 m or more too high. Filter to ground before use, and do not trust gaps. Seven sections across the upper creek mostly show steeper banks in the drone cloud than in the LiDAR, but grass and shrubs may add to that.

**To restart**
1. Finish the drone cloud (hand-off in ForestPoints2Trees), keep the ground points, and grid them at 0.5 m.
2. Fly the lower forest: E 640 to 820, N -300 to -110 in viewer metres (add 653854.4 and 5966604.3 for MGA zone 55). Angled and straight down, lower and slower than 27 Dec.
3. Block the creek in `scripts/design_track.py`, allowing crossings only where Justin says one could be built.
4. Rerun, and compare what each crossing saves in turns.

## What Justin asked for
- A new track from the top pond (P1141) to Eva's pond (P981) with as few turns as possible and a gentle grade.
- 2 m wide.
- The Phenomobile cuts it slowly by itself, with brushcutters and a small plow, on autonomous paths.

## Where we start
| | Bike trail now | Machine trail now | Target to test |
|---|---|---|---|
| Length, m | 1,250 | 1,850 | about 1,600 to 2,000* |
| Drop, m | 157 | 158 | 157 |
| Average grade | 12.5% | 8.5% | 8 to 10% (5 to 6°) |
| Steepest | 19° | 18° | 8° or less |
| Tight turns | 11 | 37 | about 5 to 8* |

- Length follows from grade*: 1,960 m at 8%, 1,570 m at 10%, 1,310 m at 12%.
- **Width of the property sets the turns.** Contours inside the boundary are only about 160 m long at 1141 m, 273 m at 1100 m and 241 m at 1060 m, then about 980 m at 1002 m. So nearly all the turns fall in the top 140 m of drop; the lower section can be one long traverse.
- The hillside leans about 24° typically, up to 32°.

## Settle first: is 2 m wide enough?
The Mountain Buggy is about 1.95 m wide, so a 2 m track leaves about 2 cm each side. Choose one:
1. **Narrow the buggy** to a 1.2 m wheel track, about 1.65 m overall. Recheck its tip angle and seat width.
2. **Widen the track** to 2.4 to 2.5 m. That is about 45% more soil* than 2 m.
3. **2 m for the Phenomobile only.** The standard one is about 1.85 m wide, the narrow one about 1.25 m.

"2 m" should mean firm, cut ground. Loose fill on the downhill edge does not carry a wheel until it is packed.

## Step 1: find the route
- Search the terrain for the line with the fewest turns, holding grade at 8 to 10%, never above 14% (8°).
- Inside the boundary, 2 m or more from mapped trunks, turning radius at least 4 m on a level pad, turns placed on the gentlest ground.
- Compare three routes: 8%, 10% and 12%. Report length, turns, soil moved, trees affected.
- Add grade reversals or rolling dips for drainage, and tilt the surface slightly downhill. Do not tilt it so far that it uses up the buggy's 15° limit.
- Avoid the 60° bank near the pump and any creek line.
- **The 8 m grid is too coarse to peg from.** A drone or LiDAR survey at 0.5 to 1 m under the trees is the first field job.

## Step 2: how much soil, how long
- A full 2 m bench on a 24.6° hill is about 0.92 m³ of soil per metre*, so roughly 1,450 m³ for 1,570 m. A 1.65 m bench is 0.62 m³ per metre; 2.4 m is 1.32.
- The existing model cuts about 0.012 m² per pass (narrow rover, 45 kPa soil). That means about 75 passes* for 2 m, at one or two passes a sunny day: roughly 40 to 80 clear days. It could be out by a factor of two either way.
- **The rover cannot start on the bare hill.** It leans past the rover's own side limit, so someone must open a starter bench about 0.7 m wide by hand or with a small excavator. Get a quote for the excavator doing the whole job, as a fair comparison.

## Step 3: tools for the Phenomobile
- **Brushcutter:** two cordless string or flail heads on a front bar, with a guard and a side skirt. Prefer string or enclosed flail to steel blades, which throw stones and spark. Tool batteries can swap with the solar bike camp platform.
- **Small plow:** a front angled blade or one-way plow about 1 m wide, able to swing left or right and trip back on rock. In front, it lets the rover work from ground it has already cut. The current design drags its blade behind.
- **Tines first, blade second:** 2 to 4 cm in rocky ground, up to about 9 cm in loam.
- **Winch uphill:** steadies the rover on the edge and adds pull. The earlier estimate is that anchoring it could halve the passes.
- **Roller or weighted wheels** to pack the fill in thin layers.
- To work out: weight, power and side force of each tool against the 24 V 60 Ah battery, about 650 to 790 N of spare pull, and the tip angle.

## Step 4: autonomous paths
Work in short sections, say 20 m, from the top down:
1. **Scout:** drive the cut end, scan ahead, stop for a person to approve the next section.
2. **Clear:** brushcut the full corridor.
3. **Loosen, plow, repeat:** many shallow passes, shifted sideways each time, always with the uphill wheels on firm ground.
4. **Pack and check:** measure width and sideways lean. Do not move on until it is level within a few degrees.

- Satellite positioning is weak under trees. Test a repeat-the-taught-path method with camera or lidar and a tilt sensor.
- Hard stops: lean over limit, wheel slip, stalled motor, lost position, lost radio, anything warm or moving nearby.
- Keep people off the slope below: a 4 kg rock rolls a long way.

## Check before cutting anything
- Rules on clearing native vegetation, earthworks and heritage in NSW, and the local council. Not looked up yet.
- Fire danger: no brushcutting or steel on rock on high-danger days.
- Wet soil: stop when it smears.

## What to build next
A route option in the [Mountain Buggy viewer](../mountain-buggy/) called "New track", drawn beside the old trails, plus a time-lapse of the Phenomobile clearing, plowing and packing one 20 m section.

Reuse: `forest()`, `dubins()` and `carve()` in `mountain-buggy/app.js`; `planTrail()` in `phenomobile/avonside.js` for pull and passes; terrain in `phenomobile/avonside.json`.
