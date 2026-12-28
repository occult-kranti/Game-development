# Kat Gaya

**Kat Gaya** · Racing · Canvas / DOM · Gameslop 12

[Play](https://gameslop.occultkranti.com/play/kat) · [Source](index.html) · [All games](../) · [Reuse matrix](../../reuse/reuse-matrix.csv)

![Game cover](../../renders/covers/kat.webp)

## Player and goal

Players who enjoy lane racing, dry humour and short score runs. Race an auto through three Indian cities where a longer clean streak makes each yellow ticket more valuable.

## What to carry forward

[handle L312](index.html#L312), [step L321](index.html#L321)

Generate three lane traffic with one lane clear of cars in each new batch. A timed horn removes cars from the target lane while preserving tickets.

**Dependencies**

Supply lane positions, current and desired positions, traffic records, city speed, horn cooldown, clock and random number functions.

**Porting risk**

An open lane per batch does not guarantee a reachable route through overlapping batches. Recheck speed and spacing when changing difficulty.

**New project idea**

Guide a storm rescue truck through flooded lanes while keeping passenger pickups intact.

## Art direction and proposed changes

Three wet cities · [Preview](../../renders/covers/kat.webp)

The following are design studies. Check the source and terms before adding a dependency.

### Scene

Build a skyline, a mid-distance shop row and a road layer. Anchor streetlights to the road projection and give each district a distinct horizon.

Study [LowPoly Cars](https://opengameart.org/content/lowpoly-cars). No rickshaw model is established by this listing. Keep the player vehicle and Indian street identity bespoke.

Check — Compare obstacle overlap against the logical lane centre for the widest silhouette.

### Surface

Use broken reflections under lamps. Replace fine asphalt with grouped patches near the horizon. Keep yellow exclusive to the ticket region where possible.

Study [Asphalt Damage Set 001](https://ambientcg.com/view?id=AsphaltDamageSet001). In a dodge game a pothole appears actionable. Keep it outside drivable lanes unless it has rules.

Check — Show a one-second frame and ask testers to mark actual hazards. Remove false positives.

### Motion

Tie wheel motion and streak length to actual speed. Interrupt the spray inside pickup and collision outlines.

Study [tilekiln](https://github.com/godofecht/tilekiln). A continuous field alone cannot place believable street landmarks or align dashed paint.

Check — Generate adjacent chunks in opposite orders. Compare their common edge and scroll through the join.

### Test

Replay the densest traffic with reflections on and off. Confirm identical ticket pickup frames and readable lane edges.

Study [W3C reduced motion for interactions](https://www.w3.org/WAI/WCAG22/Techniques/css/C39). CSS does not stop a Canvas animation loop. Feed the same preference into the renderer and keep an in-game toggle available.

Check — Enable reduced motion before opening the game. Turn it on again during play and verify that the same input sequence earns the same score without decorative camera movement.

## Regression notes

Activate the horn with a ticket and cars in different lanes. Keep the ticket and adjacent car, remove the eligible car and block immediate repeat use.

The [round ledger](../../reporting/mobile-rounds.csv) has 10 simulated checks for game ID `kat`. Filter that column for outcomes. Verify physical touch and viewport fit separately.

Source payload 30,469 bytes. The release checksum is in [the catalog](../catalog.csv).
