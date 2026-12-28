# Gesture Arcade

**Gesture Arcade** · Action · Canvas / DOM · Gameslop 12

[Play](https://gameslop.occultkranti.com/play/gesture) · [Source](index.html) · [All games](../) · [Reuse matrix](../../reuse/reuse-matrix.csv)

![Game cover](../../renders/covers/gesture.webp)

## Player and goal

Pattern learners and memory-game fans who want a challenge at their own pace. Match wits with a gatekeeper in a visual memory duel built from three familiar hand signs.

## What to carry forward

[newSet L306](index.html#L306), [handle L315](index.html#L315)

Switch between a fixed teaching sequence and growing random challenges. Every answer must counter the displayed pose using a three symbol cycle.

**Dependencies**

Supply the pose list, choice of mode, sequence index, phase, review allowance, hearts and points.

**Porting risk**

Review is available once per duel set and costs up to 40 points. Keep the current index on an incorrect answer.

**New project idea**

Train a courier to read harbour flags and signal a safe route using the counter for each flag.

## Art direction and proposed changes

Hand language · [Preview](../../renders/covers/gesture.webp)

The following are design studies. Check the source and terms before adding a dependency.

### Scene

Mount two rows of portrait cards in a velvet recess. Give the keeper a square cuff and the player a round one.

Study [Hand pose library](https://docs.blender.org/manual/en/latest/animation/armatures/posing/editing/pose_library.html). Blending open and closed fingers can introduce a misleading intermediate sign. Avoid grading a transition frame.

Check — Test both hands as monochrome silhouettes. Verify that observers can distinguish all three gestures and that no hidden challenge card is revealed during the transition.

### Surface

Simplify knuckles into planes. Separate each finger gap before adding skin tone or a cast shadow.

Study [Poly Wool Herringbone](https://polyhaven.com/a/poly_wool_herringbone). Herringbone would misrepresent a smooth pool bed and can shimmer under motion.

Check — At half scale check that the weave fades before the silhouette.

### Motion

Show a neutral wrist, hold a distinct apex and retract completely before the next sign. Never mirror a meaningful pose by accident.

Study [D3 Ease curves](https://github.com/d3/d3-ease). Overshoot can overlap adjacent text on small screens, so reserve space and use the final pose immediately for reduced motion.

Check — Sample start, maximum scale and settled frames at the narrowest layout, checking for collisions with the next card or lamp and for a stationary reduced-motion result.

### Test

Reduce every hand to a solid silhouette at phone size. Verify all three signs with either row covered.

Study [Laigter](https://github.com/azagaya/laigter). Auto-derived normals may turn pigment into relief. Audit tool distribution terms separately from the source art.

Check — Light a painted numeral from both sides. If it looks extruded, return to a manually authored mask.

## Regression notes

Submit an incorrect pose in teaching mode and check lives stay unchanged. In duel mode a miss costs one heart without advancing the slot.

The [round ledger](../../reporting/mobile-rounds.csv) has 10 simulated checks for game ID `gesture`. Filter that column for outcomes. Verify physical touch and viewport fit separately.

Source payload 31,271 bytes. The release checksum is in [the catalog](../catalog.csv).
