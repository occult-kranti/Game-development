# Gate Flight

**Gate Flight** · Arcade · Canvas / DOM · Gameslop 12

[Play](https://gameslop.occultkranti.com/play/flight) · [Source](index.html) · [All games](../) · [Reuse matrix](../../reuse/reuse-matrix.csv)

![Game cover](../../renders/covers/flight.webp)

## Player and goal

Precision players and anyone looking for a 30-second flying challenge. Line up ten mountain gates and hit their centres for double points.

## What to carry forward

[init L311](index.html#L311), [step L331](index.html#L331), [gate L410](index.html#L410)

Choose ten gates and sample aim every three seconds. Distance determines a perfect, ordinary or missed crossing with a limited streak bonus.

**Dependencies**

Use a shared simulation clock, gate coordinates, current and desired aim, movement limits and a display projection.

**Porting risk**

The generator accepts its last candidate after twenty tries even if spacing fails. The scoring radius is fixed at evaluation time while the display ring grows.

**New project idea**

Photograph migrating birds by centring a viewfinder at planned shutter intervals.

## Art direction and proposed changes

A valley in layers · [Preview](../../renders/covers/flight.webp)

The following are design studies. Check the source and terms before adding a dependency.

### Scene

Separate three ridge planes from the waterline. Leave the approach corridor free of peaks that might resemble gate posts.

Study [Delatin](https://github.com/mapbox/delatin). The error threshold uses source height units. Independent chunks can choose incompatible edge vertices.

Check — Measure maximum screen-space deviation at each gate and require less than one pixel. Inspect shared chunk borders.

### Surface

Compress contrast with distance and use a thin dark outside stroke around bright rings. Reflections stay below the horizon.

Study [Procedural tileable shaders](https://github.com/tuxalin/procedural-tileable-shaders). Periodic position and periodic gradient both matter. Maintain the same repeat in all affected channels.

Check — Slide a two-tile strip across the screen and look for a lighting step at the join.

### Motion

Expand the projected ring continuously. Set the centre reward at the crossing plane before drawing the wake.

Study [D3 Shape · arc](https://github.com/d3/d3-shape). D3 starts at twelve o’clock. Add π/2 to Canvas angles before passing them into the generator.

Check — Compare both boundaries of the band crossing ±π at two radii, and check that the flight timer closes without a gap.

### Test

Place the sun behind the smallest gate. Both centre bonus and outer pass must remain distinguishable.

Study [Mobile pixel ratio experiment](https://discourse.threejs.org/t/adaptive-pixel-ratio-on-phones-step-up-only-what-the-device-sustains/96534). The author simulated the 120 Hz case and notes that frame cadence cannot establish spare GPU time. The numerical thresholds are experimental.

Check — Replay one wave on 60 Hz and high-refresh hardware. Check that repeated misses reduce resolution without oscillation, changing tap targets or altering spin timing.

## Regression notes

At the same crossing time test offsets of 20, 21, 68 and 69 units. Expect perfect, clear, clear and miss in independent trials.

The [round ledger](../../reporting/mobile-rounds.csv) has 10 simulated checks for game ID `flight`. Filter that column for outcomes. Verify physical touch and viewport fit separately.

Source payload 31,705 bytes. The release checksum is in [the catalog](../catalog.csv).
