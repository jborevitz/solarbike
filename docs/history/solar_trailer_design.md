# Solar canopy, cooker and charger for India
### 1 kW PV · 2 kWh LiFePO4 · 1 kW induction · rain capture · a shade canopy you cook under

---

## 1. The short version

Two ~500 W panels that lift off a small trailer onto four poles and become a **2.3 x 2.3 m roof at
head height** - shade to cook under, a gutter to catch rain off, and 1 kW of generation, all at once.
Guyed down like a tent. It packs flat onto the trailer in a few minutes and is towed only when you
move.

In Delhi it delivers about **4.0 kWh of DC per day** on annual average and **2.7 kWh in the worst
month (January)**. That is two cooked meals a day for four people plus **2.34 kWh/day** left over for
the vehicle. It catches roughly **3,300 L of rain a year** in Delhi, **11,600 L** in Kochi.

Core hardware: **Rs 1.52 - 2.37 lakh ($1,613 - $2,514)** at Rs 94.26 to the dollar.

![Canopy and deployment modes](../../figures/fig_canopy.png)

**Two ways to put it on the road:**

- **Option 1 - trailer.** 151 kg packed, towed behind a three-wheeler. Keeps the tow vehicle free for
  other work, but needs separate registration and State Transport Authority design approval.
- **Option 2 - cargo bed.** The same kit built into an electric goods three-wheeler (L5N). One
  registered vehicle, no trailer approval, no hitch, no separate lighting circuit. Faster to the road.

---

## 2. One thing to fix before you buy panels

**500 W in a 1 x 2 m envelope needs a module about 25% efficient.** Ordinary Indian n-type TOPCon
modules run 20-22%, which puts a real 500-550 W panel at **2.28 x 1.13 m (2.58 m^2)**, not 1 x 2 m.
To hold the 1 x 2 m footprint you need back-contact or premium HJT glass, which costs roughly
40-55 Rs/Wp against 28-36 Rs/Wp for TOPCon.

The design below uses the **2.28 x 1.13 m TOPCon module** and sizes the rails and the canopy for it. You get
~1.05 kW instead of 1.0 kW and save 30-40% on the modules. If the narrower envelope matters more
than the money, the frame takes either without change.

---

## 3. What the sun actually gives you

Three years of hourly NASA POWER irradiance, transposed to each mount angle and run through a
PVWatts model with 3% soiling, 2% wiring, 2% mismatch, 97% MPPT and a temperature coefficient of
-0.34%/degC.

![Yield by orientation](../../figures/fig_yield.png)

**DC output, kWh/day, 1.0 kW array**

| Mount | Jaipur | Bengaluru | Kochi | Delhi | Kolkata |
|---|---|---|---|---|---|
| Flat on the bed | 4.11 | 4.24 | 4.20 | 3.78 | 3.55 |
| Tilt 20 deg south | 4.42 | 4.30 | 4.28 | 3.99 | 3.68 |
| Seasonal 2-position | 4.60 | 4.58 | 4.54 | 4.11 | 3.78 |
| A-frame 30 deg east+west | 4.19 | 4.35 | 4.30 | 3.83 | 3.61 |
| Vertical 90 deg south | 2.83 | 2.51 | 2.50 | 2.49 | 2.31 |

Three findings drive the mechanical design:

1. **Tilting buys about 5%.** Flat-on-the-bed gives 3.78 kWh/day in Delhi against 3.99 tilted. Over a
   year that is 77 kWh - worth having, but it does not justify a complicated mechanism. Build the tilt
   because it sheds rain and lets you clean dust off, not because of the energy.
2. **A seasonal two-position mount is the best simple option**, +9% over flat. Two pin positions
   (latitude+15 for Nov-Feb, latitude-15 for Apr-Aug) capture nearly all of the available gain.
3. **Vertical costs you a third of the output.** Keep it for one job only: parking in a crowded
   market where you have 2 m of ground, not 2.4 m. Never use it as a working orientation.

The A-frame matches flat on daily total but spreads it: one panel catches the morning, the other the
evening. With a battery in the loop that does not change the energy, but it does halve the midday
peak the charge controller has to absorb, and it gives you two gutter lines instead of one.

**Sizing is set by January, not by the annual mean.** Delhi drops to 2.67 kWh/day in the worst month
tilted, 2.24 flat — January, not December, is the trough, because the low winter sun angle bites
hardest just after the solstice while haze over the northern plains is at its worst.

---

## 4. Electrical architecture

