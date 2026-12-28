# Cue Circuit · 2D

**Cue Circuit · 2D** · Sports · Canvas / DOM · Gameslop 12

[Play](https://gameslop.occultkranti.com/play/cue2) · [Source](index.html) · [All games](../) · [Reuse matrix](../../reuse/reuse-matrix.csv)

![Game cover](../../renders/covers/cue2.webp)

## Player and goal

Pool players who like short head-to-head challenges. A best-of-five precision match gives you and the house one shot each on the black 8.

## What to carry forward

[place L252](index.html#L252), [evaluate L407](index.html#L407), [settle L414](index.html#L414)

Recreate the same rack for the player and the house, then compare shots using distinct scratch, miss, near miss and pot scores.

**Dependencies**

Pass shot contact, cue and target positions, pocket geometry, rack configuration, a score pair and the next frame callback.

**Porting risk**

A positive tie favours the player, but a double zero favours the house. Preserve scratch precedence over a target pot.

**New project idea**

Build a curling duel in which both teams face identical starting stones and earn a precision bonus.

## Art direction and proposed changes

The house table · [Preview](../../renders/covers/cue2.webp) · [Level data](../../maps/layouts.json) · [Palette](../../elements/tokens.json) · [Related edition](../cue/)

The following are design studies. Check the source and terms before adding a dependency.

### Scene

Frame the black ball with dark green baize and polished walnut. Clear the called pocket with a cutout in the brass trim.

Study [xatlas](https://github.com/jpcy/xatlas). Seam vertices require remapping colours, normals and the first UV set. Leave padding for smaller mip levels.

Check — Visualise chart IDs, confirm zero overlaps and inspect the darkest rail corners at half and quarter resolution.

### Surface

Coarsen grain at the outer rail only. Keep a very quiet centre below the aim preview and the rosette.

Study [Wood Table Worn](https://polyhaven.com/a/wood_table_worn). A repeated knot can identify a shuffled card location or look like a target. Restrict knots to the perimeter.

Check — Check two adjacent desks at play size for conspicuously cloned wear.

### Motion

Leave one centre mark after the ball settles. Reveal the house score after movement, never during the stroke.

Study [pooltool](https://github.com/ekiefl/pooltool). Match friction, units and cue conditions first. Arcade rules may deliberately diverge.

Check — Compare straight stop, shallow bank and near-pocket graze. Mark the exact impact frame.

### Test

Reflect all five starting shots. Aim lines, called pocket and predicted impact must reflect with the layout.

Study [Simplify.js](https://github.com/mourner/simplify-js). A tolerance in world units changes visual error with zoom. Preserve event samples separately and never feed the reduced path into simulation.

Check — Compare a two-cushion cut and a slide that breaks wood. Keep every contact point exact and the rest within one projected pixel.

## Regression notes

Place the cue exactly at the centre after a legal pot and expect 130 points. Sink the cue as well and expect zero.

The [round ledger](../../reporting/mobile-rounds.csv) has 10 simulated checks for game ID `cue2`. Filter that column for outcomes. Verify physical touch and viewport fit separately.

Source payload 32,930 bytes. The release checksum is in [the catalog](../catalog.csv).
