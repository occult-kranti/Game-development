# Diya Lights · Petal Courts

**Diya Lights** · Puzzle · Canvas / DOM · Gameslop 12

[Play](https://gameslop.occultkranti.com/play/diya-lights) · [Source](index.html) · [All games](../) · [Reuse matrix](../../reuse/reuse-matrix.csv)

![Game cover](../../renders/covers/diya-lights.webp)

## Player and goal

Players who enjoy untimed spatial puzzles and short move challenges. Fill five courtyards with light by combining straight and diagonal flames.

## What to carry forward

[affected L223](index.html#L223), [flip L229](index.html#L229), [begin L238](index.html#L238)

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

The [round ledger](../../reporting/mobile-rounds.csv) has 10 simulated checks for game ID `diya-lights`. Filter that column for outcomes. Verify physical touch and viewport fit separately.

Source payload 19,753 bytes. The release checksum is in [the catalog](../catalog.csv).
