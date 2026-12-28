# The Shadow Stall

**Paint a Patti · Silhouette Studies** · Puzzle · SVG / DOM · Gameslop 13

[Play](https://gameslop.occultkranti.com/play/silhouettes) · [Source](index.html) · [All games](../) · [Reuse matrix](../../reuse/reuse-matrix.csv)

![Game cover](../../renders/covers/silhouettes.webp)

## Player and goal

Observant players and visual memory fans. Memorise a potter’s stamp and recognise it after a mirror flips the stall.

## Release 13

Added a circular block print register behind each pot, a mirror lesson at the midpoint and a bitmask comparison to identify which feature differed. Final scores separate direct and mirrored matches.

**First move**

Find five of the potter’s six missing stamps. Study the pot, then turn the stamp over.

**Try on a second run**

In a mirror, swap the handles but keep the lid.

## Design study

[Superliminal](https://store.steampowered.com/app/1049410/) by Pillow Castle. Perspective ambiguity makes visual perception itself the puzzle.

**Art experiment**

Use a neutral ceramic ground and clean cutouts. Keep size, contrast and borders equal across choices.

**Engineering experiment**

Generate all candidates through stamp under the same transform. Mirror the reference once and test candidate uniqueness by normalized shape. Compare with [transformation-matrix](https://github.com/chrvadala/transformation-matrix/blob/3017e9653bc7c60443c2d4b9eb36f63929da3450/src/inverse.js#L6-L20).

These proposals are separate from the shipped changes. [Evidence and method](../../reporting/iteration-13/).

## What to carry forward

[stamp L94](index.html#L94), [init L97](index.html#L97), [act L99](index.html#L99)

Represent handle side, lid and foot as independent bits. Generate direct matches and mirror challenges by toggling the two handle bits.

**Dependencies**

Use valid feature masks, an SVG outline builder, shuffled alternatives and a reveal phase. Carry the required feature across a turn.

**Porting risk**

Only masks with one handle are sampled. Two handles or no handles would make the mirror identical and could duplicate a choice.

**New project idea**

Identify reverse impressions on handmade seals where orientation changes but decoration stays fixed.

## Art direction and proposed changes

The potter’s mirror · [Preview](../../renders/covers/silhouettes.webp) · [Editable scene](../../assets/scenes/silhouettes.svg) · [Related edition](../clay/)

The following are design studies. Check the source and terms before adding a dependency.

### Scene

Place the model on a bright scrim and all options on one shelf baseline. Give lids and feet generous clearance.

Study [Bézier.js](https://github.com/Pomax/bezierjs). Equal parameter steps can have unequal screen spacing. Detention uses a sine arc, so sample the actual shot for any hit marker.

Check — Compare the ribbon with the real shot at quarter intervals and require both tips to land on the same impact pixel in normal and reduced motion.

### Surface

Use pure silhouettes during recognition and restore the rough terracotta finish only at the reveal.

Study [Bombay School exhibition vase](https://www.metmuseum.org/art/collection/search/839471). This is a particular historic object. Avoid using its narrative imagery as a generic texture.

Check — Test the pot as black against white first. Preserve the distinguishing foot shape in both orientations.

### Motion

Reflect the whole required profile about its own centre. Keep option labels upright and spacing constant.

Study [Tween.js easing curves](https://github.com/tweenjs/tween.js). Overshooting a decorative offset is safe. Overshooting a logical card slot can disclose hidden information or suggest a different selection.

Check — Interrupt a deal with restart and repeat it at half duration. The correct card must settle once without revealing its reverse. Undo a glide during settling and verify that no lightseed is counted twice.

### Test

Compare bounding boxes and handedness after the flip. Ensure shading cannot solve the puzzle on its own.

Study [NormalMap Online](https://github.com/cpetry/NormalMap-Online). A photograph encodes shadows and pigment. Converting its luminance directly embosses those too.

Check — Move a light vertically across a known raised mark and confirm the expected edge brightens.

## Regression notes

Enumerate all eight source masks. Applying XOR 3 twice must restore each mask and preserve the two decoration bits.

The [round ledger](../../reporting/iteration-13/rounds.csv) has 10 simulated checks for game ID `silhouettes`. Filter that column for outcomes. Verify physical touch and viewport fit separately.

Source payload 32,191 bytes. The release checksum is in [the catalog](../catalog.csv).
