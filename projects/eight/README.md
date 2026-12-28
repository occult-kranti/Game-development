# 8 Ball Esports

**8 Ball Esports** · Sports · Canvas / DOM · Gameslop 12

[Play](https://gameslop.occultkranti.com/play/eight) · [Source](index.html) · [All games](../) · [Reuse matrix](../../reuse/reuse-matrix.csv)

![Game cover](../../renders/covers/eight.webp)

## Player and goal

Pool players who enjoy lining up precise cuts and planning the cue ball’s next position. A short solo pool rack gives you twelve strokes to clear three solids and sink the 8.

## What to carry forward

[step L375](index.html#L375), [pocket L368](index.html#L368), [settle L395](index.html#L395)

Advance balls with drag and damped cushions, separate overlapping pairs and exchange a normal impulse. Settle applies fouls once motion stops.

**Dependencies**

Pass ball records with position, velocity, number and out flag, pocket centres, radius, rail limits and elapsed seconds.

**Porting risk**

The current black ball is balls[4]. Replace this positional assumption with a role lookup when changing rack order.

**New project idea**

Build a tabletop recycling game where hazardous discs must leave the table last.

## Art direction and proposed changes

A readable break · [Preview](../../renders/covers/eight.webp) · [Palette](../../elements/tokens.json)

The following are design studies. Check the source and terms before adding a dependency.

### Scene

Set the pocket mouth from the actual capture geometry. Recess the liner below the cushion nose and leave the rail diamonds flush.

Study [xatlas](https://github.com/jpcy/xatlas). Seam vertices require remapping colours, normals and the first UV set. Leave padding for smaller mip levels.

Check — Visualise chart IDs, confirm zero overlaps and inspect the darkest rail corners at half and quarter resolution.

### Surface

Filter the felt nap almost to a wash. Separate a rotating numeral from the room reflection fixed above it.

Study [Baker Boy](https://github.com/Fewes/BakerBoy). No baked occlusion on moving balls. Check supported Unity pipeline and UV layout before adoption.

Check — Move the ball through the pocket mouth and verify the cast shadow follows it while the lip occlusion stays fixed.

### Motion

At cushion impact squash the shadow, never the sphere. A drop occludes the ball progressively behind the jaw.

Study [pooltool](https://github.com/ekiefl/pooltool). Match friction, units and cue conditions first. Arcade rules may deliberately diverge.

Check — Compare straight stop, shallow bank and near-pocket graze. Mark the exact impact frame.

### Test

Run a grazing shot against both jaws. A miss must never show a sinking frame or change the aiming guide.

Study [MikkTSpace](https://github.com/mmikk/MikkTSpace). A mismatched handedness or mirrored UV seam shows up as an inverted highlight.

Check — Swing one grazing light across a mirrored rail joint and inspect the seam.

## Regression notes

Test an early black, a scratch on the final black and a clean finish. A scratch alone must respot the cue clear of active balls.

The [round ledger](../../reporting/mobile-rounds.csv) has 10 simulated checks for game ID `eight`. Filter that column for outcomes. Verify physical touch and viewport fit separately.

Source payload 32,203 bytes. The release checksum is in [the catalog](../catalog.csv).
