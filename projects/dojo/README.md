# Earth Forge · The Four Schools

**Earth Forge · The Four Schools** · Action · Canvas / DOM · Gameslop 12

[Play](https://gameslop.occultkranti.com/play/dojo) · [Source](index.html) · [All games](../) · [Reuse matrix](../../reuse/reuse-matrix.csv)

![Game cover](../../renders/covers/dojo.webp)

## Player and goal

Players who enjoy memory tests with time to think. Study three moves, hide the cards and repeat the sequence to earn each school’s seal.

## What to carry forward

[deal L200](index.html#L200), [study L211](index.html#L211), [act L362](index.html#L362)

Build four lessons of three moves, hide them for recall and keep the current step on a miss while reducing lives.

**Dependencies**

Supply a lesson deck, move labels, level and step indices, phase, remaining lives and hint policy. Route feedback to the learner view.

**Porting risk**

The first two moves differ but the third may repeat. Limit guesses to the perform phase and preserve the deck on retry.

**New project idea**

Teach emergency hand signals with a study phase and a choice between extra hints and extra attempts.

## Art direction and proposed changes

Three poses from memory · [Preview](../../renders/covers/dojo.webp) · [Palette](../../elements/tokens.json) · [Related edition](../earth/)

The following are design studies. Check the source and terms before adding a dependency.

### Scene

Give every school a unique back wall and crest. Preserve identical card positions and intervals throughout.

Study [xatlas](https://github.com/jpcy/xatlas). Seam vertices require remapping colours, normals and the first UV set. Leave padding for smaller mip levels.

Check — Visualise chart IDs, confirm zero overlaps and inspect the darkest rail corners at half and quarter resolution.

### Surface

Use painted training screens, a linen sash and pale cards. Keep the face art distinct from the school emblems.

Study [MaterialCreator](https://github.com/Calla-Ji/materialcreator). The graph’s export, handedness and repeat period must be checked. Keep a single baked texture in the browser.

Check — Compare projected thread count at two scales with the existing loom crop, then suppress threads before they shimmer.

### Motion

Show the pose at its clearest instant. Turn all backs to the same opaque state and reset the actor to neutral.

Study [David Rosen on sparse procedural animation](https://www.gdcvault.com/play/1020583/Animation-Bootcamp-An-Indie-Approach). The session description establishes the approach. The proposed poses and timing are design choices for these games.

Check — Capture each attack at anticipation, contact and recovery. In a blind review, players should identify the intended move before the result appears.

### Test

Try repeated actions. No residual glow, mark, actor pose or shadow should disclose the hidden sequence.

Study [glTF Transform keyframe resampling](https://github.com/donmccurdy/glTF-Transform). The inspected branch skips cubic spline samplers. A smaller authoring file does not guarantee a smaller final sprite sheet.

Check — Compare channel key counts and file bytes, then sample every display frame around the reveal. Confirm the same hand silhouette and first visible frame.

## Regression notes

Miss the second move, then correct it. Check that the third move remains available and three successes advance exactly one lesson.

The [round ledger](../../reporting/mobile-rounds.csv) has 10 simulated checks for game ID `dojo`. Filter that column for outcomes. Verify physical touch and viewport fit separately.

Source payload 28,038 bytes. The release checksum is in [the catalog](../catalog.csv).
