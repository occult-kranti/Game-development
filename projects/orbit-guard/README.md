# Orbit Guard · Solar Reserve

**Orbit Guard** · Action · Canvas / DOM · Gameslop 12

[Play](https://gameslop.occultkranti.com/play/orbit-guard) · [Source](index.html) · [All games](../) · [Reuse matrix](../../reuse/reuse-matrix.csv)

![Game cover](../../renders/covers/orbit-guard.webp)

## Player and goal

Arcade players who enjoy tracking moving targets and timing limited protection. Steer a shield through three meteor waves and bank a gold catch for an all-around pulse.

## What to carry forward

[aim L300](index.html#L300), [step L269](index.html#L269), [spend L268](index.html#L268)

Steer a shield with pointer angle and test incoming rocks inside a radial band. Gold pickups store one two second pulse that covers all angles.

**Dependencies**

Supply a square playfield, pointer bounds, shield angle, radial rock positions, wave counts and a bounded frame interval.

**Porting risk**

Keep the centre dead zone in display pixels and the collision band in simulation units. Large time steps can skip the entire band.

**New project idea**

Protect a tide pool by steering an inlet that admits selected drifting seeds.

## Art direction and proposed changes

Shield and reserve · [Preview](../../renders/covers/orbit-guard.webp)

The following are design studies. Check the source and terms before adding a dependency.

### Scene

Use two circles with different line weights for atmosphere and interception. Put the reserve indicator outside both.

Study [glslify](https://github.com/glslify/glslify). Each imported shader has its own license. Compiling modules does not make the code valid for every WebGL version.

Check — Rebuild twice from pinned inputs. Confirm matching tile dimensions, no unresolved include directives and no asset requests from the offline game.

### Surface

Render craters at the terminator. Give a gold catch a unique hollow centre unlike a solid meteor.

Study [Ashima WebGL Noise](https://github.com/ashima/webgl-noise). Textureless noise trades texture lookups for arithmetic. More octaves add work at every shaded pixel. Arbitrary time slices may jump when looped.

Check — Render two adjacent tiles and the first and last animation frames. Reject visible seams or loop jumps. Keep the reduced-motion frame still while moves continue.

### Motion

Keep a trail behind the shield. On a spent reserve expand one ring and clear it before the next impact.

Study [Kenney Particle Pack](https://kenney.nl/assets/particle-pack). The complete pack would waste space in these self-contained games. Test edge transparency and colour tinting before choosing individual frames.

Check — Inspect the sprites over black, white and a midtone. Reject fringe pixels or opaque corners. Confirm that the compressed game grows only by the selected frames.

### Test

At the angular wrap point, confirm no jump in shield width and no double pulse or stale gold token.

Study [WebGL disjoint timer queries](https://developer.mozilla.org/en-US/docs/Web/API/EXT_disjoint_timer_query). Browser support varies. A requestAnimationFrame interval describes visible scheduling and cannot isolate a single GPU pass.

Check — Check an unsupported device, a valid result and an invalidated sample. The game must keep rendering in all three cases and report a duration only for a valid completed query.

## Regression notes

At radius 170 place rocks on opposite sides of the angle wrap. A 0.51 radian separation should catch, while 0.53 should miss without a pulse.

The [round ledger](../../reporting/mobile-rounds.csv) has 10 simulated checks for game ID `orbit-guard`. Filter that column for outcomes. Verify physical touch and viewport fit separately.

Source payload 18,452 bytes. The release checksum is in [the catalog](../catalog.csv).
