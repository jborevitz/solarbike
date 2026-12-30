# New forest track: routes, crossings and corners

29 December 2026. Calculated on the 1 m ground model in [pylidarterrain](https://github.com/jborevitz/pylidarterrain/tree/main/data/dem). **For choosing where to look, not for pegging or building.** Nothing here has been walked.

**Rock changes everything below.** Justin (30 December): most of the turns and the steep south-facing cuts are not soft soil but slabs of rock, about 10 to 20 cm, good for building. Earlier (29 December): bedrock at the bottom of the creek, and the ridge just south is the best ground but hard even to walk. The ground model cannot see rock, so read every volume as the size of the cut, not what is in it. The rover pass counts and hours below hold only where the bank is loose soil.

## Building with the slabs

![Stone edge at T4](../figures/fig_new_track_stone_edge.png)

The [time-lapse](../forest-track/) now shows T4 built this way. People and a small digger lift the slabs from the top of the face down and lay a dry-stone edge. Away from the turning pad, that edge carries the outer 0.6 m of the track, so the hill is cut less.

| T4, 22 m each side | All dug | Part cut, part built |
|---|---|---|
| Taken out of the hill | 76 m3 | about 53 m3 |
| Slabs laid in the edge | 0 | about 1,950, or 18 t |

If 60% of the bank is usable slab, about 25 m3 of solid rock is left over: 2.7 times what the 0.6 m sill at F needs. Moving that sill's rock takes about 280 buggy loads of nine slabs. **The 60% is a guess**; the page lets you change it.

- **Assumed:** slabs of 20 x 15 x 12 cm and 2.6 t/m3, about 9 kg each; a wall a quarter gaps; cut face still 1.5 up to 1 across. Slab faces may stand steeper, or slide if they tilt out toward the track.
- **Not a wall design.** An edge that carries machines on this slope needs someone who knows dry-stone work.
- **Steep and southerly on the map:** T3 and T7 face just east of south on hillsides of about 52%; T5 and T9 face south-east at 47 to 49%.
- Not worked out for the other corners or the whole track.
- **At each site, look for:** the share of slab, rubble and soil; which way the slabs lean; and how long two people take to lay 2 m of edge.

## Route

![Route map](../figures/fig_new_track_map.png)

| | 13 turns | 9 turns |
|---|---|---|
| Length | 1,585 m | 1,345 m |
| Average grade | 10.0% | 11.5% |
| Steepest | 14% (8 degrees) | 14% (8 degrees) |
| Steeper than 12% | 278 m | 729 m |
| Steepest hillside at a turn | 53% | 70% |
| Soil to cut, 2 m wide | about 2,460 m3 | about 2,300 m3 |
| Fill to hold and pack | about 630 m3 | about 570 m3 |
| Mapped trees in the cut | 66 | 68 |

**Suggested: 13 turns.** It is gentler and avoids the 70% turn site. Both lines keep 4.9 m or more from creek cells between the ponds and 5 m or more from the boundary. Volumes were checked a second way, by cross sections, on the two lines before their last small adjustment, and agreed to 1%.

- **No line has every turn on hillside of 45% or less** while keeping out of the creek. That failed in all 45 searches.
- The earlier brief guessed 1,450 m3 for 2 m. It left out the sloping cut bank and the turns.
- Some turns tighten to about a 2.2 m radius, which is the rover's limit.

## Turning on the spot

Justin chose the 13-turn line (29 December) and asked whether the machines can turn in place, since front and rear wheels both steer. **Yes for the Phenomobile. Nearly for the buggy.** [Watch a corner being cut](../forest-track/).

| | Wheels swing | Clear? |
|---|---|---|
| Phenomobile, standard | 50° | Yes, the frame is above the tyres |
| Phenomobile, narrow | 63° | Yes |
| Mountain Buggy | 50° | Tyres touch the posts at 47°. Posts 7 cm in and a bumper 10 cm shorter each side leave about 4 cm |

The steering motor has to swing a parked wheel: about 50 Nm available, 20 to 32 Nm estimated. Test on the first corner.

| 13-turn line | Tight loops | On the spot at T1 to T11, loops at T12 and T13 |
|---|---|---|
| Length | 1,585 m | 1,519 m |
| Soil to cut | about 2,440 m3 | about 2,250 m3 |
| Fill to hold and pack | about 610 m3 | about 100 m3 |
| Average grade, steepest | 10.0%, 14% | 10.4%, 14% |
| Steeper than 12% | about 300 m | about 545 m |
| Mapped trees in the cut | 67 | 70 |

- **The gain is mostly fill.** Cutting falls only about 8%.
- **Each point needs** a level pad 3.2 m across and nearly level track for 5 m each side. Without that, the lower leg cuts away the outer edge of the upper one.
- T12 and T13 keep loops: at T12 a point turn needs about 105 m3 against 33 for the loop.
- **Spoil:** at T4 the soil pushed over the edge would lie up to about 0.7 m deep if spread 6.5 m down the slope. It needs holding or carrying away, above all near the creek.
- One corner (T4, 22 m each side): about 76 m3, 28 of it by digger, then about 180 rover passes, 6 hours of driving and 2.4 battery charges. Could be out by a factor of two either way.
- Creek distance was rechecked only against the mapped Jacob's Creek line (5.7 m at the closest), not the smaller gullies.

Files: `scripts/track/turn_in_place.py`, [corners](../data/track_turn_in_place.csv), [centreline](../data/track_turn_in_place_centreline.csv), [clearances](../data/track_turn_clearance.csv). `scripts/track/viewer_track.py` writes the whole line, on 1 m ground, for the [Mountain Buggy viewer](../mountain-buggy/#forest-track). In it all three machines get down; the steepest grade is about 8 degrees and the buggy leans 3 degrees at most on the finished track. On the hill as it is today it would lean past 15 degrees almost everywhere. The map and route table above still show the loop version; the points moved only a few metres, so the survey boxes still fit.

## Creek crossings A, F and I

The current rule (cross only at the ponds and the weir) can stay. In 17 matched searches:

| Allow | Turns | Soil |
|---|---|---|
| A | no change, because P1141's own opening already covers it | no change |
| F | usually 1 fewer, range 2 fewer to 1 more | -7% to +3% |
| I | not on this route. On the link from Eva's pond to P962 it changed nothing | no change |
| Any point on the creek | usually 2 fewer, but 4 to 16 crossings | -17% to +16% |

So crossings are worth building to reach the north side, not to shorten this track.

**Best first site: F, which is also weir site 3.** The banks are only about 1.1 m above the bed 4 to 8 m out, then nearly flat, so a 1 m weir top meets both banks. At weir sites 7 and 9 the banks climb about 3 to 4.5 m within 8 m, so both need long cut ramps, perhaps in rock.

![Crossing options at F](../figures/fig_new_track_crossing_options.png)

| Option at F | Rock | For | Against |
|---|---|---|---|
| 1. Low sill, 0.6 m | about 12 m3 | Least rock, easy to raise later | Driven through the water; no crossing in flow |
| 2. Drive-over weir, 1.0 m | about 41 m3 | Nearly level, holds back sediment | Must be tight, heavy rock with a low notch, not brush; flood damage lands on the road |
| 3. Beam bridge, leaky weir upstream | about 10 m beams, plus weir rock | Wheels stay off the weir and out of the water | Needs an engineer; debris can catch on it |

**In stages:** bring a foot track from near T12 (about 30 m) to F, survey, build option 1, watch it through a wet season, then raise it to option 2. A loose brush or log weir should not be driven on. On bedrock, seat rock on the bed rather than digging in. Permits for work in a creek have not been looked up.

## Corners

![Corner options](../figures/fig_new_track_corner_options.png)

Digging for one corner and 25 m of track each side:

| Hillside | Wide loop, 4.5 m | Tight loop, 3 m | Reversing corner |
|---|---|---|---|
| 40% | 144 m3 | 85 m3 | 62 m3 |
| 50% | 310 m3 | 160 m3 | 86 m3 |

**Replaced by turning on the spot, above.** Earlier suggestion: reversing corners. Drive in forwards, back out down the next leg, as on a mountain railway zigzag. The Phenomobile drives and steers all four wheels, so it does not mind. For the buggy it means every second leg is driven backwards, or it is turned by hand on a flat spot, so keep a loop at the gentlest sites (T12 at 19%, T6 at 33%, T13 at 35%).

The route table above assumes tight loops. Reversing corners would lower its soil total; that has not been calculated.

## How the machines cut a corner

**For soil banks only.** Where the bank is slabs, see Building with the slabs, above.

![Digging steps](../figures/fig_new_track_corner_digging.png)

1. **People or a small digger** clear, then cut a 1.1 m shelf: about 26 of the 86 m3. The rover cannot start on the bare slope, because it leans too far.
2. **Rover, tines:** shuttles to and fro along the shelf, loosening the foot of the bank. It never turns on the slope.
3. **Rover, angled plow:** pushes the loose soil to the downhill edge. About 60 m3, or 160 passes: about 8 hours of moving and 3 battery charges for one corner. Could be out by a factor of two either way.
4. **Buggy:** empty and driven by remote, packs the shelf in thin layers and carries rock, up to about 90 kg (the weight of the two children it is sized for).

Bedrock stops the rover and the buggy. A corner on rock needs a rock breaker, a different spot, or a built-up edge. Nobody stands on the slope below.

## Survey next

[track_sites_to_survey.csv](../data/track_sites_to_survey.csv) lists the 13 turns and four creek sites. The December flights cover the upper turns; nothing was flown below about E 654500, which leaves out T10 to T13, F and the lower weirs.

- **Fly low and slow** over each 30 to 40 m box, straight down and angled in from all sides.
- **Walk each site** with a phone: photos up and down slope, and a steel rod pushed in every 2 m to find rock. Mark loose, solid or bare.
- Do T12, F and T10 first: they decide the first creek stage.

## How it was done

- `scripts/design_track.py`: search, height profile and soil. Creeks draining more than 0.8 ha are walls. `scripts/track/site_options.py`: crossing sections and corners. `data/track_route_search.txt`: all 162 searches.
- The older 3 m router was made to work at 1 m (branch `trails-1m` in pylidarterrain). At 3 m it still gives the bike trail 11 turns and about 80 m3; at 1 m it gives the same.
- Earlier trails measured on 1 m ground: the bike trail runs over 20% for about 110 m, and the machine network over 15% for about 475 m, so both need regrading there.
- Assumed: full 2 m on cut ground, cut face 1.5 up to 1 across, no water crossing pipes or drains counted.
