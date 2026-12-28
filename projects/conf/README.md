# Confluence

**Confluence** · Action · Canvas / DOM · Gameslop 13

[Play](https://gameslop.occultkranti.com/play/conf) · [Source](index.html) · [All games](../) · [Reuse matrix](../../reuse/reuse-matrix.csv)

![Game cover](../../renders/covers/conf.webp)

## Player and goal

Players who like short team tactics, movement and area control. Command a four-person crew in a mountain contest where the team with more people on the summit scores.

## Release 13

Take summit starts and steers directly to the centre. Occupancy dots and a charge ring show progress. A three-second uncontested lead with the captain inside grants a temporary shield once per hold. The summary compares continuous holds.

**First move**

Outnumber orange on the summit for 15 seconds. Tap Take summit to run into the gold ring.

**Try on a second run**

Stay ahead in the ring for 3 seconds to earn a shield.

## Design study

[Brawlhalla](https://store.steampowered.com/app/291550/) by Blue Mammoth Games. Multiplayer platform combat turns positioning into pressure.

**Art experiment**

Anchor a wide mountain profile around the summit ring. Offset allied markers so crowd size remains countable.

**Engineering experiment**

Derive ring occupation once per pulse. Dispatch cast separately so crowd animations cannot add occupants. Compare with [SAT.js](https://github.com/jriecken/sat-js/blob/20e612681d1f9eabc9ea34dc98c4d27f985ffec6/README.md).

These proposals are separate from the shipped changes. [Evidence and method](../../reporting/iteration-13/).

## What to carry forward

[pulse L249](index.html#L249), [cast L262](index.html#L262)

Push enemies radially away from the acting character and temporarily interrupt their movement. A separate team rally protects against the rival pulse.

**Dependencies**

Pass the crew, acting member, team assignments, distance helper, shimmer timer, cooldowns and a list of visual effects.

**Porting risk**

The current implementation distinguishes the player by object identity and protects team zero. Make those roles explicit before adding teams.

**New project idea**

Design an ice rink contest where crews hold a marked circle using timed gusts and group bracing.

## Art direction and proposed changes

Who holds the summit · [Preview](../../renders/covers/conf.webp) · [Level data](../../maps/layouts.json) · [Palette](../../elements/tokens.json)

The following are design studies. Check the source and terms before adding a dependency.

### Scene

Step the ridge silhouette down behind the scoring rim. Give each ascent a readable break in the rock.

Study [Terrain3D](https://github.com/TokisanGames/Terrain3D). The native extension needs a compatible Godot build. A heightfield alone cannot model an overhanging arch.

Check — Fly all ten centres at maximum speed and inspect each distance transition for moving ridges or hidden gates.

### Surface

Use larger strata on near cliffs and quieter distant rock. Team crests and a bright outer rim separate bodies when clustered.

Study [Volcanic Rock Tiles](https://polyhaven.com/a/volcanic_rock_tiles). Cut floor joints can look like gaps in an intact walkable deck.

Check — At a crowded gate, compare perceived route width with basalt joints enabled and disabled.

### Motion

Plant the leading foot at elevation changes. The occupancy ring updates with simulation membership before dust settles.

Study [The Orange Duck on foot locking](https://theorangeduck.com/page/inverse-kinematics-foot-locking). A velocity threshold can mislabel deliberate slides. Review contact intervals manually, especially at a pause or change of direction.

Check — Overlay a dot on the planted toe. At game resolution the foot should stay within one pixel of the dot until the release frame.

### Test

With tied control, count both teams on the crest even where bodies overlap the far ridge.

Study [Image decode scheduling](https://developer.mozilla.org/en-US/docs/Web/API/HTMLImageElement/decode). A late promise can refer to a previous match. Use a scene token and leave the working fallback on error.

Check — Rapidly restart during a delayed image load. Check that one current plate refreshes and no gameplay input is replayed.

## Regression notes

Place enemies at the actor centre and 175 and 176 units away. Only the 175 unit target should receive the player impulse.

The [round ledger](../../reporting/iteration-13/rounds.csv) has 10 simulated checks for game ID `conf`. Filter that column for outcomes. Verify physical touch and viewport fit separately.

Source payload 49,404 bytes. The release checksum is in [the catalog](../catalog.csv).
