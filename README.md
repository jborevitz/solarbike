# Solar bike camp

Solar trailers that turn the electric two- and three-wheelers people already own into a powered field camp: shade, rain catch, clean cooking, tool charging and vehicle charging, for multi-day rural land work.

![Solar bike camp overview](figures/fig_intro_solar_bike_camp.png)

*Concept stage. All prices are provisional and road-use law and electrical codes have not yet been considered.*

## The idea

- **Two trailers.** The **Small** trailer goes behind an electric two-wheeler (about 0.8 kWp, about 125 kg empty). The **Large** trailer goes behind an electric three-wheeler (about 2.2 kWp, about 314 kg empty).
- **The trailer is the product.** It hitches to a vehicle the owner already has and charges it at camp. The project does not supply the vehicle.
- **Self-contained.** Each trailer carries its own power box: LiFePO4 battery, MPPT charge controller and pure-sine inverter.
- **On the road** the panels stack flat as the deck. **At camp** telescopic legs and eave beams lift them into a roof about 2 m high, with a gutter feeding a water bag and filter.
- **Tools** run on one swappable cordless battery platform: chainsaw, pump, winch and similar, plus an induction hob.

![Small and Large trailers on the road and at camp](figures/fig_large_vs_small.png)

## Design diagrams

### Current four-panel Small trailer

Road modes: flat stack, A-frame tool bay, inverted T.
![Road modes](figures/fig_road_modes.png)

Camp mode: the panels become a 2.7 x 1.5 m roof.
![Camp mode](figures/fig_canopy_camp.png)

Adjustable L-angle panel frame and which modules fit it.
![Frame kit](figures/fig_frame_kit.png)

Electrical single-line diagram of the power box.
![Single line](figures/fig_single_line.png)

Trailer mass against tow-vehicle yardsticks.
![Tow mass](figures/fig_tow_mass.png)

Pull needed for land tasks against what each vehicle or winch can supply.
![Pull capability](figures/fig_pull_capability.png)

### Earlier two-panel concept (India)

![Two-panel trailer modes](figures/fig_trailer.png)
![Two-panel canopy](figures/fig_canopy.png)
![Monthly yield](figures/fig_yield.png)

## New: Phenomobile Lite, a solar farm rover

A four-wheel, self-driving "tractor lite" built from fat-bike wheels, forks, slotted steel strut and two 500 W solar panels. The wheels bolt anywhere along the slotted bars, so width and length can change. It drills and images soil, plants and waters, scans crops at night and lays drip tape. Bolt-on tools let it move rocks, cut a trail and winch itself uphill.

![Phenomobile Lite](figures/fig_phenomobile_lite.png)

