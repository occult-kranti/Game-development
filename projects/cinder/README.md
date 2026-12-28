# Cinder Court

**Cinder Court** · Action · Canvas / DOM · Gameslop 12

[Play](https://gameslop.occultkranti.com/play/cinder) · [Source](index.html) · [All games](../) · [Reuse matrix](../../reuse/reuse-matrix.csv)

![Game cover](../../renders/covers/cinder.webp)

## Player and goal

Maze fans who like planning a route and discovering shortcuts. Slide between stone walls, collect two embers and break both barricades to escape through the green arch.

## What to carry forward

[slide L317](index.html#L317), [handle L338](index.html#L338)

Slide to a wall, collect distinct flame bits in transit and spend a collected flame to break a barricade where motion stops.

**Dependencies**

Supply a bordered character grid, unit direction and a state of x, y, collected flame mask and broken wall mask.

**Porting risk**

The current traversal loop is capped at fourteen iterations and the exit expects both wall bits. Revisit both constants on larger maps.

**New project idea**

Move a maintenance drone down ice tunnels where unique battery cells power locked bulkheads.

## Art direction and proposed changes

A wall you can read · [Preview](../../renders/covers/cinder.webp) · [Level data](../../maps/layouts.json) · [Related edition](../gesture/)

The following are design studies. Check the source and terms before adding a dependency.

### Scene

Build an inside corner, outside corner, cap and end block from one wall course. Keep the full stop boundary on the cell edge.

Study [TrenchBroom](https://github.com/TrenchBroom/TrenchBroom). OBJ alone cannot represent the lock and pickup logic. Keep entity positions alongside the mesh.

Check — Measure the narrowest gap in the import and replay the two-ember escape route without clipping.

### Surface

Use the tested ashlar with corner 14. Put moss at the foot, distinct cross braces on gates and a bright gap in the exit arch.

Study [MapSynth](https://github.com/xirtus/Mapsynth). The built-in rectangular bonds can lose every stone. An exported tile has a fixed pixel count.

Check — Run the included survey and inspect ID occupancy before selecting any wall.

### Motion

Show the ember socket empty immediately on pickup. Shed chips behind the moving token only after the barricade unlocks.

Study [Phaser bounded particle bursts](https://github.com/phaserjs/phaser/blob/master/src/gameobjects/particles/ParticleEmitter.js). The two caps have different meanings. Keep effects off the scoring path, use a separate visual random stream and replace bursts with a short static highlight in reduced motion.

Check — Trigger simultaneous eliminations and repeated lamp activations. Log peak active count, confirm it returns to zero, and compare the resulting score with effects disabled.

### Test

Inspect all nine boards. Distinguish unbroken wall, open passage and locked barrier from the smallest still image.

Study [Raph Levien on rounded rectangles](https://raphlinus.github.io/graphics/2020/04/21/blurred-rounded-rects.html). The article uses a different sign convention from MapSynth. Swapping signs silently reverses masks.

Check — Sample the centre, a straight boundary and a corner with radius zero and again with a positive radius.

## Regression notes

Cross the same flame twice and confirm no duplicate credit. Break a wall, stop on its tile and keep the next wall closed until another flame is collected.

The [round ledger](../../reporting/mobile-rounds.csv) has 10 simulated checks for game ID `cinder`. Filter that column for outcomes. Verify physical touch and viewport fit separately.

Source payload 32,793 bytes. The release checksum is in [the catalog](../catalog.csv).
