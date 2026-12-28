# Crate Yard · Manifest 05

**Crate Yard** · Puzzle · Canvas / DOM · Gameslop 12

[Play](https://gameslop.occultkranti.com/play/crate-yard) · [Source](index.html) · [All games](../) · [Reuse matrix](../../reuse/reuse-matrix.csv)

![Game cover](../../renders/covers/crate-yard.webp)

## Player and goal

Route planners who like a puzzle they can undo one step at a time. Sort symbol-marked cargo across five docks before the last ship leaves.

## What to carry forward

[move L286](index.html#L286), [undo L296](index.html#L296)

Apply a directional step or a single crate push and keep a snapshot of the player and boxes for undo. Warn about trapped corners.

**Dependencies**

Provide a wall bordered flat map, four direction offsets, player index, parallel box and goal arrays and a history stack.

**Porting risk**

The wall border prevents row wrapping. Corner detection is a local warning and cannot establish that every other position is solvable.

**New project idea**

Organise fragile observatory mirrors onto matching mounts without pulling or stacking.

## Art direction and proposed changes

Dockside inventory · [Preview](../../renders/covers/crate-yard.webp)

The following are design studies. Check the source and terms before adding a dependency.

### Scene

Match planks to the dock grid, place bollards beyond the playable rectangle and carry one ship silhouette across all yards.

Study [LDtk](https://github.com/deepnight/ldtk). Cell meanings can drift when editors reorder or remove values. Version the mapping in the importer.

Check — Round-trip one map through JSON and confirm the same five docks remain reachable from their intended entry points.

### Surface

Stamp unique shapes on clear wood faces. Put steel straps near corners and show the target mark through an open crate outline.

Study [Industrial Expansion](https://kenney.nl/assets/pixel-platformer-industrial-expansion). Mixing 18 px units with the existing board can make blocked edges uneven. Treat these as scale studies.

Check — Place four rotated corner pieces around a bay and check every seam with a crate centred on it.

### Motion

Compress the carrying shadow at a successful push. Leave unsuccessful cargo anchored and mark the blocked side.

Study [Three.js world-space prop handoff](https://github.com/mrdoob/three.js/blob/dev/src/core/Object3D.js). Use uniformly scaled attachment parents. Put any squash on the visual child so the handoff keeps its orientation.

Check — Step across the release one frame at a time. Tray position should jump by less than one display pixel and a single delivery should pay once.

### Test

Verify each crate on its matching dock, against a wall and in a corner. Destination symbols must stay visible.

Study [javascript-astar](https://github.com/bgrins/javascript-astar). The static grid can establish walking access only, as every push changes the next searchable grid.

Check — On Arrival show a reachable push from the starting square, then wall off the approach in a test fixture and ensure no route crosses blocked cells.

## Regression notes

Push into another box and check history stays unchanged. Undo a valid push and verify the player and every crate return together.

The [round ledger](../../reporting/mobile-rounds.csv) has 10 simulated checks for game ID `crate-yard`. Filter that column for outcomes. Verify physical touch and viewport fit separately.

Source payload 21,173 bytes. The release checksum is in [the catalog](../catalog.csv).
