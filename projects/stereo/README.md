# Neon Invaders

**Neon Invaders** · Arcade · Canvas / DOM · Gameslop 13

[Play](https://gameslop.occultkranti.com/play/stereo) · [Source](index.html) · [All games](../) · [Reuse matrix](../../reuse/reuse-matrix.csv)

![Game cover](../../renders/covers/stereo.webp)

## Player and goal

Arcade shooter fans who enjoy dodging patterns and timing a special attack. Cut through three shifting waves of neon drones with a fighter whose fifth hit charges a piercing missile.

## Release 13

A gold countdown marks the next shooter. Destroy it to cancel the volley and earn 80, or line up a three-drone missile for 150 extra. Straight shots gain arrowheads and trails.

**First move**

Clear three drone waves in 75 seconds. Drag under a drone. Your guns fire on their own.

**Try on a second run**

Stop the marked shooter before it fires.

## Design study

[Deep Rock Galactic: Survivor](https://store.steampowered.com/app/2321470/) by Funday Games. Automatic shooting frees attention for swarm movement.

**Art experiment**

Use dark negative space between formations. Draw incoming projectiles above fading trails with different tip shapes.

**Engineering experiment**

Use formation as the source of encounter positions. Pool burst particles independently of the hit counter. Compare with [Phaser bounded particle bursts](https://github.com/phaserjs/phaser/blob/master/src/gameobjects/particles/ParticleEmitter.js#L2287-L2377).

These proposals are separate from the shipped changes. [Evidence and method](../../reporting/iteration-13/).

## What to carry forward

[formation L339](index.html#L339), [burst L366](index.html#L366), [step L370](index.html#L370)

Build six columns of foes with armoured leaders in later waves. Animate formation offsets and charge a piercing missile after five hits.

**Dependencies**

Keep wave index, elapsed wave time, firing timers, ship and projectile lists, health, charge and a separate particle list.

**Porting risk**

Use the transition delay to clear projectiles before the next formation. Turning off particles must leave hit and charge accounting unchanged.

**New project idea**

Clear invasive spores drifting above a reef with a charged beam that also intercepts debris.

## Art direction and proposed changes

The fifth hit · [Preview](../../renders/covers/stereo.webp)

The following are design studies. Check the source and terms before adding a dependency.

### Scene

Set a dim skyline against the lit planet. Keep a clear dark corridor near the player and leave space above the highest wave.

Study [Slow Rush Games pixel-perfect rendering study](https://www.slowrush.dev/news/pixel-perfect-rendering/). The article describes a specific game and its tradeoffs. Sharp nearest-neighbour scaling alone can make fractional movement look uneven.

Check — Move a one-pixel line slowly across a 1.5× and a 2× view. Log visible jumps, softened edges and accidental changes in the simulation coordinate.

### Surface

Panel seams belong inside drones. Use a hard core, narrow rim and separate low-opacity halo on projectiles.

Study [potpack](https://github.com/mapbox/potpack). Mutates box positions and order. Packing does not extend border colours.

Check — Look up frames by stable ID and compare their pivots before and after repacking.

### Motion

On the fifth confirmed hit close the last notch, change the launcher profile and fire the piercing trail only on release.

Study [Phaser bounded particle bursts](https://github.com/phaserjs/phaser/blob/master/src/gameobjects/particles/ParticleEmitter.js). The two caps have different meanings. Keep effects off the scoring path, use a separate visual random stream and replace bursts with a short static highlight in reduced motion.

Check — Trigger simultaneous eliminations and repeated lamp activations. Log peak active count, confirm it returns to zero, and compare the resulting score with effects disabled.

### Test

Stack two drones over the planet. Count hostile shots and distinguish a charged missile from the background.

Study [RBush](https://github.com/mourner/rbush). Rebuilding the tree for moving targets may cost more than a short scan, and unordered candidates must preserve the original first-hit priority.

Check — Compare indexed and direct scans on identical frames at current and tenfold counts, requiring identical hit targets and recording rebuild plus query time.

## Regression notes

Generate waves one to three. Expect 18, 24 and 30 foes, with two hit leaders only after wave one. Compare scoring with and without bursts.

The [round ledger](../../reporting/iteration-13/rounds.csv) has 10 simulated checks for game ID `stereo`. Filter that column for outcomes. Verify physical touch and viewport fit separately.

Source payload 34,846 bytes. The release checksum is in [the catalog](../catalog.csv).
