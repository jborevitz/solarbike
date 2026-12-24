# How phenomobile/avonside.json and avonside.jpg were made

Inputs, all in `pylidarterrain/docs/avonside-3d/`: `site.json`, `lines.json`, `crowns.json`, `trees.json`, `model.json`, `ground.jpg`. The one-off code was run in a chat and not kept as a script; these are its steps.

1. **Near ground (`z`, `code`)**: the 0.5 m drone ground grid, smoothed with a Gaussian of 2.2 cells, averaged to 1 m, in centimetres; -32768 is no data. AHD height = z + 1190.5 m.
2. **Mask (`code`)**: 0 free, 1 drivable but not planted (tracks and pad, traced by hand from the photo), 2 blocked, 3 off the survey or within 3 m of the boundary. Blocked means survey points 0.3 to 2.5 m high, tree canopy plus a margin, the round tank, house and shed.
3. **Rocks and low shrubs (`rocks`)**: connected groups of those 0.3 to 2.5 m points: E, N, radius, height.
4. **Wider ground (`far`)**: the 8 m farm terrain from E -280 to 1000 and N -400 to 300, in decimetres, lowered 0.6 m.
5. **Trees (`near`, `trees`)**: the first 36 crowns are from the drone scan, the rest from 2018 LiDAR.
6. **Lines**: trails, boundary and working contours, clipped to that window. `survey` holds the length of each working contour under 15 degrees and 2 m clear of trees.
7. **House**: the roof and external wall layers only, snapped to 5 cm.
8. **Photo**: `ground.jpg`, tinted from grey to earth colours.
