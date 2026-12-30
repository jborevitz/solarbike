# Next session: redesign the forest track, and cut it with the Phenomobile

Written 29 Dec 2026 as a starting brief. Numbers marked * are quick hand calculations, not modelled results.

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