```
2 x 525 Wp TOPCon          48 V DC bus           loads
  in SERIES         -->   MPPT 30 A      -->  2 kWh LiFePO4  -->  2 kVA pure sine  --> 1 kW induction
  Voc ~ 90 V (cold ~98)    (in the PCU)         48 V / 40 Ah       230 V AC             hob, phone chargers
                                                      |
                                                      +-->  DC-DC 48 -> 60/72 V  --> bike traction pack
```

**Why 48 V:** it is the voltage your inverter, your MPPT and most Indian e-rickshaw packs already
speak, and it keeps the 1 kW cooking current near 21 A instead of 83 A at 12 V.

**String the two panels in series, not parallel.** Series gives ~76 V at maximum power, comfortably
above the 48 V battery across the whole day; parallel at ~38 V would stall the MPPT in weak light.
Check the cold-morning open-circuit voltage stays under your controller's limit - two modules at
45 V Voc reach about 98 V at 5 degC, so a 150 V controller is right and a 100 V one is not.

**The inverter must be pure sine.** A modified-sine unit will either refuse to run an induction hob or
run it hot and inaccurately. Size it at 2 kVA even though the hob is 1 kW: cheap induction tops draw a
poor power factor and a brief surge on each power step.

**Cooking budget.** Two meals plus tea for four people - rice, pressure-cooked dal, a sabzi, six
rotis - is about **1.20 kWh at the hob**, which after the hob (85%), inverter (90%) and battery
round-trip (95%) is **1.65 kWh off the DC bus**. The 2 kWh pack covers a full day's cooking with
about 20% left, which is the right size: you cook in the evening on energy gathered at midday.

**Whatever is left goes to the bike.** Delhi annual average leaves 2.34 kWh/day after cooking:

| Site | Case | PV, kWh/day | After cooking | e-2W range | e-rickshaw range |
|---|---|---|---|---|---|
| Jaipur | annual mean | 4.42 | 2.77 | 100 km | 42 km |
| Delhi | annual mean | 3.99 | 2.34 | 84 km | 35 km |
| Delhi | worst month | 2.67 | 1.02 | 37 km | 15 km |
| Kolkata | worst month | 3.05 | 1.40 | 50 km | 21 km |

(at 25 Wh/km for an electric two-wheeler, 60 Wh/km for an e-rickshaw, through a 90% DC-DC converter)

**Buy the DC-DC converter last, and only after you know your bike's pack voltage and its BMS charge
profile.** This is the one component that cannot be bought generically. Charging a traction pack from
a non-matched source is how packs get damaged.

---

## 5. Electric vs charcoal: the stove was never the problem

You are right that the hob is the trivial part, and the efficiency gap is not close.

| Option | Efficiency to the pot | Fuel per day | Per year | Cost per year |
|---|---|---|---|---|
| Traditional charcoal stove | 12% | 1.22 kg | 446 kg charcoal | Rs 17,800 ($189) |
| Improved charcoal stove | 30% | 0.49 kg | 178 kg charcoal | Rs 7,100 ($76) |
| LPG cylinder | 60% | 0.16 kg | 58 kg LPG | Rs 4,100 ($43) |
| Induction, grid at Rs 7/kWh | 85% | 1.41 kWh | 515 kWh | Rs 3,600 ($38) |
| **Induction, this system** | **85%** | **1.41 kWh** | **515 kWh** | **Rs 0** |

(all delivering the same 1.20 kWh/day of heat into the pot)

Induction beats a *good* improved charcoal stove by about 2.8x on primary energy and a traditional one
by 7x. Behind those 178 kg of charcoal sit **890-1,200 kg of wood a year**, because traditional earth
kilns convert at only 15-20% by mass - the stove efficiency figure hides a second, larger loss
upstream. And charcoal's particular hazard is that it looks clean: little visible smoke, but carbon
monoxide, which is odourless and kills people in enclosed rooms. The WHO attributes on the order of
3 million premature deaths a year worldwide to household air pollution.

**But the stove is not where the money is.** An induction hob is Rs 2,000-4,000 ($21-42). The 2 kWh
battery alone is Rs 45,000-60,000 ($477-637) - about a quarter of this entire build. Improved-charcoal
programmes persist not because anyone believes charcoal is better physics, but because a stove costs
Rs 500-2,000 and needs no supply chain behind it. What you are building is not a stove. It is
**1.41 kWh/day of dependable off-grid electricity**, and that is where every rupee goes.

**The evening is the real constraint.** Cooking demand peaks around 7-8 pm, when PV output is zero.
That is why the battery and not the panel is the expensive component, and why any serious argument for
electric cooking in India is actually an argument about storage. A 1 kW array without a battery would
be a lunchtime appliance.

