# Production work

Assign one stable game ID per project. Keep a new concept in a separate folder created with [start.py](../tools/start.py). The shared templates go there too. Preserve the source ID and the commit of the chosen base.

| Stage | Who updates the record | What to attach | Exit decision |
|---|---|---|---|
| Intake | Producer | Audience, one-sentence promise, time budget and three plausible bases | Pick a base and name one reason to reject it |
| Prototype | Game designer | A playable round and one deliberately changed rule | Continue only if the player makes a meaningful choice |
| Vertical slice | Engineer and artist | One map, input path, win or loss, replay and measured payload | Identify the weakest supported device |
| QA | Reviewer | Reproduction steps, expected and actual outcome, build, fixture and evidence | Fix, accept a documented limitation or hold |
| Release | Release owner | Version, approved files, hash, rollback path and guest URL | Verify from an independent session |
| Follow-up | Producer | Observed player behavior and next question | Schedule a change, archive or reuse |

## Worked example · Dusk Ferry

The target is a short portrait session in which players steer toward a lantern before a countdown. Kat Gaya supplied the lane-selection pattern, Gate Flight informed deadline resolution and Cinder Court informed cancellation. The [starter](../starters/) combines a seeded route with a fixed-step clock. It uses a separate input log to replay a crossing.

The first question is whether players can predict when steering stops. Run the [kit tests](../code/) for deterministic results. Then watch a new player try the first three lanterns without coaching. Record late taps separately from lane errors. If late taps cluster around the last instant, adjust feedback first and rerun the same route. This user study is proposed. The automated tests cannot answer it.

## Naming and handoff

Use game ID, release, subject and variant in that order, for example cinder-r12-court03-portrait.webp. Keep an editable source, a review copy and an approved export distinct. Record changes to shared components once in the component folder and link back from adopting games. For a Figma handoff record the file, page, frame, component set, export scale and rights decision in the private asset record. Share only an approved public export.
