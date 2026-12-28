# Second Source

**Andhbhakt ya Deshbhakt** · Trivia · SVG / DOM · Gameslop 12

[Play](https://gameslop.occultkranti.com/play/ay) · [Source](index.html) · [All games](../) · [Reuse matrix](../../reuse/reuse-matrix.csv)

![Game cover](../../renders/covers/ay.webp)

## Player and goal

Readers curious about political claims, budgets and responsible reporting. Decide what the morning paper can print by matching five bold headlines to the records that settle them.

## What to carry forward

[init L112](index.html#L112), [draw L113](index.html#L113), [act L119](index.html#L119)

Randomise the decisive document and truth value independently. Award a point for the evidence choice and another for the verdict.

**Dependencies**

Create case records with headline, supporting and contradicting accounts, a distractor and a rationale. Track selection separately from result.

**Porting risk**

Keep the distractor neutral for both versions. If external authors provide cases, render their content as text instead of interpolating it into markup.

**New project idea**

Train a field scientist to compare fictional sensor logs before approving a discovery.

## Art direction and proposed changes

Newsroom evidence · [Preview](../../renders/covers/ay.webp) · [Editable scene](../../assets/scenes/ay.svg)

The following are design studies. Check the source and terms before adding a dependency.

### Scene

Set a clear reading path from headline to source to verdict. Leave the supporting record on a separate paper plane.

Study [Rough.js](https://github.com/rough-stuff/rough). A wobbly collision edge or a fresh seed on each redraw creates false motion.

Check — Repeat a flip and compare the resting outline in two captures.

### Surface

Use newsprint fibre along the outer edge and dark live text on a near-solid column. Reserve ink spread for decorative rules.

Study [Impressio](https://github.com/delip/impressio). Body type and dates need live text. Rasterised words cost accessibility and translation.

Check — At high text zoom, confirm the headline, dates and verdict still reflow as real text.

### Motion

Stamp a verdict only after selection. Let the evidence remain readable beneath the verdict instead of fading it away.

Study [Relative facial shape keys](https://docs.blender.org/manual/en/latest/animation/shape_keys/introduction.html). Combining expressions can produce intersecting lids or teeth. Facial cues should complement a visible warning or verdict.

Check — Inspect the maximum brow and blink combination at phone size. Cover the face and verify that the same state is still legible from the label.

### Test

Check longest headline, enlarged text, keyboard order and whether a new reader can identify the source of the correction.

Study [TinyColor](https://github.com/bgrins/TinyColor). Flatten transparency against the local background before measuring. A single palette sample cannot capture textured extremes.

Check — Sample beneath each label at the lightest and darkest paper patches. Aim for 4.5 to 1 for small text and keep a visible cue beyond colour.

## Regression notes

For one file exercise all four evidence and verdict combinations. Expect totals of zero, one, one and two with a single reveal.

The [round ledger](../../reporting/mobile-rounds.csv) has 10 simulated checks for game ID `ay`. Filter that column for outcomes. Verify physical touch and viewport fit separately.

Source payload 31,883 bytes. The release checksum is in [the catalog](../catalog.csv).
