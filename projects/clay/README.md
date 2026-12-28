# The Indigo Table

**Paint a Patti · Full Deck** · Cards · SVG / DOM · Gameslop 13

[Play](https://gameslop.occultkranti.com/play/clay) · [Source](index.html) · [All games](../) · [Reuse matrix](../../reuse/reuse-matrix.csv)

![Game cover](../../renders/covers/clay.webp)

## Player and goal

Card players who like deduction and measured risk. Trade painted tiles to score 20 in five hands, or risk a blind swap for a two-point bonus.

## Release 13

Applied the original seal parity clue to calculate every possible hidden swap from visible tiles. Offers now show a blind score range including the bonus, visible pattern names and a five-hand results receipt with a session record.

**First move**

Five hands to make 20 at the indigo table. Pick a tile to see what a swap would score.

**Try on a second run**

Risk a blind tile when two bonus points could win it.

## Design study

[Balatro](https://store.steampowered.com/app/2379780/) by LocalThunk. Hand patterns become scoring combinations.

**Art experiment**

Frame tiles tightly against matte indigo. Put the bonus under the matching shapes instead of in a corner.

**Engineering experiment**

Call score on a prospective swap and preserve concealed values until the player commits. Compare with [D3 Ease curves](https://github.com/d3/d3-ease/tree/4a37057588130cd791ebaaaf079f1a8f9be2b88e/src).

These proposals are separate from the shipped changes. [Evidence and method](../../reporting/iteration-13/).

## What to carry forward

[score L148](index.html#L148), [swap L155](index.html#L155), [init L139](index.html#L139)

Rank a hand of three tiles and preview a substitution without mutating it. The deal generator rejects five hand sets whose visible choices cannot reach 20.

**Dependencies**

Provide rank and suit records, a selected slot, an offer row and a shuffle function. The score function itself takes only the hand.

**Porting risk**

Keep the scoring priority explicit. A run worth five outranks a single suit worth four, and blind bonuses live outside score.

**New project idea**

Let players trade three coloured specimens to complete museum collections while one tray stays hidden.

## Art direction and proposed changes

The indigo parlour · [Preview](../../renders/covers/clay.webp) · [Editable scene](../../assets/scenes/clay.svg)

The following are design studies. Check the source and terms before adding a dependency.

### Scene

Frame the exchange area with a worn laminate rim, leaving an uncluttered well for the blind tile. Refer to the classic table for material scale.

Study [Wood Table Worn](https://polyhaven.com/a/wood_table_worn). A repeated knot can identify a shuffled card location or look like a target. Restrict knots to the perimeter.

Check — Check two adjacent desks at play size for conspicuously cloned wear.

### Surface

Use the studio ring and paan stain once at a table edge. Split fired clay, chipped glaze and the painted value into layers.

Study [Scratches 001](https://ambientcg.com/view?id=Scratches001). A uniform scratch layer adds wear to protected areas and can make clue shapes appear engraved.

Check — Compare handle and hinge wear under the same raking light. Reject cuts running behind fixed brackets.

### Motion

Flip at a fixed pivot. Hide the face through the turn, show the value only at reveal and attach the bonus to its tile.

Study [Tween.js easing curves](https://github.com/tweenjs/tween.js). Overshooting a decorative offset is safe. Overshooting a logical card slot can disclose hidden information or suggest a different selection.

Check — Interrupt a deal with restart and repeat it at half duration. The correct card must settle once without revealing its reverse. Undo a glide during settling and verify that no lightseed is counted twice.

### Test

Capture the frame just before a blind exchange. No texture, label or shadow may disclose its value.

Study [libavif](https://github.com/AOMediaCodec/libavif). Encoder and decoder backends have separate terms and different performance. The CPU timings here are from Pillow.

Check — Test a cold AVIF decode and a failed-decode fallback on a target phone before switching any format.

## Regression notes

Score a same suit run in reverse order and expect five points. Preview each slot and compare the original hand with a saved copy.

The [round ledger](../../reporting/iteration-13/rounds.csv) has 10 simulated checks for game ID `clay`. Filter that column for outcomes. Verify physical touch and viewport fit separately.

Source payload 77,876 bytes. The release checksum is in [the catalog](../catalog.csv).
