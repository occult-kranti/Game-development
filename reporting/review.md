# Studio intake review · Gameslop 12

Baseline on 28 December 2026 UTC. This review organizes the published game copies and reuse work. It leaves live hosting, contest entries and the original project histories unchanged. Review the [machine checks](validation.txt) and the [process guide](README.md) together.

| Round | Work performed | Finding and decision |
|---|---|---|
| 01 · Collection boundary | Reconciled the public catalog, children and distribution list. Checked the release ZIP member by member. | 24 main games and 11 modes accepted. Unlisted work stays outside this repository. |
| 02 · Provenance | Compared the local export to Gameslop site source 043c7e0 and recorded each HTML SHA-256. Checked all 17 relevant upstream repository heads in a separate restricted register. | 35 public source copies matched. One upstream head had moved since the old review. The earlier behavior remains a reference until rechecked. |
| 03 · Code transfer | Read the actual declarations linked by the [reuse matrix](../reuse/reuse-matrix.csv) and associated them with dependencies, tests and use cases. | 100 function references resolve. Use the smallest unit that preserves the rule. The 35 proposed ports are suggestions. |
| 04 · Map integrity | Regenerated [level data](../maps/) and solved the slide challenges from their starts. Checked paths and colors against game source. | Eight families, nine par lengths, three continuous paths and 60 color tokens verified. Preserve logical units before resizing. |
| 05 · Materials and geometry | Rebuilt all nine surfaces at 1024 pixels with seed 7 using the pinned MapSynth checkout and locked crates. Rebuilt the table and validated UVs, geometry and channel bindings. | All 63 output PNGs matched archived master bytes. The 11,807,092-byte GLB matched the reference digest in the [table guide](../assets/surfaces/table/). |
| 06 · UI handoff | Checked 31 vector exports for the map, control, structure and Figma sets. Exercised 12 control combinations in a simulated DOM. | Importable [board](../figma/) supplied. Native Figma import, fonts and component setup remain unverified. |
| 07 · Delivery | Counted local game payloads, verified covers, tested the self-contained finder and parsed every inline game script. | Game HTML totals 1,198,042 bytes before compression, ranging from 18,452 to 76,343 bytes. Covers total 349,392 bytes. Hardware frame time and input delay remain unmeasured. |
| 08 · Regression | Reconciled distinct title and round keys in the [simulation ledger](mobile-rounds.csv). Rechecked the starter and its inline bundle. | 350 earlier simulations passed, ten per game. Eight starter tests passed during import. Physical touch testing remains open. |
| 09 · Reporting | Reconciled [89 prior HTTP checks](verified-routes.csv) and [three prior room checks](guest-rooms.csv). Created starter and Cinder work copies with four forms each. Attempted a second creation at each path. | The former checks describe release 12, not continuous monitoring. Both duplicate writes were blocked. Do not equate guest starts with unique accounts. |
| 10 · Distribution | Tested the offline launcher ZIP and compared all extracted HTML files to the approved copies. Checked four export digests. | Publish the reviewed public materials with this repository. Keep production masters and internal source notes restricted. A future website promotion requires a separate deployment. |

## Outstanding checks

Open a fresh game on a small physical phone with the browser bars visible, switch orientation mid-play, return to portrait, resume and restart. Compare touch capture, safe areas and text wrapping against the brief. Import the board into a blank design file and verify the variant labels and fonts before connecting a native Figma component library. Record each result under a new revision.
