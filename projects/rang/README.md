# Pigment Thief

**Paint a Patti · Rang Mahal** · Cards · SVG / DOM · Gameslop 12

[Play](https://gameslop.occultkranti.com/play/rang) · [Source](index.html) · [All games](../) · [Reuse matrix](../../reuse/reuse-matrix.csv)

![Game cover](../../renders/covers/rang.webp)

## Player and goal

Players who like compact puzzles with a plan. Steal drops of paint from neighbouring bowls to restore three ceremonial murals.

## What to carry forward

[init L97](index.html#L97), [act L100](index.html#L100), [reset L98](index.html#L98)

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

The [round ledger](../../reporting/mobile-rounds.csv) has 10 simulated checks for game ID `rang`. Filter that column for outcomes. Verify physical touch and viewport fit separately.

Source payload 51,907 bytes. The release checksum is in [the catalog](../catalog.csv).
