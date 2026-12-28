# Earth Forge · Afterglow

**Earth Forge · Afterglow** · Action · Canvas / DOM · Gameslop 13

[Play](https://gameslop.occultkranti.com/play/afterglow) · [Source](index.html) · [All games](../) · [Reuse matrix](../../reuse/reuse-matrix.csv)

![Game cover](../../renders/covers/afterglow.webp)

## Player and goal

Players who like compact, untimed route puzzles. Carry fire over three volcanic fields where each stone can hold the flame only once.

## Release 13

The first safe step glows. Crossed stones char, and landing sparks respect motion preferences. A star offers a short route challenge in each field. Finishing unlocks reverse routes with the same legal moves.

**First move**

Carry one ember across three lava fields. Tap the glowing stone beside your ember.

**Try on a second run**

Beat all three star deadlines on the way back.

## Design study

[LYNE](https://store.steampowered.com/app/266010/) by Thomas Bowker. Connecting shapes to fill a board converts navigation into deduction.

**Art experiment**

Frame the complete lava field. Darken spent stones with char marks and leave the exit visually distinct from the path.

**Engineering experiment**

Compute neighbours with valid. Push visited cells onto a compact history so back can restore exactly the last trail segment. Compare with [javascript-astar](https://github.com/bgrins/javascript-astar/blob/ef5ec96002f87f8ae9854c9a411e6f482d20ff35/README.md).

These proposals are separate from the shipped changes. [Evidence and method](../../reporting/iteration-13/).

## What to carry forward

[valid L219](index.html#L219), [move L347](index.html#L347), [back L344](index.html#L344)

Grow a nonrepeating path through selected cells. Reaching the exit early or running out of valid neighbours closes the path and offers limited undo.

**Dependencies**

Supply a row stride, list of allowed cells, path, exit, undo budget and callbacks for feedback and drawing.

**Porting risk**

The first and last entries in the map determine the endpoints. Check a new layout for a complete traversable route before shipping.

**New project idea**

Trace an electrical inspection route that must cover every relay before reconnecting power.

## Art direction and proposed changes

A path that burns out · [Preview](../../renders/covers/afterglow.webp) · [Level data](../../maps/layouts.json) · [Palette](../../elements/tokens.json) · [Related edition](../earth/)

The following are design studies. Check the source and terms before adding a dependency.

### Scene

Cut the field into separate rafts with a deep gap. Use distinct sockets for the start, live footholds and exit.

Study [WaveFunctionCollapse](https://github.com/mxgmn/WaveFunctionCollapse). Contradictions can stop generation. Local compatibility cannot prove a complete path that visits each stone once.

Check — Try 100 seeds with a bounded retry count and a fallback. Replay the known winning route on every output.

### Surface

Give an unused stone a crystalline rim and a spent one a cooled, broken centre. Keep open lava visually continuous below.

Study [Volcanic Rock Tiles](https://polyhaven.com/a/volcanic_rock_tiles). Cut floor joints can look like gaps in an intact walkable deck.

Check — At a crowded gate, compare perceived route width with basalt joints enabled and disabled.

### Motion

On departure collapse the rim inward. Keep the charcoal scar for the rest of the route.

Study [Kenney Particle Pack](https://kenney.nl/assets/particle-pack). The complete pack would waste space in these self-contained games. Test edge transparency and colour tinting before choosing individual frames.

Check — Inspect the sprites over black, white and a midtone. Reject fringe pixels or opaque corners. Confirm that the compressed game grows only by the selected frames.

### Test

Check each missing coordinate in the three fields. A spent tile must look different from both a gap and a valid landing.

Study [Canvas repeating pattern](https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/createPattern). A different tile dimension changes the period of an unscaled pattern. Replacing 256 px by 128 px can double repetition.

Check — Compare cycle count across a lane before accepting a smaller asset. Confirm a missing image leaves an intact playfield.

## Regression notes

Attempt a row wrap and a revisit, then enter the exit early. Undo must reopen input and remove only the final cell.

The [round ledger](../../reporting/iteration-13/rounds.csv) has 10 simulated checks for game ID `afterglow`. Filter that column for outcomes. Verify physical touch and viewport fit separately.

Source payload 45,002 bytes. The release checksum is in [the catalog](../catalog.csv).
