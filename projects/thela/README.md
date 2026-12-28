# The Last Local

**Thela Empire** · Simulation · SVG / DOM · Gameslop 13

[Play](https://gameslop.occultkranti.com/play/thela) · [Source](index.html) · [All games](../) · [Reuse matrix](../../reuse/reuse-matrix.csv)

![Game cover](../../renders/covers/thela.webp)

## Player and goal

People who enjoy quick restaurant sims without a real-time clock. Serve a railway platform in nine beats by choosing between front-of-line tips and double batches.

## Release 13

The illustrated train moves one stop per cooking beat. Corrected hot dish previews to show actual available sales, tracked doubles and front tips, and added a final service breakdown and personal best.

**First move**

Earn 51 by the last train to keep your stall. Cook the first order for a tip.

**Try on a second run**

Repeat a hot dish when two customers want it.

## Design study

[Overcooked! 2](https://store.steampowered.com/app/728880/) by Ghost Town Games Ltd., Team17. A kitchen makes time pressure tangible.

**Art experiment**

Anchor the customer on the left and griddle on the right. Keep steam below the readable queue.

**Engineering experiment**

Render works eligibility separately from batch execution and animate the tip only on earn. Compare with [Phaser scene timelines](https://github.com/phaserjs/phaser/blob/master/src/time/Timeline.js#L45-L118).

These proposals are separate from the shipped changes. [Evidence and method](../../reporting/iteration-13/).

## What to carry forward

[works L112](index.html#L112), [batch L123](index.html#L123), [earn L124](index.html#L124)

Search the first four orders for a winning sequence, then preview exact proceeds including front tips and hot batches.

**Dependencies**

Lift works out of init. Supply the queue, previous dish, turns remaining and score, with earn reading the same service rules.

**Porting risk**

The search assumes at most five points per order. Change its pruning bound alongside any new tip rule and cap generation attempts.

**New project idea**

Schedule ferry boarding where grouping adjacent passenger types earns priority bonuses.

## Art direction and proposed changes

Steam at the platform · [Preview](../../renders/covers/thela.webp) · [Editable scene](../../assets/scenes/thela.svg)

The following are design studies. Check the source and terms before adding a dependency.

### Scene

Use a high canopy, pole spacing and a distant train band to suggest depth. Keep the front customer aligned with the serving edge.

Study [Modular Buildings](https://kenney.nl/assets/modular-buildings). An asset kit cannot supply the correct regional building language on its own.

Check — Compare a single repeated skyline with one containing a water tank, awning and station clock at distinct intervals.

### Surface

Carry blue enamel around the cart, brushed steel around the kettle and a clean paper silhouette behind each order.

Study [Food Kit](https://kenney.nl/assets/food-kit). The listing does not guarantee specific dishes. Use the kit for volume and spacing only.

Check — Show the three orders as outlines to a local player and record which pair is confused.

### Motion

Collapse a steam curl when handing over a batch. Advance the queue by exactly the number served.

Study [Three.js world-space prop handoff](https://github.com/mrdoob/three.js/blob/dev/src/core/Object3D.js). Use uniformly scaled attachment parents. Put any squash on the visual child so the handoff keeps its orientation.

Check — Step across the release one frame at a time. Tray position should jump by less than one display pixel and a single delivery should pay once.

### Test

Freeze the busiest beat. Count both servings and read the front tip even with steam disabled.

Study [HarfBuzz](https://github.com/harfbuzz/harfbuzz). Atlas lookup by code point breaks clusters. Match font, direction and language for the whole run.

Check — Check vowel marks, conjuncts and punctuation on the actual three Hindi story titles.

## Regression notes

With two identical front orders and a hot griddle, expect two sales and ten points. A cold griddle should sell just one for five.

The [round ledger](../../reporting/iteration-13/rounds.csv) has 10 simulated checks for game ID `thela`. Filter that column for outcomes. Verify physical touch and viewport fit separately.

Source payload 38,483 bytes. The release checksum is in [the catalog](../catalog.csv).
