# Game-development

**Gameslop studio headquarters** · [What changed in release 13](reporting/iteration-13/) · [Play online](https://gameslop.occultkranti.com/play) · [Browse 35 projects](projects/) · [Reuse by mechanic](reuse/) · [Asset register](assets/registry.csv) · [Ten review rounds](reporting/) · [Downloads](releases/)

![The procedural parlour scene](renders/parlour.png)

This public repository brings the published Gameslop editions, shared game code, art sources, level data and release evidence together. The current baseline is Gameslop release 13, with 24 main games and 11 additional modes. Each project brief identifies its source, audience, reusable logic and a concrete regression check.

## Start a project

1. Find a mechanic in the [reuse guide](reuse/) or download the repository and open [index.html](index.html) locally. Search for a rule such as collision, hint, timer or lane. The finder works without a server.
2. Read the project's brief and open its HTML locally. For example, [Cinder Court](projects/cinder/) supplies nine slide puzzles. [Kat Gaya](projects/kat/) shows lane selection and a timed horn. [Yuga](projects/yuga/) models opponent decisions.
3. Make a separate work copy. The first example starts with the playable ferry template. The second starts from a published game. Choose one and replace the sample name.

```sh
python3 tools/start.py river-lights
python3 tools/start.py stone-trails --base cinder
```

The command creates a sibling Studio-work folder. Open the new brief, decide which mechanic to retain, and change the objective and art in the copied HTML. The original stays playable. Keep drafts and private records in restricted storage. Import reviewed work through the [ten-round workflow](reporting/).

## Directory guide

| Folder | What to use | First action |
|---|---|---|
| [projects](projects/) | 35 self-contained games and briefs, source hashes, catalog titles and mode relationships | Choose a base by its stable ID |
| [reuse](reuse/) | 100 named functions with dependencies, pitfalls and combinations | Trace the state change before copying the draw code |
| [code](code/) | Fixed-step clock, pointer mapping, seeded replay and tests | Run the kit tests before adapting controls |
| [starters](starters/) | Dusk Ferry, an original 24-second portrait game with replay | Change the rules in a work copy |
| [assets](assets/) | Editable scenes, texture tiles, Rust material recipes and a 3D table generator | Pick a tile for Canvas or bake the PBR maps |
| [maps](maps/) | Eight layout families and editable court and cue diagrams | Check units and rerun the route solver |
| [structures](structures/) | Editable bridge, wall and shrine pieces | Match anchors to the logical map |
| [elements](elements/) | Icons, controls, palette tokens and a working example | Check disabled and selected states |
| [figma](figma/) | Editable SVG board and import instructions | Create variants from the individual vectors |
| [renders](renders/) | Catalog covers, material sheet and Blender reference frame | Compare a new render at the same view |
| [works](works/) | Intake, production and handoff procedure with one worked example | Assign a work ID and decide what can be published |
| [references](references/) | 140 per-game design choices and 88 cited resources | Check rights and constraints before adoption |
| [reporting](reporting/) | Review evidence, QA history and reusable forms | Record observed results and remaining risks |
| [tools](tools/) | Project creation, catalog generation and repository checks | Run the validation suite from the root |
| [releases](releases/) | Public offline bundle and checksums | Extract the ZIP and open index.html |

## Storage and ownership

This checkout is public. Keep editable production masters, unlisted games, account data, creator submissions and signed URLs outside it. The private production index maps the restricted source projects and Drive files. The public release folder contains only reviewed exports. This repository does not deploy the live service on push. The original repositories retain their histories.

The project provides no blanket third-party reuse license. Review [source rights](references/) for every external resource. The upstream [MapSynth license](assets/surfaces/MAPSYNTH-LICENSE.txt) applies to that dependency. Check permission before redistributing studio work outside its authorized scope.