**[Open the interactive 3D model](https://jborevitz.github.io/solarbike/phenomobile/)** | [design note](docs/phenomobile_lite_design_note.md) | [parts and prices](data/phenomobile_parts.csv) | [calculated budget](data/phenomobile_budget.csv) | [Avonside test results](data/phenomobile_avonside_tests.csv) | [first corner to order](data/phenomobile_first_corner.csv)

| | Lite, base model | Lite, narrow forest frame | Full |
|---|---|---|---|
| Parts, no spares | A$11,254 | A$10,895 | A$68,150 |
| Parts plus 10% spare | A$12,379 | A$11,985 | A$74,965 |
| Weight, 10 L water | 212 kg | 180 kg | 375 kg |
| Solar | 2 x 500 W | 1 x 500 W, laid flat | 2 x 500 W |
| Static tip angle | 41° | 29° | 42° |

*Concept only: nothing has been built or tested, and many prices are estimates. Labour and freight are not included. The Lite went over its A$10,000 target once wheel, fork, motor and controller prices came from real listings (24 Dec 2026).*

| Drilling and imaging the hole | Night fluorescence scan |
|---|---|
| ![Drill and image](figures/fig_phenomobile_drill.png) | ![Night scan](figures/fig_phenomobile_night.png) |

### Worked example: contour rows and forest trails at Avonside

The 3D page now runs the rover on real terrain at 845 Avonside, NSW, from the same survey as the [Avonside 3D viewer](https://jborevitz.github.io/pylidarterrain/avonside-3d/). Move the sliders to change the rows, tank, tools and trail.

| Planting contour rows | Close up |
|---|---|
| ![Contour rows](figures/fig_phenomobile_avonside_rows.png) | ![Planting](figures/fig_phenomobile_avonside_planting.png) |

Five level rows, 787 m, take 394 plants, about two days and one refill of a 30 L tank. With a 10 L tank it takes five refills.

| Moving 10 to 15 cm rocks | Cutting a bench trail |
|---|---|
| ![Moving rocks](figures/fig_phenomobile_avonside_rocks.png) | ![Cutting a bench](figures/fig_phenomobile_avonside_bench.png) |
| **Winching up the hill** | **Bike trail, uncut: red is too steep sideways** |
| ![Winch](figures/fig_phenomobile_avonside_winch.png) | ![Trail check](figures/fig_phenomobile_avonside_trail_map.png) |

| Trail test, narrow rover | Modelled result |
|---|---|
| South trail, 223 m, uncut | Passes. About 32 passes to cut a full bench |
| Bike trail, 1,235 m, uncut | Stops at 72 m: the hill leans too far sideways |
| Bike trail with a starter bench cut by hand or digger | Passes. About 53 more passes, 0.77 kWh each |
| Straight up the hill on its wheels | Stops: steeper than the 22° limit |
| Straight up the hill on the winch | Passes, with five rope moves |

Pass counts could be out by a factor of two either way: they rest on an assumed soil strength of 45 kPa.

## New: Mountain Buggy, two kids side by side

The third vehicle in the family. It keeps the Phenomobile's four wheels, forks, motors and battery, drops the farm tools, and hangs a low two-seat tub between the wheels under a roll cage and a 200 W solar roof.

![Mountain Buggy](figures/fig_mountain_buggy.png)

**[Drive all three in the 3D viewer](https://jborevitz.github.io/solarbike/mountain-buggy/)** | [design note](docs/mountain_buggy_design_note.md) | [parts and prices](data/buggy_parts.csv) | [weights](data/buggy_mass.csv) | [every height and gear](data/buggy_settings.csv) | [cut list](data/buggy_cut_list.csv)

- **Lever and handle:** raises or lowers the frame through eight settings, 50 mm apart. Four bolts lock it.
- **Low or high:** the seat goes from 28 cm, below the 37 cm axles, up to 63 cm. The floor clears 12 to 47 cm.
- **Steering wheel:** slides to the left, middle or right.
- **Estimates:** 187 kg empty, 279 kg with a 12- and a 14-year-old, 4.5 km/h, climbs 15°, about 8 km a charge, A$10,922 in parts.

| The lever, kids out | Over 22 cm stones, frame up |
|---|---|
| ![Lever](figures/fig_mountain_buggy_lever.png) | ![Stones](figures/fig_mountain_buggy_stones.png) |
| **From the seat** | **The Avonside loop, 490 m** |
| ![Seat view](figures/fig_mountain_buggy_seat.png) | ![Farm loop](figures/fig_mountain_buggy_farm.png) |

| Mountain bike trail, 1.25 km down to Eva's pond | Machine trail, 1.85 km down past the weir |
|---|---|
| ![Bike trail](figures/fig_mountain_buggy_bike_trail.png) | ![Machine trail](figures/fig_mountain_buggy_machine_trail.png) |

Open them directly: [bike trail](https://jborevitz.github.io/solarbike/mountain-buggy/#bike-trail), [machine trail](https://jborevitz.github.io/solarbike/mountain-buggy/#machine-trail). They are drawn with a finished level bench. Today's hillside leans about 24° sideways, too much for kids, so the bench comes first.

![Solar bike, Phenomobile and Mountain Buggy](figures/fig_mountain_buggy_family.png)

*Concept only: nothing has been built or tested. The roll cage, seats and harness need an engineer, and safety agencies advise that farm vehicle drivers be 16 or over. Read [the safety section](docs/mountain_buggy_design_note.md#safety) first.*

## New: Squeeze Digger, a rock digger that changes size

A concept for digging and carrying rock on the forest track. One winch cable pulls the four corners in, from 2 m square to 1.5 m, and slanted arms lift the body about 30 cm as it shrinks. Letting the cable out presses a half-metre-deep bucket into the ground.

![Squeeze Digger](figures/fig_squeeze_digger.png)

**[Watch it dig in 3D](https://jborevitz.github.io/solarbike/squeeze-digger/)**

- **Wide, 2 m square:** low and steady, tips at about 57° standing still.
- **Squeezed, 1.5 m square:** fits a 2.0 m track instead of 2.5 m, tips at about 41°.
- **Bucket:** 500 mm across and 500 mm deep, filled to about 100 kg.

*Concept only: loads are estimates from the geometry and nothing has been built. The arms need steel locking pins; the cable must never be the only thing holding the body up.*

## The rock digger family, versions 4 to 7

Four ways to dig and carry rock on the forest track, all built from the Phenomobile's bike wheels, forks and motors.

![Versions 4, 6 and 7, and the growing track](figures/fig_rock_digger_family.png)

| Version | What it does | 3D page |
|---|---|---|
| 4, Mountain Rock Digger | 2 m square, drives in any direction, drills through its own rock box and drops rock through four floor plates | [open](https://jborevitz.github.io/solarbike/rock-digger/) |
| 5, Squeeze Digger | One cable squeezes it from 2 m to 1.5 m; the same stroke digs and lifts | [open](https://jborevitz.github.io/solarbike/squeeze-digger/) |
| 6, Grip Digger | Pointed plates hinged on 1.5 m corner masts dig, carry or swing clear, on a folding zigzag frame | [open](https://jborevitz.github.io/solarbike/grip-digger/) |
| 7, Wedge Module | One corner module makes machines with 3, 4, 5 or 6 wheels, or a 2 by 3, around a hub with a sand auger | [open](https://jborevitz.github.io/solarbike/wedge-module/) |

### Growing the track with water

**[Growing the forest track](https://jborevitz.github.io/solarbike/growing-track/)** shows a small rock gully widening into a walking track, a bike track, then a 2 m bench, using tines, controlled flushes of water and re-laid stone. It has a to-scale cross-section and sliders for the water. Taking water from a creek may need approval in NSW, so check with the water department first.

*Concepts only: loads and rates are estimates, and nothing has been built or tested.*

## Market size

| Segment | Size | Source |
|---|---|---|
| Farms worldwide | 570-608 million | Lowder et al. 2021; FAO 2025 |
| Farms under 2 ha | about 485-510 million (84-85% of farms, on 9-12% of farmland) | Lowder et al. 2021; FAO 2025 |
| People supported by small farms | about 2 billion (some IFAD texts: up to 2.5 billion) | IFAD |
| People employed in agriculture | 892 million (2022) | FAO 2024 |
| India | 146 million holdings, about 126 million under 2 ha | Agriculture Census 2015-16 |
| Australia | 320 Indigenous ranger groups; about 6,000 Landcare groups; 53,400 broadacre and dairy businesses | NIAA; Landcare Australia; ABARES |

In short: **about half a billion small farms, supporting about two billion people.** The 2 billion counts people living on small farms, not farmers or landholders.

Full desk study with all 27 sources: [market brief (md)](docs/solar_bike_camp_market_brief.md), [PDF](docs/solar_bike_camp_market_brief.pdf), and every figure with its URL in [market_sources.csv](data/market_sources.csv).

## Scaling: from Australia to India and the world

**Goal for 2035:** a Small and a Large trailer for each small farm, about 1 billion units. This is the project's goal, not a forecast. Unit prices are expected to fall with mass production.

**Business model:** lease or monthly subscription for a trailer linked to the owner's vehicle, with upgrades, mixed sets (for example one Large plus two Small), and community and family plans.

**Rollout order and first customers:**

1. **Australia.** Externally funded field teams buy first, at higher early cost: Indigenous ranger groups (320 groups; A$1.3 billion programme, 2021-28), Landcare groups and carbon planters. An institution buys, so household affordability is not the barrier.
2. **Indonesia.**
3. **South-East Asia.**
4. **India.** 146 million holdings. Shared ownership through about 53,000 Custom Hiring Centres and Farm Machinery Banks (40-80% capital assistance). About 0.92 million subsidised standalone solar pumps under PM-KUSUM. Almost 800,000 electric three-wheelers sold in 2025, which are natural Large tow vehicles.
5. **Africa.** Pay-as-you-go channels: 5.11 million solar kits sold on PAYGo in 2025, mostly in sub-Saharan Africa. Funded restoration projects (TerraFund for AFR100: 192 projects in 27 countries). Few electric tow vehicles yet (about 70,000 electric two-wheelers sold in 2025).

**The honest gap.** At today's provisional price, hardware costs 1.1-1.7 years of an average Indian agricultural household's income. Smallholders are therefore later users, reached through hire centres, leasing and PAYGo, after institutions prove the system. The near-term first market is estimated at 27-213 units over 3-5 years; this rests on assumed uptake and is not a forecast.

## Where the design stands

- **Parts estimate, Small trailer** (Australian retail, single unit, no freight or labour): A$4,047-6,570 with tools, A$3,495-5,661 without. See [parts and costing](docs/solar_bike_camp_parts_and_costing.md).
- **Australian demo.** Two variants are specified: 4 x 200 W glass, or 6 x 175 W frameless (1.05 kWp). Six frameless modules need a 200-250 V controller and extra supports, and the trailer comes out no lighter (about 128-129 kg without tools).
- **Steep ground.** On slopes of about 45%, no two-wheeler can tow the current 128 kg trailer. Next step: a lighter trailer (target about 45-60 kg) for a powerful electric mountain bike, which winches itself up and down steep sections from its own battery.

Design notes: [design note](docs/solar_bike_camp_design_note.md), [four-panel concept](docs/solar_ecart_4panel_concept.md), [original two-panel design](docs/history/solar_trailer_design.md).

## Data

| File | Contents |
|---|---|
| [bikecamp_cost_summary.csv](data/bikecamp_cost_summary.csv) | cost by group for Small and Large |
| [bikecamp_daily_loads.csv](data/bikecamp_daily_loads.csv) | daily energy loads (cooking, charging, tools, water) |
| [bikecamp_energy_by_site.csv](data/bikecamp_energy_by_site.csv) | daily PV energy vs load at four sites |
| [bikecamp_large_small_mass.csv](data/bikecamp_large_small_mass.csv) | mass budgets, Small vs Large |
| [bikecamp_parts_costing.csv](data/bikecamp_parts_costing.csv) | Small and Large parts list with unit prices (A$, search extracts) |
| [bikecamp_structural_checks.csv](data/bikecamp_structural_checks.csv) | Large roof, chassis and cargo-box checks |
| [bikecamp_task_pull.csv](data/bikecamp_task_pull.csv) | pull needed for land tasks (logs, tines, trailer on grades) |
| [bikecamp_vehicle_pull_limits.csv](data/bikecamp_vehicle_pull_limits.csv) | tractive limits of candidate tow vehicles |
| [component_prices.csv](data/component_prices.csv) | every price listing found, with supplier URL and GST notes |
| [demo_small_aluminium_cut_plan.csv](data/demo_small_aluminium_cut_plan.csv) | bar-by-bar aluminium cut plan on 3.0 m and 6.5 m stock |
| [demo_small_aluminium_stock_summary.csv](data/demo_small_aluminium_stock_summary.csv) | aluminium lengths to buy |
| [demo_small_design_checks.csv](data/demo_small_design_checks.csv) | string voltages, eave beam, leg buckling, wind uplift checks for the demo variants |
| [demo_small_tow_vehicles.csv](data/demo_small_tow_vehicles.csv) | tow bikes compared, charger vs inverter check, sources |
| [demo_small_variant_spec.csv](data/demo_small_variant_spec.csv) | Australian demo Small: parts, quantities and masses for 4 x glass and 6 x frameless variants |
| [market_sources.csv](data/market_sources.csv) | every market figure used, with value, unit, year and URL |
| [phenomobile_avonside_tests.csv](data/phenomobile_avonside_tests.csv) | modelled planting and trail runs at Avonside, standard and narrow rover |
| [phenomobile_budget.csv](data/phenomobile_budget.csv) | rover mass, pull, dig depth, energy and cost: Lite, narrow Lite and Full |
| [phenomobile_first_corner.csv](data/phenomobile_first_corner.csv) | parts, sizes, prices and links for the first wheel corner |
| [phenomobile_parts.csv](data/phenomobile_parts.csv) | rover parts groups and bolt-on tools with prices (A$) and price basis |
| [site_ghi_climatology.csv](data/site_ghi_climatology.csv) | monthly irradiance by site |
| [bikecamp_bike_pull_limits.csv](data/bikecamp_bike_pull_limits.csv) |  |
| [bikecamp_large_power_system.csv](data/bikecamp_large_power_system.csv) |  |
| [bikecamp_large_trailer_items.csv](data/bikecamp_large_trailer_items.csv) |  |
| [bikecamp_road_stability.csv](data/bikecamp_road_stability.csv) |  |
| [bikecamp_set_prices.csv](data/bikecamp_set_prices.csv) |  |
| [bikecamp_vehicle_km_per_day.csv](data/bikecamp_vehicle_km_per_day.csv) |  |
| [bikecamp_vehicle_prices.csv](data/bikecamp_vehicle_prices.csv) |  |
| [bikecamp_vehicles.csv](data/bikecamp_vehicles.csv) |  |
| [bom_solar_trailer.csv](data/bom_solar_trailer.csv) |  |
| [cooking_comparison.csv](data/cooking_comparison.csv) |  |
| [ecart4_bike_options.csv](data/ecart4_bike_options.csv) |  |
| [ecart4_mass_budget.csv](data/ecart4_mass_budget.csv) |  |
| [ecart4_power_system.csv](data/ecart4_power_system.csv) |  |
| [energy_budget.csv](data/energy_budget.csv) |  |
| [mass_budget.csv](data/mass_budget.csv) |  |
| [tow_vehicle_options.csv](data/tow_vehicle_options.csv) |  |
| [water_budget.csv](data/water_budget.csv) |  |
| [yield_monthly.csv](data/yield_monthly.csv) |  |

## Caveats

- Prices were read from web-search extracts, not live supplier pages. Some are old, GST status is mostly unconfirmed, and freight is not included.
- Market figures were read from search extracts of each source; a few came through secondary summaries (flagged in `market_sources.csv`).
- No users have been interviewed. Road-use law and electrical wiring codes have been excluded so far.

## Licence

[MIT](LICENSE). Supplier listings, prices and market figures come from the sources cited beside them.
