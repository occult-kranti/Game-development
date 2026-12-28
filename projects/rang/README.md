# Pigment Thief

**Paint a Patti · Rang Mahal** · Cards · SVG / DOM · Gameslop 13

[Play](https://gameslop.occultkranti.com/play/rang) · [Source](index.html) · [All games](../) · [Reuse matrix](../../reuse/reuse-matrix.csv)

![Game cover](../../renders/covers/rang.webp)

## Player and goal

Players who like compact puzzles with a plan. Steal drops of paint from neighbouring bowls to restore three ceremonial murals.

## Release 13

Added a shortest pour search on the 55 possible paint distributions. Each move shows spare capacity or the need to undo. A translucent meniscus and bubbles mark each drop. Finishing compares all three murals against optimal play.

**First move**

Three murals need colour. Six pours per mural. Tap a bowl to pour one drop clockwise.

**Try on a second run**

Match the shortest pour count on all three murals.

## Design study

[Assemble with Care](https://store.steampowered.com/app/1202900/) by ustwo games. Object repair makes restoration emotionally legible.

**Art experiment**

Fill the mural progressively from the base. Echo each pigment with a pattern so colour is never the only clue.

**Engineering experiment**

Assert the total pigment stays fixed after act. Snapshot quantities and phase together before enabling an undo. Compare with [D3 RGB interpolation](https://github.com/d3/d3-interpolate/blob/2f4cba6cdfe1e5fb4831fe3dc8939adf898d8556/src/rgb.js).

These proposals are separate from the shipped changes. [Evidence and method](../../reporting/iteration-13/).

## What to carry forward

[init L112](index.html#L112), [act L115](index.html#L115), [reset L113](index.html#L113)

Generate a target by pouring around three pots in a cycle. Snapshot the previous quantities so a transfer can be undone.

**Dependencies**

Carry three nonnegative counts, the cyclic successor rule, target vector, step counter, total moves and a snapshot stack.

**Porting risk**

The UI disables empty pots and unavailable undo. Enforce both in the extracted rule function. A generated target may be reachable in fewer pours.

**New project idea**

Balance fuel among three satellites linked by a one way transfer circuit.

## Art direction and proposed changes

A mural in progress · [Preview](../../renders/covers/rang.webp) · [Editable scene](../../assets/scenes/rang.svg) · [Related edition](../clay/)

The following are design studies. Check the source and terms before adding a dependency.

### Scene

Separate the target panel from the work panel. Place a shallow lip and measuring ticks on the connecting bowls.

Study [The Met 448523 · textile](https://www.metmuseum.org/art/collection/search/448523). Keep period and attribution attached to research. The object is no evidence of a generic national style.

Check — Tile a 90-degree turn and record the new motif sketch beside the source reference.

### Surface

Build an original repeat in a dry plaster border. Use a solid interior and one texture for each pigment plus a quantity label.

Study [Bombay School exhibition vase](https://www.metmuseum.org/art/collection/search/839471). This is a particular historic object. Avoid using its narrative imagery as a generic texture.

Check — Test the pot as black against white first. Preserve the distinguishing foot shape in both orientations.

### Motion

Send one drop from the actual donor to the receiver. Cancel the effect cleanly if another action starts.

Study [Tween.js easing curves](https://github.com/tweenjs/tween.js). Overshooting a decorative offset is safe. Overshooting a logical card slot can disclose hidden information or suggest a different selection.

Check — Interrupt a deal with restart and repeat it at half duration. The correct card must settle once without revealing its reverse. Undo a glide during settling and verify that no lightseed is counted twice.

### Test

On a nearly empty bowl, check that a transfer changes exactly the displayed amounts and keeps the target constant.

Study [Image smoothing quality](https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/imageSmoothingQuality). A quality hint alone does not guarantee the resampling kernel or matching output.

Check — Compare the tabletop at 1x and 2x pixel density with forced fallback to default smoothing.

## Regression notes

Transfer from Blue to Red and undo. Assert a total of nine drops after every action and reset the history on a completed mural.

The [round ledger](../../reporting/iteration-13/rounds.csv) has 10 simulated checks for game ID `rang`. Filter that column for outcomes. Verify physical touch and viewport fit separately.

Source payload 52,802 bytes. The release checksum is in [the catalog](../catalog.csv).
