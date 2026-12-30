# Mountain Buggy: design note (29 Dec 2026)

A four-wheel electric buggy for two children sitting side by side, built on the [Phenomobile Lite](phenomobile_lite_design_note.md) corners and battery. Concept level; nothing built or tested. The [3D page](https://jborevitz.github.io/solarbike/mountain-buggy/) ([source](../mountain-buggy/)) lets you drive it, the solar bike or the Phenomobile round Avonside.

## Chosen by Justin
- Same four wheels and battery as the Phenomobile, without its attachments.
- Bench for two, side by side, aged 12 and 14.
- Steering wheel that shifts left, middle or right.
- Seat below mid-wheel for stability, raised for clearance, by a lever and handle with bolts to lock it.
- Roll cage with a small solar roof (sketch F).
- Go-kart tub with legs out front, and Phenomobile gearing at 4.5 km/h. The viewer also offers 6.5 and 8.5 km/h.

## How it goes together
- **Frame:** 13.3 m of 41 x 41 x 2.5 mm slotted strut, from three 6 m lengths. Rails sit 0.46 m each side of centre so the tyres clear them at 28 degrees of steer.
- **Height:** four 0.9 m strut posts slide through the head-tube brackets. The wheels and forks never change.
- **Lever:** a 0.5 m ratchet handle beside the right seat turns a cross-shaft. Nine-tooth sprockets and four bicycle chains lift all four posts together. About 80 N at the handle, 3 strokes a notch, with the children out (60% efficiency assumed).
- **Locks:** four M12 bolts through the posts, eight positions 50 mm apart. Bolts carry the load, not the chains. A switch at each bolt cuts the drive until all are home.
- **Steering:** the wheel slides on a rail and pins in three places. It is electric, using the Phenomobile's four worm steering motors and two angle sensors that must agree. All four wheels steer; turning radius about 1.7 m at the centre.
- **Drive:** left and right corners swap sides so motors and chains face outwards. Overall width is then about 1.95 m. Thumb throttle on the wheel; letting go stops it.
- **Brakes:** a bar across the whole footwell works four disc brakes on two circuits. The rotor shares the six-bolt mount with the drive sprocket, which needs proving.
- **Roof:** one of the Small trailer's 200 W, 1.48 x 0.67 m panels. It is a 12 V class panel, so the solar charger must boost to 24 V.

## Calculated numbers, both children aboard, 4.5 km/h gearing
| Floor clearance, cm | 12 | 17 | 27 | 37 | 47 |
|---|---|---|---|---|---|
| Seat height, cm | 28 | 33 | 43 | 53 | 63 |
| Centre of mass, m | 0.51 | 0.55 | 0.63 | 0.71 | 0.79 |
| Static tip angle | 56° | 54° | 50° | 46° | 43° |

- Mass 187 kg empty, 279 kg with a 42 kg and a 50 kg child. Check the structure for two 75 kg riders.
- Climbs 15° at 4.5 km/h, 9° at 6.5 km/h, 5° at 8.5 km/h.
- About 144 Wh/km and 8 km on 80% of the battery. The roof adds about 0.78 kWh on a five-sun-hour day, or 5 km.
- Parts A$10,922, or A$12,014 with 10% spare. More than half the lines are estimates.
- Tables: [settings](../data/buggy_settings.csv), [parts](../data/buggy_parts.csv), [mass](../data/buggy_mass.csv), [cut list](../data/buggy_cut_list.csv). Rebuild with `python3 scripts/export_buggy.py`.

Assumed: rolling drag 10% of weight, grip 0.5, drivetrain efficiency 55%, solar yield 0.78. Item masses are estimates apart from the wheel corners, strut and panel. Tip angles are standing still on firm ground; bumps and turns tip it sooner.

## On Avonside
- **House paddock loop, about 490 m:** steepest climb 10°, most sideways lean 12°. Inside the limits.
- **Forest trails, top pond down.** All need a level bench cut first; the viewer draws one, and a button shows the hill as it is.

| | Bike trail to Eva's pond | Machine trail to Eva's pond | Machine trail toward the pump |
|---|---|---|---|
| Length, m | 1,250 | 1,850 | 1,930 |
| Drop, m | 157 | 158 | 164 |
| Typical side lean today | 25° | 24° | 24° |
| Metres leaning past 15° today | 1,100 | 1,460 | 1,720 |
| Steepest grade down | 19° | 18° | 18° |
| Metres too steep to climb home, both kids aboard | 21 | 14 | 7 |

- Even with a 2.5 m bench, a few tight turns still lean past 15° in the model, so each needs its own level pad.
- The pump run stops about 85 m short: from there the mapped line crosses a bank of about 60° on the 8 m grid. Check it on foot.
- Lines are the mapped trails joined end to end, shifted slightly to clear mapped trunks by 1.5 m, with hairpins opened to a 2.1 m radius.
- The row of 22 cm stones in the paddock is illustrative.

## Safety
- SafeWork NSW says the person operating a farm vehicle should be [over 16](https://www.safework.nsw.gov.au/safety-alerts/safety-alerts/the-ongoing-risk-of-farm-vehicles-safety-alerts). WorkSafe Victoria says side-by-side drivers should [generally be 16 or over](https://www.worksafe.vic.gov.au/staying-safe-side-sides). Low speed and a low seat reduce the risk; they do not remove it. Ask SafeWork and the insurer first.
- The roll cage, seat mounts and harness need an engineer's design and sign-off.
- Test with sandbags by radio: brakes, lost signal, cut steering wire, dead battery. Then a tilt table, then an adult, then children on the flat.
- Every ride: helmets, harnesses, side nets, an adult walking alongside with a remote stop.

## Open
Post bending when a wheel hits a hole; bracket slop as it slides; rotor and sprocket on one mount; steering failure at speed; fork side load at 279 kg; whether 1.95 m fits the gates and trails.
