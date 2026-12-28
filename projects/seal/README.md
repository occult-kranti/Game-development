# Seal Circuit

**Seal Circuit** · Action · Canvas / DOM · Gameslop 13

[Play](https://gameslop.occultkranti.com/play/seal) · [Source](index.html) · [All games](../) · [Reuse matrix](../../reuse/reuse-matrix.csv)

![Game cover](../../renders/covers/seal.webp)

## Player and goal

Players who like short reaction duels with a precision bonus. Lock your symbol into a moving gold arc three times before your rival takes the circuit.

## Release 13

Wins narrow the gold sector. A white centre pays 200 on the first pass and 250 on the last. A fading needle, frozen error arc and early or late feedback explain the result.

**First move**

Beat your rival to three seals. Match the rival’s symbol, then strike in gold.

**Try on a second run**

Strike dead centre on the second pass for 250.

## Design study

[Thumper](https://store.steampowered.com/app/356400/) by Drool. Repeated precise timing sustains an intense rhythm challenge.

**Art experiment**

Hold the dial still. Draw one bright needle with a shadow and reserve the gold segment for valid input.

**Engineering experiment**

Use distance to compare circular angles at the tap timestamp. Let judge freeze the needle briefly at the measured miss offset. Compare with [D3 Shape · arc](https://github.com/d3/d3-shape/blob/48978638595cf677f6e6c0bdf195e132568fca58/src/arc.js#L88-L113).

These proposals are separate from the shipped changes. [Evidence and method](../../reporting/iteration-13/).

## What to carry forward

[newFace L329](index.html#L329), [distance L344](index.html#L344), [judge L345](index.html#L345)

Choose a new symbol and score the circular separation between a rotating pointer and its target, with a shrinking window after each point.

**Dependencies**

Keep pointer and arc angles in radians, selected and required symbols, sweep direction, win counters and a feedback freeze timer.

**Porting risk**

Retain the wrapped angular distance. Direct subtraction breaks when the pointer crosses the negative pi boundary.

**New project idea**

Tune a mechanical observatory by choosing the correct lens and striking a rotating alignment mark.

## Art direction and proposed changes

The gold interval · [Preview](../../renders/covers/seal.webp) · [Related edition](../gesture/)

The following are design studies. Check the source and terms before adding a dependency.

### Scene

Align the hit sector with the engraved scale. Put three small symbol locks outside the rotating face.

Study [D3 Shape · arc](https://github.com/d3/d3-shape). D3 starts at twelve o’clock. Add π/2 to Canvas angles before passing them into the generator.

Check — Compare both boundaries of the band crossing ±π at two radii, and check that the flight timer closes without a gap.

### Surface

Use radial brushed grain and a quiet dark recess. Separate the gold highlight from both boundary marks.

Study [ShardStroke](https://github.com/stokeer/ShardStroke). Check each bundled component separately. No existing project-file compatibility has been tested here.

Check — Turn a dial a full revolution and inspect seam placement and mask registration on the back.

### Motion

Sweep the needle at game time, lock a symbol at confirmed input and settle the outer gear afterwards.

Study [W3C reduced motion for interactions](https://www.w3.org/WAI/WCAG22/Techniques/css/C39). CSS does not stop a Canvas animation loop. Feed the same preference into the renderer and keep an in-game toggle available.

Check — Enable reduced motion before opening the game. Turn it on again during play and verify that the same input sequence earns the same score without decorative camera movement.

### Test

Record a press just inside and just outside each arc edge including the zero-angle seam. The visible tick must agree.

Study [Geometric glint filtering](https://github.com/ASTex-ICube/aa_real_time_glint). This work targets a specialist rendering path. A broad stable highlight is a safer browser starting point.

Check — Measure temporal variation on a one-pixel edge as the camera recedes. Reject sparkle that resembles a timing marker.

## Regression notes

Test a target just below positive pi against a pointer just above negative pi. A matching symbol near the seam should earn the centre bonus.

The [round ledger](../../reporting/iteration-13/rounds.csv) has 10 simulated checks for game ID `seal`. Filter that column for outcomes. Verify physical touch and viewport fit separately.

Source payload 33,821 bytes. The release checksum is in [the catalog](../catalog.csv).