**Payback, honestly.** Against improved charcoal alone, the cooking saving is Rs 7,100/yr against a
Rs 1.52-2.37 lakh build - a **21-33 year** payback, which is no case at all. Counting the whole
bundle (cooking fuel + 854 kWh/yr of vehicle charging valued at Rs 8 + 3,300 L of water at Rs 0.5)
gives Rs 15,600/yr and a **10-15 year** simple payback. The genuine case for this machine is where
there is no grid connection and no dependable fuel market, or where the mobility is itself the
product - not as a cheaper way to boil rice next to a working mains supply.

---

## 6. Water off the panels

5.15 m^2 of glass (two 2.28 x 1.13 m modules), runoff coefficient 0.85:

| Site | Annual | Wettest month | Peak day in that month | A single 50 mm storm |
|---|---|---|---|---|
| Kochi | 11,617 L | 2,164 L | 72 L | 219 L |
| Kolkata | 6,854 L | 1,457 L | 47 L | 219 L |
| Bengaluru | 3,690 L | 664 L | 22 L | 219 L |
| Delhi | 3,290 L | 950 L | 31 L | 219 L |
| Jaipur | 2,297 L | 754 L | 24 L | 219 L |

**The tank is the limit, not the roof.** A 50 mm monsoon downpour puts 219 L through the gutters in a
few hours; a 50 L tank fills four times over. Plumb a visible overflow and expect to decant into
jerrycans. Do not go bigger than 50 L on the trailer itself - water is 1 kg/L and it sits high.

**Water collection needs tilt.** A flat panel does not drain to an edge. This is the real reason to
build the tilt mechanism. The A-frame is the best water configuration: two low edges, two gutters,
and the ridge sheds to both sides.

**On drinking it.** Runoff from PV glass picks up dust, bird droppings, and whatever the anodised
frame and your gutter material shed. Fit a first-flush diverter that dumps the first 1-2 L of each
event, then a 5 micron sediment filter and a carbon block. Even then, treat it as washing and
cooking water that you boil, not as drinking water straight from the tap - and if anyone will drink
it, get the stored water tested locally rather than relying on a design assumption. Keep the tank
opaque and food-grade or it will grow algae within weeks in Indian heat.

---

## 7. Structure, mass and wind

### The chassis is a spine and four poles, not a deck

Once the panels lift off onto poles, the tilt hinges, gas struts and slide-out rails have no job left.
What remains is the minimum that makes a trailer a trailer: **one 60 x 60 x 3 mm aluminium box spine**
carrying the axle, the drawbar and a tray slung low between the wheels, plus **four poles clipped along
the sides** that double as the side rails on the road and the canopy columns when you stop. That is
about 27 kg and Rs 20,000-33,000 against 26 kg and Rs 43,000-70,000 for a deck frame plus a separate
set of telescopic poles - roughly **$280 saved**, and one set of aluminium instead of two.

### Can the poles be the rails?

Yes - and it is a better idea than a separate set of rails. Make the four canopy poles **single-piece
60 x 3 mm aluminium tube** (not telescopic) and clip them along the sides when packed, so they carry
the panels on the road and stand them up when you stop. Keep one **60 x 60 x 3 central spine** to hold
the axle, the hitch and the equipment tray together, because the moment you lift the poles out to
erect the canopy, anything that depended on them for stiffness falls apart.

Sharing the 745 N.m by second moment of area, the spine takes 30% and each pole 18%: **18 MPa
everywhere**, against the ~90 MPa fatigue ceiling. Even with every pole removed the spine alone runs
at 60 MPa, so the trailer is still towable stripped. As a 2.1 m column the pole buckles at 33.8 kN -
four tonnes - so the canopy load never comes close to governing; wind bending does, and it is modest.

It does **not** save weight: single-piece tube is heavier than telescopic, so the dual-purpose version
is 27.4 kg against 26.0 kg. What it saves is parts, cost and the irritation of carrying two sets of
aluminium that each do one job. If you want the weight back, 76 x 2 mm tube has a higher section
modulus than 60 x 3 at 1.26 kg/m instead of 1.45 - but a 2 mm wall dents and buckles locally at clamp
points, so pad the clamps.

### Do not let the panels be the structure

