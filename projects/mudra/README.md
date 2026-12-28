# Mudra Garden

**Mudra Garden** · Action · Canvas / DOM · Gameslop 12

[Play](https://gameslop.occultkranti.com/play/mudra) · [Source](index.html) · [All games](../) · [Reuse matrix](../../reuse/reuse-matrix.csv)

![Game cover](../../renders/covers/mudra.webp)

## Player and goal

People who like small logic puzzles, quiet garden scenes and no reaction timer. Use three poses to light the garden pavilions without a fourth flame putting a lantern out.

## What to carry forward

[init L314](index.html#L314), [handle L321](index.html#L321), [route setup L303](index.html#L303)

Build a reverse breadth first table from the three lamp goal. Sample states at an exact move distance and look up the next hint or a budget failure.

**Dependencies**

Port the route and queue construction immediately before init, all three spell vectors, modulo four arithmetic and the target key 333.

**Porting risk**

The map is built once from the spell set. Rebuild it if the goal or moves change and reject empty difficulty buckets.

**New project idea**

Design a three channel radio tuning puzzle with guaranteed shortest move counts and a single hint.

## Art direction and proposed changes

A pavilion at dusk · [Preview](../../renders/covers/mudra.webp) · [Level data](../../maps/layouts.json) · [Related edition](../gesture/)

The following are design studies. Check the source and terms before adding a dependency.

### Scene

Build one illuminated bay per lantern. Vary the roof finial, keep a fixed lintel and preserve a line of sight to all counters.

Study [The Met 453343 · jali](https://www.metmuseum.org/art/collection/search/453343). Document the specific period and attribution. Avoid implying that the source object belongs to every setting.

Check — Slide both shutters to the valid position with the shadow disabled. The solution stays identical.

### Surface

Let red lacquer and pond colour sit well below the three flame indicators. A fourth occurrence must read as an extinguished lamp.

Study [Kangra lotus study](https://openaccess-api.clevelandart.org/api/artworks/159746). Keep the work’s historical and devotional context with the reference. Do not transplant figures as decoration.

Check — Compare a filled silhouette and a veined pad. Both must have the same visible landing centre.

### Motion

Reflect a completed pose in the lantern state first. Delay pond ripples until after the counter changes.

Study [Hand pose library](https://docs.blender.org/manual/en/latest/animation/armatures/posing/editing/pose_library.html). Blending open and closed fingers can introduce a misleading intermediate sign. Avoid grading a transition frame.

Check — Test both hands as monochrome silhouettes. Verify that observers can distinguish all three gestures and that no hidden challenge card is revealed during the transition.

### Test

Review the wrap from three flames to zero under grayscale and reduced motion. Empty must never appear complete.

Study [Atlas Bleed](https://github.com/khrtz/atlas-bleed). This targets straight alpha. Confirm premultiplication order and still provide tile gutters.

Check — Place green and red neighbours on black and white backdrops and zoom through fractional scales.

## Regression notes

For every reachable nonterminal key apply its recorded hint. Verify the new key has distance one less. Exhaust the budget on an unsolved position.

The [round ledger](../../reporting/mobile-rounds.csv) has 10 simulated checks for game ID `mudra`. Filter that column for outcomes. Verify physical touch and viewport fit separately.

Source payload 31,317 bytes. The release checksum is in [the catalog](../catalog.csv).
