# Art library

[Filter the asset registry](registry.csv) by type or filename. The register includes the path, guide, byte size, SHA-256, reuse case and a check for each public visual or layout export. Paths start at the repository root.

| Folder | Use | Source of truth |
|---|---|---|
| [scenes](scenes/) | Nine editable public game backdrops | SVG viewBox, gradients and foreground contrast |
| [tiles](tiles/) | 45 prelit WebP textures for flat backgrounds and Canvas patterns | Material name and pixel width |
| [surfaces](surfaces/) | Physical materials and geometry, including seeds, map channels and verification | Pinned Rust recipes and Python geometry |

Use [elements](../elements/) for controls and [structures](../structures/) for modular architecture. Visual approval goes in [renders](../renders/). Keep large authoring files and alternate takes in restricted asset storage. A new game should link to its chosen source in its brief. If it must run offline, embed the selected export and measure the HTML size afterward.