It is tempting to go further and let the stacked modules themselves carry the axle and hitch loads.
Don't. A PV module is a sheet of glass in a thin anodised frame, qualified for *distributed* pressure
applied at the manufacturer's marked clamp zones. A trailer chassis carries point loads at the hitch
and axle and, worse, has to resist **torsion** when one wheel drops into a pothole - and a glass
laminate in a perimeter frame has almost no torsional stiffness. The failure mode is not dramatic:
it is invisible micro-cracking in the cells that quietly takes output away and voids the performance
warranty.

Clamp the panels at the marked zones, never drill the frames, and treat whatever stiffness they
contribute as a bonus rather than a load path. The rails carry the trailer; the panels ride on it.

### Mass

| Item | kg |
|---|---|
| PV modules, 2 x 500-550 W (2.28 x 1.13 m) | 57 |
| LiFePO4 48 V / 40 Ah (2.05 kWh) | 20 |
| MPPT 48 V / 30 A | 3 |
| Pure-sine inverter 2 kVA / 48 V | 10 |
| DC-DC bike charger + cabling + protection | 8 |
| 60x60x3 central spine + axle crossmember + drawbar + clamps + pole sockets | 8.4 |
| 4 x 60x3 Al poles (side rails when packed, canopy columns when up) | 13.9 |
| Guy lines, screw-in earth anchors, corner castings | 5 |
| Slung equipment tray | 3 |
| Wheels, axle, bearings, mudguards | 12 |
| Pivot-ball hitch + safety chain | 5 |
| Gutter, first-flush diverter, empty 50 L tank | 6 |
| **Dry total** | **151** |
| **With 50 L of water** | **201** |

Towing costs little: **187 W at 25 km/h** on good tarmac, about **7 Wh/km**, or 11 Wh/km on rough
road. Add about 309 W on a 5% gradient at 15 km/h.

### Wind

Guy it like a tent - four corner lines to pegs or screw-in earth anchors. The roof is 5.15 m^2 at
2.1 m, so in a 72 km/h gust each corner sees roughly 39 kgf of uplift, and 60 kgf at 90 km/h. Ordinary
tent pegs are not enough; screw-in earth anchors are. Drop the roof onto the rails if a real storm is
coming - it takes a couple of minutes and removes the problem entirely.

---

## 8. The tow vehicle

At 151 kg packed, the vehicle choice is largely made for you. Full table:
[tow_vehicle_options.csv](../../data/tow_vehicle_options.csv)

| Vehicle class | Pack | Nominal V | Kerb / payload | Tow 151 kg? | On its bed? | Solar km/day | Refills |
|---|---|---|---|---|---|---|---|
| e-scooter (Ather 450X / iQube / Ola S1 class) | 3.5 kWh | 48-72 V | 120 / 150 kg | **No** - 2/3-kerb limit is 80 kg | no | 84 km | 60% |
| e-rickshaw, passenger (L5M) | ~5.5 kWh | 48 V | 380 / 340 kg | yes | yes | 35 km | 38% |
| Mahindra Treo Zor (L5N) | 7.37 kWh | 48 V | 417 / 578 kg | yes | yes | 28 km | 29% |
| Mahindra Zor Grand / budget L5N | ~10.2 kWh | 48 V | 420 / 400 kg | yes | yes | 30 km | 21% |
| Altigreen neEV (L5N) | ~11 kWh | ~50-60 V | 450 / 550 kg | yes | yes | 26 km | 19% |
| Euler HiLoad EV (L5N) | ~13 kWh | ~60+ V | 725 / 688 kg | yes | yes | 22 km | 16% |

(solar km/day = the 2.34 kWh/day left after cooking, Delhi annual mean, through a 90% DC-DC converter)

**The electric two-wheeler is out as a tow vehicle.** A common yardstick is that laden trailer weight
should not exceed two-thirds of the tow vehicle's kerb weight; for a ~120 kg Indian e-scooter that is
80 kg, and you are at 151. It only works if you strip to one panel, a 1 kWh battery and a 25 L tank.

**48 V is the lucky break.** Most Indian three-wheelers run a 48 V nominal pack - the same bus voltage
as your solar system - so the DC-DC converter is a modest step rather than a large one, and in the
cargo-bed version the two can share a bus outright. Confirm the actual pack voltage and the BMS charge
profile from the vehicle's own charger label before buying the converter.

**What the solar actually does for the vehicle.** On a fleet-grade L5N it refills 16-29% of the pack
per day, or 22-30 km. That will not run a delivery round, but it covers a market trip, and it means
the vehicle never arrives anywhere with a dead pack. On the passenger e-rickshaw class the proportion
is better - 38% - because the pack is smaller.

---

## 9. Bill of materials

