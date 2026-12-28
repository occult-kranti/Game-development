# Figma handoff

[Field studies](field-studies.svg) is a self-contained 1440 × 1136 SVG. It combines Cinder Court 02, the Low orbit circuit, two pavilion states, an Earth Forge bridge, lane and checkpoint states, the four Yuga offerings and four source palettes. The board uses named groups and local gradients. It carries no external images, scripts or links.

## Import and adapt

1. Drag the SVG onto a blank design canvas. Inspect the layer list, text and gradients before ungrouping. The board requests Arial with a sans-serif fallback. Importers can substitute fonts or outline text. Recreate changing numbers as text layers.
2. Use [structures](../structures/) and [elements](../elements/) for individual components. Create components from the lane pair with a Selected property. Combine the four shrines as variants with Charge values 0 through 3. Keep all variant frames the same size and align their lantern origins.
3. In the variables panel create a colour collection with one mode per desired game. Copy values from [themes.css](../elements/themes.css) or map the groups in [tokens.json](../elements/tokens.json) with a compatible local importer. Verify alpha on edge and mut. SVG import alone does not bind variables or behaviours.
4. For a new level, import a print from [maps](../maps/) and lock it as a reference. Retain the original viewBox. Place interactive controls in a separate frame with at least 44 × 44 logical units for touch and an explicit focus state.
5. Export selected artwork as SVG. Reopen the file locally, inspect gradient IDs and clipping, and compare it against the original logical dimensions. Store edits under new names because the generator owns the source board.

The board is an editable design reference. It was checked as SVG with a local renderer. A native Figma session and cloud import were outside this handoff.
