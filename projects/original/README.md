# One False Seal

**Paint a Patti · Original** · Cards · SVG / DOM · Gameslop 13

[Play](https://gameslop.occultkranti.com/play/original) · [Source](index.html) · [All games](../) · [Reuse matrix](../../reuse/reuse-matrix.csv)

![Game cover](../../renders/covers/original.webp)

## Player and goal

Logic fans who enjoy spotting a bluff. Spot the lone false claim on a sealed card using two clues from a rival dealer.

## Release 13

Drew paired seal dots so players can check both candidate numbers against the dealer clue. The receipt records the longest streak and every false statement missed.

**First move**

One witness lies. Catch four lies in five hands. Use both clues to tap the impossible claim.

**Try on a second run**

Check both possible numbers before committing.

## Design study

[The Case of the Golden Idol](https://store.steampowered.com/app/1677770/) by Color Gray Games. A mystery asks players to join clues and test a theory.

**Art experiment**

Keep a pair of clues pinned above three short claims. Use an ink underline to trace the decisive phrase after a verdict.

**Engineering experiment**

Enumerate candidate values in init, validate one false claim, then shuffle presentation while retaining immutable claim IDs. Compare with [pixelmatch](https://github.com/mapbox/pixelmatch/tree/40558aa7a835ce822771b564c88b644b455627df#readme).

These proposals are separate from the shipped changes. [Evidence and method](../../reporting/iteration-13/).

## What to carry forward

[init L103](index.html#L103), [draw L104](index.html#L104), [act L105](index.html#L105)

Build two consecutive candidate numbers and three shuffled statements with exactly one contradiction. Reveal why the selected statement succeeds or fails.

**Dependencies**

Provide the number range, parity clue, a statement builder that tags truth and a stable mapping from speaker to shuffled claim.

**Porting risk**

The current clue distinguishes consecutive numbers. More candidates can make parity insufficient, so verify uniqueness after changing the range.

**New project idea**

Investigate a fictional lab anomaly by finding the single report inconsistent with an instrument reading.

## Art direction and proposed changes

A seal under scrutiny · [Preview](../../renders/covers/original.webp) · [Editable scene](../../assets/scenes/original.svg) · [Related edition](../clay/)

The following are design studies. Check the source and terms before adding a dependency.

### Scene

Give both clues equally sized windows on a single dark tabletop. Keep the pair of candidate numbers aligned.

Study [The Met Open Access](https://github.com/metmuseum/openaccess). A dataset permission alone does not license every linked image or trademark.

Check — Check the individual item page and save the rights record before using any image.

### Surface

Press a worn border into wax and use the same light on every claim. Reserve the broken seal for the verdict.

Study [NormalMap Online](https://github.com/cpetry/NormalMap-Online). A photograph encodes shadows and pigment. Converting its luminance directly embosses those too.

Check — Move a light vertically across a known raised mark and confirm the expected edge brightens.

### Motion

Peel a lip of wax after a decision. Bring the two consistent clues back into view together.

Study [Tween.js easing curves](https://github.com/tweenjs/tween.js). Overshooting a decorative offset is safe. Overshooting a logical card slot can disclose hidden information or suggest a different selection.

Check — Interrupt a deal with restart and repeat it at half duration. The correct card must settle once without revealing its reverse. Undo a glide during settling and verify that no lightseed is counted twice.

### Test

Compare unopened cards across all five hearings. Neither wear nor line wrapping should tag the false claim.

Study [TinyColor](https://github.com/bgrins/TinyColor). Flatten transparency against the local background before measuring. A single palette sample cannot capture textured extremes.

Check — Sample beneath each label at the lightest and darkest paper patches. Aim for 4.5 to 1 for small text and keep a visible cue beyond colour.

## Regression notes

Enumerate hidden numbers 1 through 9. Confirm the candidates contain the answer, parity identifies one candidate and just one claim is false.

The [round ledger](../../reporting/iteration-13/rounds.csv) has 10 simulated checks for game ID `original`. Filter that column for outcomes. Verify physical touch and viewport fit separately.

Source payload 39,254 bytes. The release checksum is in [the catalog](../catalog.csv).
