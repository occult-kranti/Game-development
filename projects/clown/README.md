# Class Clown

**Class Clown** · Arcade · Canvas / DOM · Gameslop 13

[Play](https://gameslop.occultkranti.com/play/clown) · [Source](index.html) · [All games](../) · [Reuse matrix](../../reuse/reuse-matrix.csv)

![Game cover](../../renders/covers/clown.webp)

## Player and goal

Puzzle players who like short tactical routes with no reaction timer. Plan a route through a classroom to spring three harmless pranks and reach the exit before the bell.

## Release 13

A route search highlights the closest remaining prank or exit. Four safe moves without hiding earn 50. Desk hops and confetti show the move and pickup.

**First move**

Pull three pranks and slip out before the bell. Move to a desk beside you. Avoid stripes.

**Try on a second run**

Get back to the green exit without a strike.

## Design study

[HITMAN World of Assassination](https://store.steampowered.com/app/1659040/) by IO Interactive A/S. A stealth sandbox rewards reading paths and opportunities.

**Art experiment**

Look straight down the aisles. Keep sight lines patterned, avoid overlapping desks and show the bell clock outside the map.

**Engineering experiment**

Generate reachable layouts in init. Resolve movement and alert state in one move before the next arrow input. Compare with [javascript-astar](https://github.com/bgrins/javascript-astar/blob/ef5ec96002f87f8ae9854c9a411e6f482d20ff35/README.md).

These proposals are separate from the shipped changes. [Evidence and method](../../reporting/iteration-13/).

## What to carry forward

[init L332](index.html#L332), [move L343](index.html#L343), [handle L365](index.html#L365)

Advance a turn based patrol over a five column desk grid, preview the next watched line and offer hiding as a safe turn cost.

**Dependencies**

Keep the blocked cells, exit, prank records, watch schedule, position and turn counters. Supply the seen predicate and action dispatcher.

**Porting risk**

Only allow hide with the current position. Its special branch skips adjacency validation and relies on the caller to keep the actor still.

**New project idea**

Retrieve exhibits in a gallery while guards sweep alternating rows and columns.

## Art direction and proposed changes

A route between desks · [Preview](../../renders/covers/clown.webp)

The following are design studies. Check the source and terms before adding a dependency.

### Scene

Keep desk footprints square to the cell grid. Break symmetry with a single cap, margin doodles and the exit lintel.

Study [LDtk](https://github.com/deepnight/ldtk). Cell meanings can drift when editors reorder or remove values. Version the mapping in the importer.

Check — Round-trip one map through JSON and confirm the same five docks remain reachable from their intended entry points.

### Surface

Use a pale floor, coloured prank props and hatched danger cells. Keep chair legs inside their blocked cells.

Study [Wood Table Worn](https://polyhaven.com/a/wood_table_worn). A repeated knot can identify a shuffled card location or look like a target. Restrict knots to the perimeter.

Check — Check two adjacent desks at play size for conspicuously cloned wear.

### Motion

Wiggle a completed prop once and leave a stamp. Preview threatened tiles with a static hatch before the next move.

Study [perfect-freehand](https://github.com/steveruizok/perfect-freehand). Smoothing can cut a corner or suggest a false neighbour. Keep the original grid path and hit tests authoritative.

Check — Review a right-angle stone turn and one blocked desk at mobile size, checking that neither accent crosses into an adjacent cell.

### Test

Find all three prank states and the exit after a turn in grayscale. No desk shadow should appear walkable.

Study [Navcat](https://github.com/isaac-mason/navcat). Shortest paths alone do not model bell timing, interactions or turn costs. Retain game rules in the final validator.

Check — Serialise and reload the mesh. Compare reachable stops and timed route cost before and after blocking an aisle.

## Regression notes

Reject a jump from index 4 to 5 without spending a turn. Hide and verify the patrol advances once with no strike.

The [round ledger](../../reporting/iteration-13/rounds.csv) has 10 simulated checks for game ID `clown`. Filter that column for outcomes. Verify physical touch and viewport fit separately.

Source payload 34,054 bytes. The release checksum is in [the catalog](../catalog.csv).
