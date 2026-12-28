# Akhri Yudh · Yuga

**Akhri Yudh · Yuga** · Strategy · Canvas / DOM · Gameslop 13

[Play](https://gameslop.occultkranti.com/play/yuga-arena) · [Source](index.html) · [All games](../) · [Reuse matrix](../../reuse/reuse-matrix.csv)

![Game cover](../../renders/covers/yuga-arena.webp)

## Player and goal

Action players who like short navigation races and timed bursts of speed. Four runners race through a temple courtyard, striking lamps in different orders.

## Release 13

Run to gold targets the first lamp automatically. A floating diamond marks the active lamp. Strikes within the 20-unit inner circle immediately recharge Sprint. The normal 57-unit reach remains. Results record bullseyes across replays.

**First move**

Light eight lamps before three rival runners. Tap Run to gold, then Strike inside the halo.

**Try on a second run**

Hit the lamp dead centre to refresh Sprint.

## Design study

[Stumble Guys](https://store.steampowered.com/app/1677740/) by Scopely. An obstacle race turns crowd position into a visible race state.

**Art experiment**

Use a fixed courtyard so runner positions remain comparable. Mark the target with one tall beacon above short rival rings.

**Engineering experiment**

Cache route order by runner and advance target only after a valid strike. Test the exact boundary and a tiny outside offset. Compare with [SAT.js](https://github.com/jriecken/sat-js/blob/20e612681d1f9eabc9ea34dc98c4d27f985ffec6/README.md).

These proposals are separate from the shipped changes. [Evidence and method](../../reporting/iteration-13/).

## What to carry forward

[route L237](index.html#L237), [reset L245](index.html#L245), [target L253](index.html#L253), [strike L264](index.html#L264)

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

The [round ledger](../../reporting/iteration-13/rounds.csv) has 10 simulated checks for game ID `yuga-arena`. Filter that column for outcomes. Verify physical touch and viewport fit separately.

Source payload 47,716 bytes. The release checksum is in [the catalog](../catalog.csv).
