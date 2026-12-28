# Ctrl + Alt + Detention

**Ctrl + Alt + Detention** · Arcade · Canvas / DOM · Gameslop 12

[Play](https://gameslop.occultkranti.com/play/detention) · [Source](index.html) · [All games](../) · [Reuse matrix](../../reuse/reuse-matrix.csv)

![Game cover](../../renders/covers/detention.webp)

## Player and goal

Players who like skill shots and choosing when to cash out. Score paper tricks in a classroom where the hardest decision is when to bank the streak.

## What to carry forward

[toss L321](index.html#L321), [target L339](index.html#L339), [resolve L345](index.html#L345), [bank L313](index.html#L313)

Record the aim and tool at launch, sample moving destinations on arrival and accumulate unbanked rewards that the player can secure separately.

**Dependencies**

Pass projectile travel times, target curves, clock, reduced motion rate, streak, stash, reload and observer phase.

**Porting risk**

Use the same target clock for drawing and scoring. A catch during flight clears the pending projectile and stash before resolution.

**New project idea**

Throw parcels onto moving river barges and decide when to cash out a delivery streak.

## Art direction and proposed changes

A classroom trick · [Preview](../../renders/covers/detention.webp)

The following are design studies. Check the source and terms before adding a dependency.

### Scene

Frame the board with a shaded window reveal. Align desks to the throw direction and reserve a clear strip around the teacher’s gaze.

Study [Bézier.js](https://github.com/Pomax/bezierjs). Equal parameter steps can have unequal screen spacing. Detention uses a sine arc, so sample the actual shot for any hit marker.

Check — Compare the ribbon with the real shot at quarter intervals and require both tips to land on the same impact pixel in normal and reduced motion.

### Surface

Use chalk dust on the board, wood grain on the desk edge and only one contrasting crease on the paper.

Study [Wood Table Worn](https://polyhaven.com/a/wood_table_worn). A repeated knot can identify a shuffled card location or look like a target. Restrict knots to the perimeter.

Check — Check two adjacent desks at play size for conspicuously cloned wear.

### Motion

Let the teacher shift weight before a glance. Rotate paper about its fold and stop the cast shadow when the trick resolves.

Study [Phaser sprite tag importer](https://github.com/phaserjs/phaser/blob/master/src/animations/AnimationManager.js). Trimmed frames require consistent registration. The source describes a specific Aseprite export setup and does not establish a licence for the editor.

Check — Scrub the turn range against a fixed chalkboard reference. The supporting foot must stay anchored and the first watching frame must match the catch rule.

### Test

At the last safe bank, verify the teacher cue stays visible above the streak text at narrow width.

Study [ozz-animation two-bone IK](https://github.com/guillaumeblanc/ozz-animation). The solver is C++. Use it during asset preparation or implement the geometry independently. A target crossing the pole direction can make the elbow flip.

Check — Sweep the target across the screen and just beyond reach. The elbow should remain on the intended side and the wrist should approach its reach limit smoothly.

## Regression notes

Launch at a moving bin and change tools midflight. The original multiplier must apply. Bank twice and check that the second action adds zero.

The [round ledger](../../reporting/mobile-rounds.csv) has 10 simulated checks for game ID `detention`. Filter that column for outcomes. Verify physical touch and viewport fit separately.

Source payload 34,242 bytes. The release checksum is in [the catalog](../catalog.csv).
