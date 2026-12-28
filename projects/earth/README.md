# Earth Forge

**Earth Forge** · Action · Canvas / DOM · Gameslop 12

[Play](https://gameslop.occultkranti.com/play/earth) · [Source](index.html) · [All games](../) · [Reuse matrix](../../reuse/reuse-matrix.csv)

![Game cover](../../renders/covers/earth.webp)

## Player and goal

Action strategy fans who like to switch lanes and time abilities. Lead three stone riders across lava bridges in a four-on-four siege.

## What to carry forward

[hit L252](index.html#L252), [cast L258](index.html#L258), [action L272](index.html#L272)

Resolve opposing riders on a bridge with a shove, a shield that can revive a fallen rider or a gap closing rush.

**Dependencies**

Carry an array of units indexed by lane and team, the unit constructor, spell data, chosen lane, cooldowns and respawn clocks. Return shock events to the renderer.

**Porting risk**

Keep action checks ahead of cast. Calling cast directly bypasses cooldown and lane respawn restrictions.

**New project idea**

Dispatch canal crews that push obstructions aside or restore a damaged boat on a competing route.

## Art direction and proposed changes

Hot ground, cool riders · [Preview](../../renders/covers/earth.webp) · [Level data](../../maps/layouts.json) · [Palette](../../elements/tokens.json)

The following are design studies. Check the source and terms before adding a dependency.

### Scene

Cut an overhang into each basalt causeway, its playable top defined by one uninterrupted cool rim. Give each gate a high lintel.

Study [Volcanic Rock Tiles](https://polyhaven.com/a/volcanic_rock_tiles). Cut floor joints can look like gaps in an intact walkable deck.

Check — At a crowded gate, compare perceived route width with basalt joints enabled and disabled.

### Surface

Sample fractured rock on the sidewalls. Keep the top quiet. Let lava light only the undersides of ledges.

Study [MapSynth](https://github.com/xirtus/Mapsynth). The built-in rectangular bonds can lose every stone. An exported tile has a fixed pixel count.

Check — Run the included survey and inspect ID occupancy before selecting any wall.

### Motion

A rider plants, leans and releases. Animate emissive flow under the lane and remove sparks before the next telegraph.

Study [Three.Quarks](https://github.com/Alchemist0823/three.quarks). Batching reduces submission overhead but overlapping transparent sprites still shade the same pixels. Linked examples and included third-party textures need separate rights checks.

Check — Run repeated bursts for a minute. Live particles must return to baseline after emission stops. In reduced motion, retain the beat and collision cues without bursts.

### Test

With all eight actors concentrated near one bridge, identify team, facing and legal landing without particles.

Study [Image decode scheduling](https://developer.mozilla.org/en-US/docs/Web/API/HTMLImageElement/decode). A late promise can refer to a previous match. Use a scene token and leave the working fallback on error.

Check — Rapidly restart during a delayed image load. Check that one current plate refreshes and no gameplay input is replayed.

## Regression notes

Shield a rider, apply a hit and verify both position and health stay fixed. Revive a fallen rider and check the three second shield.

The [round ledger](../../reporting/mobile-rounds.csv) has 10 simulated checks for game ID `earth`. Filter that column for outcomes. Verify physical touch and viewport fit separately.

Source payload 48,827 bytes. The release checksum is in [the catalog](../catalog.csv).
