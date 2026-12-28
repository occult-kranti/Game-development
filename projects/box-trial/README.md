# Box Trial

**Box Trial** · Action · Canvas / DOM · Gameslop 13

[Play](https://gameslop.occultkranti.com/play/box-trial) · [Source](index.html) · [All games](../) · [Reuse matrix](../../reuse/reuse-matrix.csv)

![Game cover](../../renders/covers/box-trial.webp)

## Player and goal

Action players who enjoy dashes and timing their defence. Chase the target pad across a training floor and counter five of eight shots as the volley speeds up.

## Release 13

The first pad is one dash away. Longer routes mark two landing points. An overhead timing strip shows the counter window. Perfect returns earn protection against one premature counter on a pad.

**First move**

Reflect five of eight shots to pass the trial. Dash to the striped pad. Counter on green.

**Try on a second run**

Time a perfect counter for a one-use shield.

## Design study

[Rollerdrome](https://store.steampowered.com/app/1294420/) by Roll7. A movement and combat loop makes positioning part of attack.

**Art experiment**

Lock perspective on the floor and place the timing mark above the avatar. Keep the pad border visible throughout the dash.

**Engineering experiment**

Invert project for touch coordinates before jumpTo. Verify a tap at all four projected floor corners and one beyond the reach limit. Compare with [transformation-matrix](https://github.com/chrvadala/transformation-matrix/blob/3017e9653bc7c60443c2d4b9eb36f63929da3450/src/inverse.js#L6-L20).

These proposals are separate from the shipped changes. [Evidence and method](../../reporting/iteration-13/).

## What to carry forward

[touch L383](index.html#L383), [jumpTo L358](index.html#L358), [project L417](index.html#L417), [handle L367](index.html#L367)

Invert the displayed floor transform before dashing, limit travel and accept a timed counter only inside the marked pad.

**Dependencies**

Supply floor and canvas coordinates, the selected projection, position, pad, cooldowns, shot timer and drawing context.

**Porting risk**

The parent pointer handler already converts display pixels to canvas units. Avoid scaling twice and preserve the strict distance below 63.

**New project idea**

Deflect incoming signals from a projected factory floor where each pad opens for a short window.

## Art direction and proposed changes

One floor, two cameras · [Preview](../../renders/covers/box-trial.webp) · [Related edition](../gesture/)

The following are design studies. Check the source and terms before adding a dependency.

### Scene

Derive every hazard stripe, floor vent and pad from the same world points in overhead and perspective views.

Study [transformation-matrix](https://github.com/chrvadala/transformation-matrix). Convert CSS pointer coordinates to the canvas grid first and reject a zero determinant before inversion.

Check — Round trip the floor centre at 320 by 220 and four pad extremes in both views, checking for less than half a logical pixel of drift.

### Surface

Use dark painted plates, exposed bolts and a warm centre on the active pad. Recess old pad markers.

Study [Industrial Expansion](https://kenney.nl/assets/pixel-platformer-industrial-expansion). Mixing 18 px units with the existing board can make blocked edges uneven. Treat these as scale studies.

Check — Place four rotated corner pieces around a bay and check every seam with a crate centred on it.

### Motion

Project the shot shadow using its true travel height. Flash a short counter ring at the confirmed block.

Study [W3C reduced motion for interactions](https://www.w3.org/WAI/WCAG22/Techniques/css/C39). CSS does not stop a Canvas animation loop. Feed the same preference into the renderer and keep an in-game toggle available.

Check — Enable reduced motion before opening the game. Turn it on again during play and verify that the same input sequence earns the same score without decorative camera movement.

### Test

Switch views during rehearsals. The same near-edge counter should have the same outcome under either projection.

Study [SAT.js](https://github.com/jriecken/sat-js). A sampled overlap can skip a fast crossing. SAT contact at the edge also differs from Box Trial’s strict centre distance below 63.

Check — Sweep five trajectories across each paddle tip at normal and powered speeds, logging the gap between the painted surface and each registered return.

## Regression notes

Round trip a nearby pad through both views. When 0.54 seconds remain, a distance of 62 qualifies for a counter and 63 does not.

The [round ledger](../../reporting/iteration-13/rounds.csv) has 10 simulated checks for game ID `box-trial`. Filter that column for outcomes. Verify physical touch and viewport fit separately.

Source payload 35,814 bytes. The release checksum is in [the catalog](../catalog.csv).
