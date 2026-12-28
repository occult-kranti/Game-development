# Diya Lights · Petal Courts

**Diya Lights** · Puzzle · Canvas / DOM · Gameslop 13

[Play](https://gameslop.occultkranti.com/play/diya-lights) · [Source](index.html) · [All games](../) · [Reuse matrix](../../reuse/reuse-matrix.csv)

![Game cover](../../renders/covers/diya-lights.webp)

## Player and goal

Players who enjoy untimed spatial puzzles and short move challenges. Fill five courtyards with light by combining straight and diagonal flames.

## Release 13

Applied the ANDOLAN neighbourhood preview to each lamp. Focus shows gains and losses, the last tap leaves a petal ring and the first court highlights one opening move.

**First move**

Five dark courtyards need your lamps. Tap a lamp to flip it and its marked neighbours.

**Try on a second run**

Finish at par without Guide to win a gold petal.

## Design study

[Hexcells](https://store.steampowered.com/app/265890/) by Matthew Brown. A restrained logic grid supports careful deduction.

**Art experiment**

Use nested courtyard borders and sculpted petal shapes. Signal lamp states by silhouette and luminance.

**Engineering experiment**

Cache affected neighbours for each cell. Apply flip only when the selection is confirmed. Compare with [TinyColor](https://github.com/bgrins/TinyColor/blob/b49018c9f2dbca313d80d7a4dad25e26143cfe01/README.md#L442-L478).

These proposals are separate from the shipped changes. [Evidence and method](../../reporting/iteration-13/).

## What to carry forward

[affected L236](index.html#L236), [flip L242](index.html#L242), [begin L264](index.html#L264)

Build a solvable toggle field by starting lit and applying reversible moves. Each tile can affect orthogonal or diagonal neighbours.

**Dependencies**

Supply board width, a Boolean array, diagonal indices and stage definitions. Separate button construction from the random scramble.

**Porting risk**

The generation move count provides a known solution length. It does not establish an optimal path. Bound retries for new stage sizes.

**New project idea**

Create a greenhouse shade puzzle where diagonal and straight shutters redirect sunlight.

## Art direction and proposed changes

Petal logic · [Preview](../../renders/covers/diya-lights.webp)

The following are design studies. Check the source and terms before adding a dependency.

### Scene

Draw a border that turns at each court corner. Preserve an identical centre for every clickable bowl.

Study [Kangra lotus study](https://openaccess-api.clevelandart.org/api/artworks/159746). Keep the work’s historical and devotional context with the reference. Do not transplant figures as decoration.

Check — Compare a filled silhouette and a veined pad. Both must have the same visible landing centre.

### Surface

Engrave a straight cross or diagonal cross into the lip. Separate the oil highlight from flame emission.

Study [The Met 447421 · lamp element](https://www.metmuseum.org/art/collection/search/447421). The object is a fragment and cannot establish the full shape of every diya.

Check — Cover the flame. Lit and unlit frames must still share a stable base silhouette.

### Motion

Propagate one short change across the affected neighbours. Resolve the final pattern immediately for a second tap.

Study [D3 RGB interpolation](https://github.com/d3/d3-interpolate). Gamma adjustment alone does not ensure legible contrast, and a glow that persists through a dark interval can merge two repeated signals.

Check — Compare midpoint frames for gamma 1 and 2.2 and verify that repeated Echo flashes have a fully unlit gap and each unlit diya remains distinct.

### Test

Check opposite corners on every court. Count all affected lamps with bloom and colour removed.

Study [pixelmatch](https://github.com/mapbox/pixelmatch). An overall mismatch score can hide one missing digit. Test interaction state separately.

Check — Delete one status dot in a fixture. The dedicated crop must fail the comparison.

## Regression notes

Flip an edge tile twice and compare the complete board. Replay the recorded scramble on the starting board and expect every lamp lit.

The [round ledger](../../reporting/iteration-13/rounds.csv) has 10 simulated checks for game ID `diya-lights`. Filter that column for outcomes. Verify physical touch and viewport fit separately.

Source payload 21,146 bytes. The release checksum is in [the catalog](../catalog.csv).
