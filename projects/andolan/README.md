# The Dawn Route

**ANDOLAN** · Strategy · SVG / DOM · Gameslop 12

[Play](https://gameslop.occultkranti.com/play/andolan) · [Source](index.html) · [All games](../) · [Reuse matrix](../../reuse/reuse-matrix.csv)

![Game cover](../../renders/covers/andolan.webp)

## Player and goal

Spatial puzzle fans and civic strategy players. Place five neighbourhood meetings so every street can keep its morning bus.

## What to carry forward

[light L97](index.html#L97), [count L98](index.html#L98), [init L99](index.html#L99)

Project one neighbourhood meeting onto a copied grid, adding two locally and one orthogonally. Count completed rows and columns independently.

**Dependencies**

Use a nine element board, nine targets and six indexed lines. The generator derives targets by replaying five choices.

**Porting risk**

The hardcoded stride of three assumes a square board. Prevent row wrap at both side boundaries when generalising.

**New project idea**

Plan mobile clinics whose visits cover adjoining districts and unlock full transit corridors.

## Art direction and proposed changes

The morning bus · [Preview](../../renders/covers/andolan.webp) · [Editable scene](../../assets/scenes/andolan.svg)

The following are design studies. Check the source and terms before adding a dependency.

### Scene

Make the terminus a recognisable roof profile. Group neighbourhoods around crossings using a continuous road spine and separate meeting pins.

Study [Citygen](https://github.com/hxtnv/citygen). Plausible districts do not guarantee a solvable bus network. Preserve the accepted graph with the level.

Check — Regenerate the same seed twice and compare junction IDs. Enumerate five-site choices and require at least one valid solution.

### Surface

Layer limewash over brick. Spend detail on a shutter and bus fascia, keeping paper streets pale and flat.

Study [Plaster Brick 01](https://polyhaven.com/a/plaster_brick_01). Match scale and remove distracting high-frequency details from areas under the route.

Check — At thumbnail size the route spine should dominate every exposed brick patch.

### Motion

Draw coverage from the selected stop along valid streets. Leave a solid line after the sweep and a broken mark for gaps.

Study [Phaser scene timelines](https://github.com/phaserjs/phaser/blob/master/src/time/Timeline.js). Keep the existing Canvas version small by using the timing pattern locally. Do not tie scoring or a second input unlock to a cinematic callback.

Check — Skip before the first cue, pause during the second, and replay after completion. All routes should present the identical first choice exactly once.

### Test

At five meetings, hide all fills and still locate the uncovered street and the bus origin.

Study [Non-scaling SVG stroke](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/vector-effect). A fixed stroke can crowd tight paths under small viewports. It does not enlarge the logical hit area.

Check — Test at the narrowest layout with two adjacent selected cells and long labels.

## Regression notes

Preview the top right corner on an empty board. Only indices 2, 1 and 5 may change, with index 2 gaining two.

The [round ledger](../../reporting/mobile-rounds.csv) has 10 simulated checks for game ID `andolan`. Filter that column for outcomes. Verify physical touch and viewport fit separately.

Source payload 48,892 bytes. The release checksum is in [the catalog](../catalog.csv).
