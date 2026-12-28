# Map library

[layouts.json](layouts.json) contains eight public game families in logical playfield units. A position is an x and y pair measured from the top left, with positive y down. The game canvas backing store can be larger. Keep simulation in these units even when rotating a table or cropping the decorative edges on a phone.

## Find a level

| Data | Source in HQ | How to use it |
| --- | --- | --- |
| cinder.levels | [levels and slide](../projects/cinder/index.html#L328) | Nine 13 × 9 boards. For column x and row y the cell centre is (49 + 59x, 47 + 59y). Match each board to court-01.svg through court-09.svg. |
| afterglow.fields | [load, at and valid](../projects/afterglow/index.html#L189) | Every route is both a list of valid cells and one complete traversal. For row-major key k, use k modulo columns and floor(k / columns). Gaps are absent. Put the beacon on the last cell. Keep the route order out of player hints. |
| cue.circuits | [maps, load and move](../projects/cue/index.html#L242) | Five layouts with cue start, ordered rings, pocket and circular bumpers. Bounds are left, right, top and bottom for the cue centre. Bumper triples include radius. Add the cue radius only for bumper contact. See circuit-01.svg through circuit-05.svg. |
| cue2.racks | [positions and place](../projects/cue2/index.html#L244) | Five base setups. The pocket is a zero-based index. Compute the bearing a from the 8 to that pocket, then subtract 30 units along a and distance units along a + cut from the 8. Cuts use radians. See check.mjs for the formula before mirroring. |
| earth.lanes | [lane centres](../projects/earth/index.html#L243) and [gate paint](../projects/earth/index.html#L459) | Stamp the bridge centred on each of the three y values. The gate markers are separate from the round ornaments. |
| conf.center | [summit definition](../projects/conf/index.html#L234) | A 126-unit radius marks the scoring circle. Keep the pulsing attack ranges separate. |
| yuga-arena.lamps | [lamps](../projects/yuga-arena/index.html#L234) and [withinReach](../projects/yuga-arena/index.html#L263) | Eight clockwise positions starting at the top. The visit order changes per runner. The 57-unit strike limit includes its boundary. |
| mudra.centers | [spells](../projects/mudra/index.html#L324) and [pavilion placement](../projects/mudra/index.html#L472) | Use three anchors and apply one spell vector modulo four to all three lantern values. |

## Try the rule module

The export [slide.mjs](slide.mjs) is the standalone Cinder Court movement function. Use only enclosed boards and a single cardinal step as the direction. The loop caps a slide at fourteen checks for these maps. A larger map needs its own bound.

```js
import { readFileSync } from 'node:fs'
import { slide } from './maps/slide.mjs'
const data = JSON.parse(readFileSync('maps/layouts.json', 'utf8'))
const rows = data.cinder.levels[0].rows
console.log(slide(rows, [1, 7, 0, 0], 0, -1)) // [1, 1, 1, 0]
```

The result contains x, y, a collected flame mask and a broken barricade mask. The symbols # and . mark rock and traversable floor. S is spawn, 1 and 2 are distinct embers, A and B are barricades and X is the exit. Any spare ember breaks one barricade. The exit opens after both break. The SVG prints omit dynamic characters and charge indicators.

## Rebuild and verify

From HQ run `python3 -B maps/build.py` with Python 3.9+ to regenerate the JSON, CSS, SVGs and slide module in these four folders. This overwrites generated assets. Save custom work under new names first. The extractor reads only the listed game sources, plus the palette and icon sources in [elements](../elements/). It never executes project scripts.

Run `node maps/check.mjs` with Node 18+ to compare the exports against the project sources and find each shortest slide route by breadth-first search. Both scripts accept a projects directory as the first argument. A changed declaration shape or changed geometry can require a generator update. Review constants and SVG previews when making that change. These checks validate the authored geometry and data, without simulating every bank or timed encounter.
