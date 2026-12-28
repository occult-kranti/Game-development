# Missing Dates

**SABHA** · Trivia · SVG / DOM · Gameslop 13

[Play](https://gameslop.occultkranti.com/play/sabha) · [Source](index.html) · [All games](../) · [Reuse matrix](../../reuse/reuse-matrix.csv)

![Game cover](../../renders/covers/sabha.webp)

## Player and goal

History fans and curious learners who prefer context over a speed test. Restore seven undated stamps to a growing timeline of Indian history with only one decade clue.

## Release 13

Added a postmark illustration, feedback measuring the distance from the nearest known event, a placement streak and a final list of only the missed stamps. The decade clue is guarded in the action handler.

**First move**

Seven stamps lost their dates. File five. Tap the timeline gap where this event belongs.

**Try on a second run**

Place all seven without asking for the decade.

## Design study

[Storyteller](https://store.steampowered.com/app/1624540/) by Daniel Benmergui. Players construct stories through arrangements.

**Art experiment**

Display dates on a fixed rail with stamp perforations. Use insertion markers large enough to tap without dragging.

**Engineering experiment**

Compute legal gaps from sorted dates in draw. Keep chronological identity independent of slot index as stamps are inserted. Compare with [Rough.js](https://github.com/rough-stuff/rough/tree/56a2762171b1294d643501e8d14f120db6b27bd7#readme).

These proposals are separate from the shipped changes. [Evidence and method](../../reporting/iteration-13/).

## What to carry forward

[init L136](index.html#L136), [draw L137](index.html#L137), [act L143](index.html#L143)

Start from two sorted anchors and ask for the gap where a new event belongs. Insert at the correct index even after an incorrect guess.

**Dependencies**

Use archive entries keyed by year, a shuffled deck, ordered timeline, feedback phase and one decade clue.

**Porting risk**

Insertion counts strictly earlier years. Duplicate years need a secondary key or an explicit rule accepting ties.

**New project idea**

Reconstruct a fictional expedition log from specimen dates and a limited season clue.

## Art direction and proposed changes

Chronology in ink · [Preview](../../renders/covers/sabha.webp) · [Editable scene](../../assets/scenes/sabha.svg)

The following are design studies. Check the source and terms before adding a dependency.

### Scene

Mount the timeline on a continuous baseline with clear insertion gaps. Use a distinct notch for the decade clue.

Study [Non-scaling SVG stroke](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/vector-effect). A fixed stroke can crowd tight paths under small viewports. It does not enlarge the logical hit area.

Check — Test at the narrowest layout with two adjacent selected cells and long labels.

### Surface

Keep a broken perforation around each stamp and a quiet field behind the date. Avoid unknowingly encoding chronology in wear.

Study [The Met Open Access](https://github.com/metmuseum/openaccess). A dataset permission alone does not license every linked image or trademark.

Check — Check the individual item page and save the rights record before using any image.

### Motion

Open the chosen gap, settle the stamp and highlight both neighbours before returning control.

Study [Tween.js easing curves](https://github.com/tweenjs/tween.js). Overshooting a decorative offset is safe. Overshooting a logical card slot can disclose hidden information or suggest a different selection.

Check — Interrupt a deal with restart and repeat it at half duration. The correct card must settle once without revealing its reverse. Undo a glide during settling and verify that no lightseed is counted twice.

### Test

Place a stamp at the first, last and tightest internal gap. The year must stay attached to its event under text zoom.

Study [pixelmatch](https://github.com/mapbox/pixelmatch). An overall mismatch score can hide one missing digit. Test interaction state separately.

Check — Delete one status dot in a fixture. The dedicated crop must fail the comparison.

## Regression notes

Try a date earlier than all anchors, a date in the middle and a later date. Miss one placement and verify the rail still sorts correctly.

The [round ledger](../../reporting/iteration-13/rounds.csv) has 10 simulated checks for game ID `sabha`. Filter that column for outcomes. Verify physical touch and viewport fit separately.

Source payload 38,666 bytes. The release checksum is in [the catalog](../catalog.csv).
