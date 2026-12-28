# Reusable world structures

These seven standalone SVGs are original vector adaptations of the public Canvas art. Each has a transparent background. Drop one into a scene as an image or import it into a design file to edit the paths. The numbers below are local coordinates before scaling. Subtract the anchor from the desired world position when placing an image.

| Files | Size and anchor | Source and placement |
| --- | --- | --- |
| [Bridge](bridge.svg) | 960 × 118, (480, 59) | [Earth Forge draw](../projects/earth/index.html#L385). Stamp at y = 103, 240 and 377. The foreground gate bars sit at x = 106 and 854. |
| [Exit](exit.svg) and [barricade](barricade.svg) | 56 × 56, (28, 28) | [Cinder Court draw](../projects/cinder/index.html#L442). Each fits a 59-unit tile. Hide A or B when its bit is set. Only allow X when the wall mask equals three. |
| [Dark](pavilion-0.svg), [one](pavilion-1.svg), [two](pavilion-2.svg), [lit](pavilion-3.svg) | 272 × 280, (136, 171) | [Mudra Garden pavilion](../projects/mudra/index.html#L335). The four variants share their anchor and have one charge dot per flame. A fourth charge returns to dark. |

## Compose a scene

From an HTML file at HQ root the following places the middle shrine at (400, 224) in an 800 × 584 logical scene. The viewBox keeps the position fixed as the viewport changes.

```html
<svg viewBox="0 0 800 584" role="img" aria-label="Middle pavilion fully lit">
  <image href="structures/pavilion-3.svg" x="264" y="53" width="272" height="280"/>
</svg>
```

Keep collision masks, moving actors, timers and score text in the game. These simplified drawings omit surface noise, animated glows and hit testing. Use the anchor and the [map library](../maps/layouts.json) as the placement contract. For an offline single file, inline the SVG geometry and prefix gradient IDs and their references per instance. The generator in [maps/build.py](../maps/build.py) demonstrates unique prefixes in pavilion() and on the design board.
