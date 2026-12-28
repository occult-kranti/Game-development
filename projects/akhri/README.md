# Akhri Yudh

**Akhri Yudh** · Action · Canvas / DOM · Gameslop 13

[Play](https://gameslop.occultkranti.com/play/akhri) · [Source](index.html) · [All games](../) · [Reuse matrix](../../reuse/reuse-matrix.csv)

![Game cover](../../renders/covers/akhri.webp)

## Player and goal

Players who enjoy readable combat, resource puzzles and short tactical duels. A nine-exchange duel lets you see your opponent’s next two moves before committing your own.

## Release 13

A default Flame duel shows Guard against Cut, with arena selection tucked away. Blocking Cut or Heavy charges one immediate four-damage riposte. A rival Guard can still reflect it. Slash feedback and best victory length track progress.

**First move**

Nine exchanges left to settle the duel. Guard the opening Cut.

**Try on a second run**

Follow a block with a Strike unless they Guard.

## Design study

[Into the Breach](https://store.steampowered.com/app/590380/) by Subset Games. Short tactical turns ask players to reason about enemy threats.

**Art experiment**

A fixed duel profile separates the current and future move by size and depth. Use distinct stance silhouettes.

**Engineering experiment**

Build a two-slot intent strip from plan. Keep play as the sole resolver so its readout cannot reroll during selection. Compare with [Sinon fake timers](https://github.com/sinonjs/fake-timers/blob/0d19e225dae4fa86c51f63cd11726faf9c8720a0/README.md).

These proposals are separate from the shipped changes. [Evidence and method](../../reporting/iteration-13/).

## What to carry forward

[plan L205](index.html#L205), [play L414](index.html#L414)

Generate a nine exchange rival schedule and resolve both moves together, including stamina, healing, reflection and one elemental burst.

**Dependencies**

Pass enemy definitions, queue position, health caps, energy, element and spent state. Replace disabled button checks with explicit move eligibility.

**Porting risk**

Preserve healing before incoming damage and the separate simultaneous knockout result. Do not let retries silently change the opponent schedule.

**New project idea**

Build a debate duel where a rebuttal reflects an accusation and recovery restores composure.

## Art direction and proposed changes

Nine exchanges · [Preview](../../renders/covers/akhri.webp) · [Palette](../../elements/tokens.json)

The following are design studies. Check the source and terms before adding a dependency.

### Scene

Hold one clear strip between combatants. Stagger shrine pillars so they cannot meet a weapon tip at full reach.

Study [Three.js skin binding](https://github.com/mrdoob/three.js/blob/dev/src/objects/SkinnedMesh.js). Normalization cannot fix a wrong bone index or mismatched rest pose. Avoid shipping a complete 3D scene to display a small static portrait.

Check — Compare the bind pose and two extreme arm angles. Check that the bracer stays rigid and the upper arm neither collapses nor pulls the chest mesh with it.

### Surface

Duller linen for the body, exposed brass along weapon edges and a lower-value stone plinth behind.

Study [MaterialCreator](https://github.com/Calla-Ji/materialcreator). The graph’s export, handedness and repeat period must be checked. Keep a single baked texture in the browser.

Check — Compare projected thread count at two scales with the existing loom crop, then suppress threads before they shimmer.

### Motion

Use anticipation, a crisp contact and a recovery pose. Delay dust until contact. Keep both intent markers stationary.

Study [David Rosen on sparse procedural animation](https://www.gdcvault.com/play/1020583/Animation-Bootcamp-An-Indie-Approach). The session description establishes the approach. The proposed poses and timing are design choices for these games.

Check — Capture each attack at anticipation, contact and recovery. In a blind review, players should identify the intended move before the result appears.

### Test

Pause at the shortest wind-up and read both future moves without mistaking the older effect for a tell.

Study [glTF Transform keyframe resampling](https://github.com/donmccurdy/glTF-Transform). The inspected branch skips cubic spline samplers. A smaller authoring file does not guarantee a smaller final sprite sheet.

Check — Compare channel key counts and file bytes, then sample every display frame around the reveal. Confirm the same hand silhouette and first visible frame.

## Regression notes

Set both actors to lethal range and resolve a shared knockout. Replay the same queue and verify the opening move remains Cut.

The [round ledger](../../reporting/iteration-13/rounds.csv) has 10 simulated checks for game ID `akhri`. Filter that column for outcomes. Verify physical touch and viewport fit separately.

Source payload 32,697 bytes. The release checksum is in [the catalog](../catalog.csv).
