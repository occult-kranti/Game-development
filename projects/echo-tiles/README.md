# Echo Tiles · Mirror Tide

**Echo Tiles** · Puzzle · Canvas / DOM · Gameslop 13

[Play](https://gameslop.occultkranti.com/play/echo-tiles) · [Source](index.html) · [All games](../) · [Reuse matrix](../../reuse/reuse-matrix.csv)

![Game cover](../../renders/covers/echo-tiles.webp)

## Player and goal

Memory players who want a choice of pace and a reason to take risks. Remember a growing underwater pattern, then gamble on recalling it backwards for double points.

## Release 13

Adapted the Dojo recall phase so the first creature tap begins forward input. Reverse shows its actual points, accepted taps colour a direction-aware trail, coral grows each dive and results remember clean dives, reversed dives and session best.

**First move**

Three lives to follow the reef’s light show. Watch, then tap the first creature that lit up.

**Try on a second run**

Play the sequence backwards for double points.

## Design study

[Crypt of the NecroDancer](https://store.steampowered.com/app/247080/) by Brace Yourself Games. Rhythm gives movement a repeatable temporal frame.

**Art experiment**

Keep a fixed underwater window. Use expanding outlines on separate tile shapes with no camera sway.

**Engineering experiment**

Tag each watch cycle with a generation number to cancel stale timers. Limit press to the response window. Compare with [Sinon fake timers](https://github.com/sinonjs/fake-timers/blob/0d19e225dae4fa86c51f63cd11726faf9c8720a0/README.md).

These proposals are separate from the shipped changes. [Evidence and method](../../reporting/iteration-13/).

## What to carry forward

[watch L301](index.html#L301), [choose L310](index.html#L310), [press L325](index.html#L325)

Present a timed sequence, then let the player choose forward recall or a reversed copy for double score.

**Dependencies**

Keep sequence, phase, cursor, lives and two timer handles together. Replace glow and show with application specific feedback.

**Porting risk**

Input is accepted only in the input phase. Cancel playback timers on interruption and reverse a copy to keep later rounds consistent.

**New project idea**

Teach crane signals where repeating a dispatch clears a shift and reversing it earns an extra contract.

## Art direction and proposed changes

Mirror water · [Preview](../../renders/covers/echo-tiles.webp)

The following are design studies. Check the source and terms before adding a dependency.

### Scene

Frame the four response pads with one continuous reef. Give each animal a different negative-space profile.

Study [Godot OceanFFT](https://github.com/tessarakkt/godot4-oceanfft). The project is a work in progress and needs compute support. Use a static frame for reduced motion.

Check — Loop the exported cycle and inspect the seam. Freeze it and confirm all five docks remain distinguishable.

### Surface

Use shell ribs against smooth skin. Clip slow caustics to the background and suppress them during playback.

Study [Procedural tileable shaders](https://github.com/tuxalin/procedural-tileable-shaders). Periodic position and periodic gradient both matter. Maintain the same repeat in all affected channels.

Check — Slide a two-tile strip across the screen and look for a lighting step at the join.

### Motion

Light the entire pad on each beat, including a neutral gap for repeated notes. Flip the direction badge before reverse input.

Study [W3C reduced motion for interactions](https://www.w3.org/WAI/WCAG22/Techniques/css/C39). CSS does not stop a Canvas animation loop. Feed the same preference into the renderer and keep an in-game toggle available.

Check — Enable reduced motion before opening the game. Turn it on again during play and verify that the same input sequence earns the same score without decorative camera movement.

### Test

Repeat a single animal twice at maximum speed. A silent observer must see two distinct prompts.

Study [Sinon fake timers](https://github.com/sinonjs/fake-timers). Simulated callback timing cannot establish that a device actually painted each frame, so compare the states with visual captures on slow hardware.

Check — Advance from watch start to 629, 630, 1170 and 1390 ms, expecting dark, lit, dark and lit states, then test that hiding the page cancels the next beat.

## Regression notes

Pause in the middle of a flash and resume. Replay three signs backwards and verify 60 points and an unchanged original sequence.

The [round ledger](../../reporting/iteration-13/rounds.csv) has 10 simulated checks for game ID `echo-tiles`. Filter that column for outcomes. Verify physical touch and viewport fit separately.

Source payload 21,825 bytes. The release checksum is in [the catalog](../catalog.csv).
