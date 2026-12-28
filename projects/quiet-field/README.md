# Quiet Field · The Gardener’s Glove

**Quiet Field** · Puzzle · Canvas / DOM · Gameslop 12

[Play](https://gameslop.occultkranti.com/play/quiet-field) · [Source](index.html) · [All games](../) · [Reuse matrix](../../reuse/reuse-matrix.csv)

![Game cover](../../renders/covers/quiet-field.webp)

## Player and goal

People who prefer calm deduction, an untimed board and a little insurance. Find every safe plot while deciding whether to save your glove for a mistake or spend it on a survey.

## What to carry forward

[around L219](index.html#L219), [spread L225](index.html#L225), [deducible L234](index.html#L234), [plant L250](index.html#L250)

Protect the opening cell and its neighbours, flood open clear patches and simulate local deductions to prefer boards that can be solved logically.

**Dependencies**

Supply square size, total hazards, grid indices, neighbour counts and sets for opened, marked and hazardous cells.

**Porting risk**

The 160 attempt loop retains its last board even if deduction fails. Add a checked fallback before promising a guess free mode.

**New project idea**

Survey a submerged ruin by using sonar counts to identify fragile floor tiles.

## Art direction and proposed changes

A safe plot · [Preview](../../renders/covers/quiet-field.webp)

The following are design studies. Check the source and terms before adding a dependency.

### Scene

Use an even raised-bed grid and a fixed garden edge. Keep vegetation outside the number field.

Study [Hex Map 14 · terrain textures](https://catlikecoding.com/unity/tutorials/hex-map/part-14/). The studio boards mostly use square grids and small inline scenes. Bake a transition strip when GPU blending is unnecessary.

Check — Render the same junction rotated four ways and compare collision edges and the intended exit marker.

### Surface

Sample one soil family for covered cells. Place unique root cross-sections and damp marks only after reveal.

Study [MapSynth](https://github.com/xirtus/Mapsynth). The built-in rectangular bonds can lose every stone. An exported tile has a fixed pixel count.

Check — Run the included survey and inspect ID occupancy before selecting any wall.

### Motion

A survey lifts a small corner before revealing the result. The glove icon changes state at the same decision.

Study [W3C reduced motion for interactions](https://www.w3.org/WAI/WCAG22/Techniques/css/C39). CSS does not stop a Canvas animation loop. Feed the same preference into the renderer and keep an in-game toggle available.

Check — Enable reduced motion before opening the game. Turn it on again during play and verify that the same input sequence earns the same score without decorative camera movement.

### Test

Compare covered cells across seeds. Neither soil, plant height nor shadow should correlate with a hidden hazard.

Study [TinyColor](https://github.com/bgrins/TinyColor). Flatten transparency against the local background before measuring. A single palette sample cannot capture textured extremes.

Check — Sample beneath each label at the lightest and darkest paper patches. Aim for 4.5 to 1 for small text and keep a visible cue beyond colour.

## Regression notes

Exercise corner and centre starts on both sizes. Confirm zero adjacent hazards and force exhaustion to test the fallback separately.

The [round ledger](../../reporting/mobile-rounds.csv) has 10 simulated checks for game ID `quiet-field`. Filter that column for outcomes. Verify physical touch and viewport fit separately.

Source payload 20,841 bytes. The release checksum is in [the catalog](../catalog.csv).
