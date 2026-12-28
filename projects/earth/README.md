# Earth Forge

**Earth Forge** · Action · Canvas / DOM · Gameslop 13

[Play](https://gameslop.occultkranti.com/play/earth) · [Source](index.html) · [All games](../) · [Reuse matrix](../../reuse/reuse-matrix.csv)

![Game cover](../../renders/covers/earth.webp)

## Player and goal

Action strategy fans who like to switch lanes and time abilities. Lead three stone riders across lava bridges in a four-on-four siege.

## Release 13

The selected bridge now faces the first attack. A shrinking attack bar, highlighted lane and Tide prompt teach a final-second shield that counters for one hit and refreshes Gale. Results track best counters.

**First move**

Breach the orange gate five times. Start, then tap Tide as the orange bar runs out.

**Try on a second run**

Counter with Tide, then use your refreshed Gale.

## Design study

[Monster Train](https://store.steampowered.com/app/1102190/) by Shiny Shoe. Defending several battlefields forces prioritization.

**Art experiment**

Stack the three bridges vertically against dark rock. Reserve hot lava orange for immediate danger.

**Engineering experiment**

Cache bridge art separately. Let hit resolve a lane in board units before cast commits its effect. Compare with [LDtk](https://ldtk.io/docs/general/intgrid-layers/).

These proposals are separate from the shipped changes. [Evidence and method](../../reporting/iteration-13/).

## What to carry forward

[hit L255](index.html#L255), [cast L261](index.html#L261), [action L275](index.html#L275)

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

The [round ledger](../../reporting/iteration-13/rounds.csv) has 10 simulated checks for game ID `earth`. Filter that column for outcomes. Verify physical touch and viewport fit separately.

Source payload 50,737 bytes. The release checksum is in [the catalog](../catalog.csv).
