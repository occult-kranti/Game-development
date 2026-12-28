# 8 Ball Esports

**8 Ball Esports** · Sports · Canvas / DOM · Gameslop 13

[Play](https://gameslop.occultkranti.com/play/eight) · [Source](index.html) · [All games](../) · [Reuse matrix](../../reuse/reuse-matrix.csv)

![Game cover](../../renders/covers/eight.webp)

## Player and goal

Pool players who enjoy lining up precise cuts and planning the cue ball’s next position. A short solo pool rack gives you twelve strokes to clear three solids and sink the 8.

## Release 13

Legal and risky first contacts have separate reticles. Two clean scoring shots earn one stroke back. Pocket bursts respect reduced motion. The rack summary remembers the fewest strokes this session.

**First move**

Twelve shots. Clear 1, 2 and 3, then the 8. Aim the dotted line at a solid, then shoot.

**Try on a second run**

Sink two clean shots in a row to earn one shot back.

## Design study

[Pure Pool](https://store.steampowered.com/app/300610/) by VooFoo Studios. Simulation sells the feel of pool.

**Art experiment**

Orthographic teal cloth, thin ivory line and a stable contact shadow. Keep pocket mouths unobstructed.

**Engineering experiment**

Use step with fixed substeps and only release the next shot after settle resolves the final roll. Compare with [pooltool](https://github.com/ekiefl/pooltool/tree/b0d23067c9eb6002397da577217f83af9a1b9bc3#readme).

These proposals are separate from the shipped changes. [Evidence and method](../../reporting/iteration-13/).

## What to carry forward

[step L401](index.html#L401), [pocket L393](index.html#L393), [settle L423](index.html#L423)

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

The [round ledger](../../reporting/iteration-13/rounds.csv) has 10 simulated checks for game ID `eight`. Filter that column for outcomes. Verify physical touch and viewport fit separately.

Source payload 33,850 bytes. The release checksum is in [the catalog](../catalog.csv).
