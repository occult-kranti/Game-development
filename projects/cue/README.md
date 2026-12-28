# Cue Circuit

**Cue Circuit** · Sports · Canvas / DOM · Gameslop 12

[Play](https://gameslop.occultkranti.com/play/cue) · [Source](index.html) · [All games](../) · [Reuse matrix](../../reuse/reuse-matrix.csv)

![Game cover](../../renders/covers/cue.webp)

## Player and goal

Trick-shot fans and puzzle players who like to solve routes by sight. A single cue ball links glowing checkpoints and banks around electric bumpers across five neon tables.

## What to carry forward

[move L261](index.html#L261), [forecast L279](index.html#L279)

Use the same reflected motion calculation for a projected dotted path and the live ball. Truncate the guide after its first rebound plus 190 distance units.

**Dependencies**

Supply an independent particle record, bounds, bumper circles, ball radius, launch angle and power. Replace ring and circle with preview samples.

**Porting risk**

Keep forecast and shot speeds and integration intervals aligned. Preview on a copy so planning cannot move the live ball.

**New project idea**

Plan magnetic cargo launches around circular deflectors before committing a limited fuel charge.

## Art direction and proposed changes

Glass and current · [Preview](../../renders/covers/cue.webp) · [Level data](../../maps/layouts.json) · [Palette](../../elements/tokens.json)

The following are design studies. Check the source and terms before adding a dependency.

### Scene

Cut a cabinet recess around each true rail. Give numbered checkpoints hollow centres and bumpers a solid bevel.

Study [High DPI Canvas](https://web.dev/articles/canvas-hidipi). More physical pixels increase clear and fill work approximately quadratically.

Check — Compare hit coordinates at 1, 1.5 and 2 DPR, then rotate the phone twice.

### Surface

Use low-contrast hexagonal glass and short reflections that stop at the rail. Reserve the brightest edge for the next gate.

Study [msdf-atlas-gen](https://github.com/Chlumsky/msdf-atlas-gen). A glyph atlas does not handle linguistic shaping, text selection or font rights.

Check — Inspect baseline, advances and sharp corners through the smallest and largest score displays.

### Motion

Pulse once on the verified crossing, fade the previous number to a tick and clip the moving trail at collision.

Study [Drei Trail and useTrail](https://github.com/pmndrs/drei). Drei depends on React Three Fiber and meshline. A short Canvas point buffer is a lighter fit here. Frame-based spacing changes with refresh rate.

Check — Compare identical shots at 30, 60 and 120 Hz. The tip must coincide with the ball, no line may bridge a reset, and reduced motion should hide the trail.

### Test

Bank into a checkpoint near a bumper. Neither its glow nor an old trail may look like a live target.

Study [Glenn Fiedler on fixed simulation steps](https://gafferongames.com/post/fix_your_timestep/). Interpolation adds visual latency. Unbounded catch-up after an inactive tab can overwhelm the next frame.

Check — Replay a fixed break at 30, 60 and 120 Hz. Compare pocket order and stroke count, then hide and restore the tab without advancing a full turn. Check the timing bead against its scoring arc immediately after a pause.

## Regression notes

Aim directly into a bumper. Compare the first reflected sample with a live simulation at 1 over 240 second steps, then check the original particle stayed put.

The [round ledger](../../reporting/mobile-rounds.csv) has 10 simulated checks for game ID `cue`. Filter that column for outcomes. Verify physical touch and viewport fit separately.

Source payload 30,335 bytes. The release checksum is in [the catalog](../catalog.csv).
