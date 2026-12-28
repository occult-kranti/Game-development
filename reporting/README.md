# Ten reporting and documentation rounds

[Release 13 review](iteration-13/) covers all 35 editions, five timed work logs, the latest source changes and verification. The import below is retained for comparison.

Use one [release record](templates/release.md) per version. A round addresses one decision and can require multiple runs. The ten documentation rounds below are separate from the ten simulated gameplay rounds per published title. [Baseline findings](review.md) record the results for this import.

| Round | Decision and evidence to gather | How to check the record | Repeat when |
|---|---|---|---|
| 01 · Scope | List game IDs, parent modes, intended audience, exclusions and accountable owner | Compare the approved list with project folders and the release allowlist. Check inherited sharing on each destination. | Intake or permission change |
| 02 · Source | Record original project, reviewed commit, game version, current release and source checksum | Compare the checked-out bytes with the catalog. Flag a different upstream revision and refresh its notes before porting. | Each import |
| 03 · Reuse | Describe player choice, source functions, data contracts, assumptions and a deliberate change | Read the declaration at each line anchor. Reproduce one state transition in isolation. Capture a case where reuse would fail. | New base or new rule |
| 04 · World | Attach map units, origin, walkable space, collision boundaries, route and structural anchors | Run the level solver. Compare the rendered guide with logical coordinates and check at least one impossible input. | Layout change |
| 05 · Art | Record author, rights evidence, source file, material channels, seed, scale and render target | Regenerate the same surface. Compare seams, hash, normal convention and silhouette at the intended size. | Art export |
| 06 · Interface | Link the design frame, states, target sizes, focus order, error and reduced-motion behavior | Compare component and token exports. Check shortest and tallest screens, keyboard, touch cancellation and safe areas on devices. | UI change |
| 07 · Performance | Record bytes by layer and time to control, frame-time percentiles and memory on a named device | Separate stored bytes from transfer bytes, cold from warm cache and simulated cadence from hardware measurements. | Build or renderer change |
| 08 · Gameplay | Record initial state, seed, outcome, retry and the worst case | Use a fresh launch, interrupted round and replay. Save input logs for failures. Keep scripted, staged and human observations distinct. | Every test pass |
| 09 · Metrics | Define event triggers, denominator, deduplication and retained data | Check a guest, a signed-in player, an opt-out and two seats. Confirm dashboards count the same events as the source. | Analytics change |
| 10 · Release | List approved files, checksum, access boundary, release URL, unresolved issues and rollback | Extract a clean copy. Check links, launch paths and stored checksums. Restore the previous artifact in isolation. | Before and after publishing |

## Evidence files

- [Mobile rounds](mobile-rounds.csv) holds 350 release-12 simulations, including fixtures, outcomes and player URLs. A few tests stage contacts or puzzle states.
- [Verified routes](verified-routes.csv) is the final anonymous HTTP snapshot for the v12 catalog. The hosted player injects a first-input bridge, so a hosted byte hash differs from the offline source.
- [Guest rooms](guest-rooms.csv) records three live two-client checks. They created three rooms and three joins in the service totals, then closed all three rooms.
- [Validation](validation.txt) records the local repository checks. Rerun them after editing the catalog or templates.

## Reporting rhythm

During production record the decision, evidence and next risk when they change. At a weekly review, compare the completed player loop with the [brief](templates/brief.md), choose the highest-impact defect and assign a retest. At release, retain the exact export list and never overwrite a prior evidence snapshot. For live play, explain each metric before comparing titles. Guest starts are events. Unique players count only distinct signed-in accounts.
