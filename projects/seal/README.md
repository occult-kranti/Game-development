# Seal Circuit

**Seal Circuit** · Action · Canvas / DOM · Gameslop 12

[Play](https://gameslop.occultkranti.com/play/seal) · [Source](index.html) · [All games](../) · [Reuse matrix](../../reuse/reuse-matrix.csv)

![Game cover](../../renders/covers/seal.webp)

## Player and goal

Players who like short reaction duels with a precision bonus. Lock your symbol into a moving gold arc three times before your rival takes the circuit.

## What to carry forward

[newFace L306](index.html#L306), [distance L316](index.html#L316), [judge L317](index.html#L317)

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

The [round ledger](../../reporting/mobile-rounds.csv) has 10 simulated checks for game ID `seal`. Filter that column for outcomes. Verify physical touch and viewport fit separately.

Source payload 30,827 bytes. The release checksum is in [the catalog](../catalog.csv).
