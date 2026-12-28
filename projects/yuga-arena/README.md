# Akhri Yudh · Yuga

**Akhri Yudh · Yuga** · Strategy · Canvas / DOM · Gameslop 12

[Play](https://gameslop.occultkranti.com/play/yuga-arena) · [Source](index.html) · [All games](../) · [Reuse matrix](../../reuse/reuse-matrix.csv)

![Game cover](../../renders/covers/yuga-arena.webp)

## Player and goal

Action players who like short navigation races and timed bursts of speed. Four runners race through a temple courtyard, striking lamps in different orders.

## What to carry forward

[route L235](index.html#L235), [reset L242](index.html#L242), [target L250](index.html#L250), [strike L261](index.html#L261)

Shuffle eight ring targets, limit opposite jumps and rotate the route for each runner. A nearby successful strike delays competing runners.

**Dependencies**

Supply lamp positions, runner records, timers, a distance function and the current route index for each runner.

**Porting risk**

Rotation offsets assume eight evenly distributed targets. The retry loop has no bound, so retain a known valid route for deterministic fallback.

**New project idea**

Race weather drones between ring sensors while contestants share the same route geometry.

## Art direction and proposed changes

The courtyard relay · [Preview](../../renders/covers/yuga-arena.webp) · [Level data](../../maps/layouts.json) · [Palette](../../elements/tokens.json) · [Related edition](../yuga/)

The following are design studies. Check the source and terms before adding a dependency.

### Scene

Place all eight lamp plinths on the projected ellipse. Open the perimeter railing wherever the route crosses a runner silhouette.

Study [The Met 453343 · jali](https://www.metmuseum.org/art/collection/search/453343). Document the specific period and attribution. Avoid implying that the source object belongs to every setting.

Check — Slide both shutters to the valid position with the shadow disabled. The solution stays identical.

### Surface

Alternate pale limestone and darker stair risers. Inlay each route marker with a team pattern.

Study [Courtyard HDRI](https://polyhaven.com/a/courtyard). An environment map does not establish the geographic location or replace contact shadows.

Check — Turn the probe a quarter turn. Check that the interactive flame remains brighter than the rim.

### Motion

Stagger runner strides by distance. Put a small contact flare on the actual lamp and leave a numbered track of visits.

Study [The Orange Duck on foot locking](https://theorangeduck.com/page/inverse-kinematics-foot-locking). A velocity threshold can mislabel deliberate slides. Review contact intervals manually, especially at a pause or change of direction.

Check — Overlay a dot on the planted toe. At game resolution the foot should stay within one pixel of the dot until the release frame.

### Test

At the far side with four players together, check which runner is yours and which lamp comes next.

Study [Raph Levien on rounded rectangles](https://raphlinus.github.io/graphics/2020/04/21/blurred-rounded-rects.html). The article uses a different sign convention from MapSynth. Swapping signs silently reverses masks.

Check — Sample the centre, a straight boundary and a corner with radius zero and again with a positive radius.

## Regression notes

Check that every route is a permutation with at most two opposite transitions. At distance 57 a strike counts, just beyond it should fail.

The [round ledger](../../reporting/mobile-rounds.csv) has 10 simulated checks for game ID `yuga-arena`. Filter that column for outcomes. Verify physical touch and viewport fit separately.

Source payload 46,940 bytes. The release checksum is in [the catalog](../catalog.csv).
