# Two Bats Left

**Jaanta Hai Kya** · Trivia · SVG / DOM · Gameslop 13

[Play](https://gameslop.occultkranti.com/play/jhk) · [Source](index.html) · [All games](../) · [Reuse matrix](../../reuse/reuse-matrix.csv)

![Game cover](../../renders/covers/jhk.webp)

## Player and goal

Cricket fans and casual players learning shot selection. Chase 20 off six deliveries while each shot can only be used once per bat.

## Release 13

Added a live SVG chase board and flight curves for unspent shots, an opening batting lesson, an early bat change warning, and a final sixes count and session best. Enforced spent shots and one replacement in the rule handler.

**First move**

Twenty runs. Six balls. Two bats. Pick a shot away from the marked fielder.

**Try on a second run**

Switch bats just in time to reuse your best shot.

## Design study

[Cricket 24](https://store.steampowered.com/app/2358260/) by Big Ant Studios. A dedicated cricket simulation supplies a familiar sport vocabulary.

**Art experiment**

Crop to a near crease and a small field fan. Use numbered gaps on the arc and keep the six delivery marks visible.

**Engineering experiment**

Compute the field preview with outcome. Remove each shot through act only after commitment and expose a disabled state. Compare with [D3 Shape · arc](https://github.com/d3/d3-shape/blob/48978638595cf677f6e6c0bdf195e132568fca58/src/arc.js#L88-L113).

These proposals are separate from the shipped changes. [Evidence and method](../../reporting/iteration-13/).

## What to carry forward

[init L111](index.html#L111), [outcome L112](index.html#L112), [act L119](index.html#L119)

Pair each delivery with a different guarded shot. Score the response and remove that shot from the available set until a single reset.

**Dependencies**

Supply four shot indices, current delivery and fielder, spent choices, spare bat flag, wickets and runs.

**Porting risk**

Keep the mixed result type explicit. The wicket result is a string and must never enter numeric addition. Shot availability is enforced by the buttons.

**New project idea**

Route four specialist rescue crews to changing emergencies before a single shift rotation.

## Art direction and proposed changes

Six deliveries · [Preview](../../renders/covers/jhk.webp) · [Editable scene](../../assets/scenes/jhk.svg)

The following are design studies. Check the source and terms before adding a dependency.

### Scene

Frame the batting crease with parallel chalk edges, wicket shadows and a muted stand. Place the two bat slots away from the pitch.

Study [Sports Pack](https://kenney.nl/assets/sports-pack). The listing does not establish cricket coverage. A generic field cannot set a crease or wicket location.

Check — At half scale check whether a fielder can be confused with a player-owned shot marker.

### Surface

Give willow a longitudinal grain, wrap handles in short bands and use a red seam on the ball for rotation.

Study [msdf-atlas-gen](https://github.com/Chlumsky/msdf-atlas-gen). A glyph atlas does not handle linguistic shaping, text selection or font rights.

Check — Inspect baseline, advances and sharp corners through the smallest and largest score displays.

### Motion

Cue the delivery, hold one clear contact pose and scratch out the spent shot on the correct bat only.

Study [David Rosen on sparse procedural animation](https://www.gdcvault.com/play/1020583/Animation-Bootcamp-An-Indie-Approach). The session description establishes the approach. The proposed poses and timing are design choices for these games.

Check — Capture each attack at anticipation, contact and recovery. In a blind review, players should identify the intended move before the result appears.

### Test

After switching bats midway, compare disabled shots, runs to target and balls left against the actual game state.

Study [TinyColor](https://github.com/bgrins/TinyColor). Flatten transparency against the local background before measuring. A single palette sample cannot capture textured extremes.

Check — Sample beneath each label at the lightest and darkest paper patches. Aim for 4.5 to 1 for small text and keep a visible cue beyond colour.

## Regression notes

For a matching and unguarded choice expect six runs. Pick the fielder next, expect one wicket, then verify a bat change restores all shots only once.

The [round ledger](../../reporting/iteration-13/rounds.csv) has 10 simulated checks for game ID `jhk`. Filter that column for outcomes. Verify physical touch and viewport fit separately.

Source payload 33,451 bytes. The release checksum is in [the catalog](../catalog.csv).
