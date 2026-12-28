# Interface elements

[themes.css](themes.css) scopes 60 source colours under ten data-world selectors. [tokens.json](tokens.json) carries the same values as typed sRGB tokens, with separate alpha and normalised RGB components. The groups are afterglow, akhri, conf, cue, cue2, dojo, earth, eight, yuga and yuga-arena. Each comes directly from the corresponding projects game stylesheet, such as [Earth Forge](../projects/earth/index.html#L6).

| Token | Intended role |
| --- | --- |
| ink | Dark surface or foreground on a bright selection |
| panel | Control surface |
| a, b | Primary accent and contrasting accent |
| edge, mut | Translucent outline and secondary text. Check contrast after compositing. |

## Component patterns

- [Sun](sun.svg), [rain](rain.svg), [leaf](leaf.svg) and [stone](stone.svg) retain the [Yuga shapes and icon](../projects/yuga/index.html#L212) geometry and colours at 40 × 40. Give each meaningful icon a name and keep counts in live text.
- [Rest](lane-rest.svg) and [selected](lane-active.svg) are 144 × 52 visual states from the [Earth Forge lane pattern](../projects/earth/index.html#L467). The game uses aria-pressed on each lane. The SVG pair is useful for design review.
- [Checkpoint 1](checkpoint-1.svg), [2](checkpoint-2.svg) and [3](checkpoint-3.svg) are 70 × 70 state studies inspired by [Cue Circuit draw](../projects/cue/index.html#L293). The colours explore emphasis and priority. Keep the displayed number independent of game progress.

For an operational example open [controls.html](controls.html) directly. Switch the palette, move the lane selection with a keyboard or tap a button. The control text, focus indicator and selection are native HTML. The images alone cannot provide those behaviours. Copy themes.css beside a new control and keep the data-world attribute on its parent. Use the component’s pressed value as a second signal alongside colour.

Regenerate with [the local builder](../maps/README.md). Test any new palette on its actual background at phone size, including the lowest-contrast state. No fonts or icon services are fetched.
