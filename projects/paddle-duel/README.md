# Paddle Duel · Break Point

**Paddle Duel** · Sports · Canvas / DOM · Gameslop 12

[Play](https://gameslop.occultkranti.com/play/paddle-duel) · [Source](index.html) · [All games](../) · [Reuse matrix](../../reuse/reuse-matrix.csv)

![Game cover](../../renders/covers/paddle-duel.webp)

## Player and goal

Solo players and pairs sharing a keyboard or touchscreen. Build power through two returns and choose when to unleash a faster shot.

## What to carry forward

[grab L298](index.html#L298), [step L262](index.html#L262), [arm L253](index.html#L253), [grab override L372](index.html#L372)

Lock each pointer to a paddle, steer returns by hit position and bank two successful contacts for a stronger shot.

**Dependencies**

Supply court dimensions, paddle centres and half height, pointer map, ball velocities, charge and opponent mode. Include the later grab override for portrait.

**Porting risk**

The rotated court maps horizontal touch movement to simulation y. Clear pointer ownership on cancellation, focus loss and orientation changes.

**New project idea**

Make a cooperative relay where opposite platforms bounce a probe through moving targets.

## Art direction and proposed changes

Stored energy · [Preview](../../renders/covers/paddle-duel.webp)

The following are design studies. Check the source and terms before adding a dependency.

### Scene

Cut two channels into the side rails to show power. Keep the full travel corridor neutral and uninterrupted.

Study [High DPI Canvas](https://web.dev/articles/canvas-hidipi). More physical pixels increase clear and fill work approximately quadratically.

Check — Compare hit coordinates at 1, 1.5 and 2 DPR, then rotate the phone twice.

### Surface

Use a satin lacquer finish on paddles, matte centre line and a solid border on the moving ball.

Study [SeedForge](https://github.com/Crynspier/seedforge). Include the decoder, initialisation and memory in the comparison. Unique labels cannot be recovered from periodic noise.

Check — Compare bytes and first usable frame on a cold phone against the supplied 128 px bake.

### Motion

Fill a separate notch per valid return. Use a brief tapered streak only behind a powered shot.

Study [Drei Trail and useTrail](https://github.com/pmndrs/drei). Drei depends on React Three Fiber and meshline. A short Canvas point buffer is a lighter fit here. Frame-based spacing changes with refresh rate.

Check — Compare identical shots at 30, 60 and 120 Hz. The tip must coincide with the ball, no line may bridge a reset, and reduced motion should hide the trail.

### Test

At the fastest volley, trace the leading edge of the ball and distinguish one charge from two without hue.

Study [SAT.js](https://github.com/jriecken/sat-js). A sampled overlap can skip a fast crossing. SAT contact at the edge also differs from Box Trial’s strict centre distance below 63.

Check — Sweep five trajectories across each paddle tip at normal and powered speeds, logging the gap between the painted surface and each registered return.

## Regression notes

Drag two pointers across the divider in local mode. Neither should swap sides. Charge twice and verify the next armed return clears that charge.

The [round ledger](../../reporting/mobile-rounds.csv) has 10 simulated checks for game ID `paddle-duel`. Filter that column for outcomes. Verify physical touch and viewport fit separately.

Source payload 21,829 bytes. The release checksum is in [the catalog](../catalog.csv).
