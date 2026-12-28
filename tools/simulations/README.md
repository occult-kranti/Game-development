# Replay checks

Run with Node 24 in this folder. These development packages are not loaded by any deployed game.

```sh
npm ci
npm test
```

The runner exercises all 35 published HTML files directly under [projects](../../projects/). It fails on a missing game, duplicate round, incorrect result, assertion or subprocess failure. Three ignored JSON reports are written into this folder. Use a trusted checkout. The harness evaluates game scripts in Node, so never point it at community submissions.

| File | Coverage |
|---|---|
| mobile-test.cjs and harness.cjs | Ten arcade editions. Seeded inputs, native canvas, timed frames, touch coordinates, end states and replay. |
| mobile-check.cjs | Fifteen puzzle, action and story editions. Ten seeds, staged puzzles and contacts, scripted input, stubbed canvas and timers. |
| feature-check.cjs | Seven targeted checks, including five complete freight routes, all 55 paint distributions and 100 newspaper editions. |
| mobile.cjs and routes.txt | Ten strategy and sports editions. Ten categories each including scaled inputs, orientation changes, guide isolation and ten full runs. The text fixture contains executable JavaScript for these game paths. |
| run.cjs | Launches all four suites, validates coverage and checks distinct rounds against the actual production directories. |

For comparison use the [release ledger](../../reporting/iteration-13/rounds.csv). Do not overwrite a published ledger with a later run. These tests establish the behavior of specific fixtures. Visual fit, assistive input, thermal performance, real network conditions and voluntary replay need separate observations.
