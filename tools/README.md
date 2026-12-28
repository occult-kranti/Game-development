# Studio commands

Run from the repository root with Python 3.10+ and Node 20+. The catalog and checks need no package installation. The art bake has [separate requirements](../assets/surfaces/).

The [simulation kit](simulations/) runs the 350 checks and seven focused scenarios with pinned development packages on Node 24.

| Command | Effect |
|---|---|
| `python3 tools/start.py city-lights --base kat` | Copies a playable game and four forms to a new work folder outside the public checkout. Omitting the base selects Dusk Ferry. Existing destinations are refused. |
| `python3 tools/catalog.py` | Reads the catalog, placements, reuse matrix and QA ledger. Regenerates the briefs, local finder and allowlisted v13 ZIP. The HTML template is finder.html. |
| `python3 maps/build.py` | Extracts layout data, vector art, component tokens and the Figma board from project sources. |
| `node maps/check.mjs` | Compares source data, route lengths and design tokens. |
| `node code/sync-starter.mjs --check` | Detects stale copies of starter rules and shared modules inside its HTML. |
| `node --test code/kit.test.mjs` | Exercises time, cancellation, keyed input, replay and the starter loop. |
| `python3 tools/register.py` | Rebuilds the art, map and design asset registry. Add --check to compare it without writing. |
| `python3 tools/check.py` | Checks documentation coverage, code anchors, release entries and local references. |

The catalog generator replaces derived files. Change the CSV records or template first. Keep the old ZIP when making a new release by assigning its successor a new filename and a fresh checksum manifest. A Git push does not republish the hosted games.