Indicative 2026 Indian prices, converted at **Rs 94.26/USD**. Full table with brands and notes:
[bom_solar_trailer.csv](../../data/bom_solar_trailer.csv)

| Group | Item | Rs low | Rs high | $ low | $ high |
|---|---|---|---|---|---|
| PV | 2 x n-type TOPCon module, 500-550 Wp (2.28 x 1.13 m) | 30,000 | 40,000 | $318 | $424 |
| Storage | LiFePO4 48 V / 40 Ah (2.05 kWh) with BMS, IP54 case | 45,000 | 60,000 | $477 | $637 |
| Power | Hybrid PCU 2 kVA / 48 V with built-in MPPT | 22,000 | 34,000 | $233 | $361 |
| Bike link | DC-DC charger 48 V bus to 60/72 V traction pack, 8-10 A, CC/CV | 10,000 | 18,000 | $106 | $191 |
| Cooking | Induction hob 1.2-1.6 kW with manual power steps | 2,000 | 4,000 | $21 | $42 |
| Chassis | 60x60x3 Al central spine + axle crossmember + drawbar + panel clamps + pole so | 10,000 | 16,000 | $106 | $170 |
| Chassis | Pivot-ball hitch + safety chain + drawbar | 6,000 | 12,000 | $64 | $127 |
| Water | Gutter, downpipes, first-flush diverter, 50 L food-grade tank, tap, 5 um + car | 4,000 | 7,000 | $42 | $74 |
| Electrical | DC cable, MC4, fuses, DC MCB, SPD, earthing, enclosure, LED tail lights + refl | 8,000 | 14,000 | $85 | $149 |
| Compliance | RTO trailer design approval, registration, insurance endorsement | 5,000 | 15,000 | $53 | $159 |
| Canopy | 4 x 60x3 single-piece Al poles (side rails when packed, canopy columns when up | 10,000 | 17,000 | $106 | $180 |
| **Total** | | **152,000** | **237,000** | **$1,613** | **$2,514** |

Dropping the deck frame for a spine and dual-purpose poles took roughly **Rs 23,000-37,000
($244-393)** out of the build, at no weight penalty worth counting. Substituting a separate Victron-class MPPT and inverter for the integrated PCU adds
about $30-190 and buys better part-load efficiency and proper monitoring.

Over ten years at Delhi output that is **Rs 11.6-18.1 per kWh ($0.12-0.19/kWh)** against
13,107 kWh delivered, before any battery replacement. Not competitive with grid power - competitive
with diesel, LPG and with having no power at all, which is the real comparison.

**Note on subsidy:** PM Surya Ghar is a rooftop grid-connected scheme. A mobile off-grid system does
not qualify, and the subsidy does not directly apply to battery storage in any case. Budget without it.

---

## 10. Build order

1. **Confirm the bike.** Pack voltage, nominal capacity, charge connector, BMS charge profile, kerb
   weight. Everything downstream depends on this, and it is free to establish.
2. **Buy and bench-test the electrical core first** - panels, PCU, battery, hob - on the ground,
   before any fabrication. Measure a real day's generation and a real meal's consumption. The numbers
   in section 3 and 4 are a model; one week of measurement replaces all of it.
3. **Then fabricate the chassis** around the parts you now physically have.
4. **Add the water system last.** It is the cheapest subsystem and the one most likely to need
   redesign once you see how the panels actually drain.

---

## 11. What would change my advice

- **If the cooking is for a business** (a stall serving customers all day), 2 kWh and 1 kW are too
  small - you would be cooking at the rate the sun delivers, about 170 W of continuous hob power
  averaged over 24 h. Size for the duty cycle, not the appliance.
- **If the bike charging is the main point**, drop the inverter and hob, run DC-only, and you save
  about Rs 25,000 and 10 kg.
- **If it must be two-wheeler-towed**, cut mass hard: a 1 kWh battery, one panel, a 25 L tank and an
  all-aluminium frame gets you to roughly 90 kg - and halves the deployed sail area, which matters
  more than the weight.

---

*Modelled from NASA POWER hourly irradiance (2021-2023) for five sites, Hay-Davies transposition,
PVWatts DC model. POWER's own DNI/DHI components do not close against its GHI, so the beam component
was reconstructed from the validated GHI and POWER's diffuse product. Data tables:
[yield_monthly.csv](../../data/yield_monthly.csv), [energy_budget.csv](../../data/energy_budget.csv), [water_budget.csv](../../data/water_budget.csv),
[mass_budget.csv](../../data/mass_budget.csv).*
