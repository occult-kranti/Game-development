# Yuga

**Yuga** · Strategy · Canvas / DOM · Gameslop 13

[Play](https://gameslop.occultkranti.com/play/yuga) · [Source](index.html) · [All games](../) · [Reuse matrix](../../reuse/reuse-matrix.csv)

![Game cover](../../renders/covers/yuga.webp)

## Player and goal

Turn-based strategy players who enjoy planning around a changing shared supply. Draft pairs of offerings and race three rival legends to light eight lamps before dawn.

## Release 13

Surya is highlighted and the first deal always contains the chosen guardian’s next pair. Copied bags preview affordable lights without consuming tokens. The next wick and best chain guide replay.

**First move**

Light eight lamps before three rival legends. Pick Surya to start with the sun element.

**Try on a second run**

Save a spare symbol to light two lamps in one turn.

## Design study

[Slay the Spire](https://store.steampowered.com/app/646570/) by Mega Crit. A deck changes through player choices.

**Art experiment**

Keep rival towers still at dusk. Move a gold glint only between the candidate and its socket.

**Engineering experiment**

Run give on a copied bag to preview the lamp delta. Never spend live tokens on hover. Compare with [Tween.js easing curves](https://github.com/tweenjs/tween.js/blob/main/src/Easing.ts).

These proposals are separate from the shipped changes. [Evidence and method](../../reporting/iteration-13/).

## What to carry forward

[give L353](index.html#L353), [bot L361](index.html#L361)

Evaluate a draft by trying each unclaimed token pair on a copy of the player bag. Completed lamps score most, with partial credit for the next two recipes.

**Dependencies**

Give the evaluator a player with id, bag and lit, the pair lookup, candidate cards and a random source for tie variation.

**Porting risk**

Copy the nested bag before trial scoring. The eight lamp limit and four token types are built into the recipe system.

**New project idea**

Draft parts for a greenhouse, rewarding finished irrigation lines and partial progress on the next bed.

## Art direction and proposed changes

Bronze at dusk · [Preview](../../renders/covers/yuga.webp) · [Palette](../../elements/tokens.json)

The following are design studies. Check the source and terms before adding a dependency.

### Scene

Step the four towers back from a quiet lake. Give each guardian a differently cut finial and leave the shared supply on a flat band.

Study [Courtyard HDRI](https://polyhaven.com/a/courtyard). An environment map does not establish the geographic location or replace contact shadows.

Check — Turn the probe a quarter turn. Check that the interactive flame remains brighter than the rim.

### Surface

Build a shallow bronze lip with one edge glint and an unlit soot crescent. Use eight separate flame sockets.

Study [The Met 447421 · lamp element](https://www.metmuseum.org/art/collection/search/447421). The object is a fragment and cannot establish the full shape of every diya.

Check — Cover the flame. Lit and unlit frames must still share a stable base silhouette.

### Motion

Move an offering to its matching partner, then ignite exactly one wick. For reduced motion swap the wick and raise the count together.

Study [Phaser bounded particle bursts](https://github.com/phaserjs/phaser/blob/master/src/gameobjects/particles/ParticleEmitter.js). The two caps have different meanings. Keep effects off the scoring path, use a separate visual random stream and replace bursts with a short static highlight in reduced motion.

Check — Trigger simultaneous eliminations and repeated lamp activations. Log peak active count, confirm it returns to zero, and compare the resulting score with effects disabled.

### Test

Cover colour. Identify the next picker, eighth lamp and unused blessing before committing a move.

Study [D3 Ease curves](https://github.com/d3/d3-ease). Overshoot can overlap adjacent text on small screens, so reserve space and use the final pose immediately for reduced motion.

Check — Sample start, maximum scale and settled frames at the narrowest layout, checking for collisions with the next card or lamp and for a stationary reduced-motion result.

## Regression notes

Supply enough tokens to complete two consecutive lamps. Confirm the simulation consumes both pairs and the real bag changes only after selection.

The [round ledger](../../reporting/iteration-13/rounds.csv) has 10 simulated checks for game ID `yuga`. Filter that column for outcomes. Verify physical touch and viewport fit separately.

Source payload 31,853 bytes. The release checksum is in [the catalog](../catalog.csv).
