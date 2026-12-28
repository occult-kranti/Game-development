# Reusing the 35 public game editions

[Release 13 guidance and reward mechanics](second-run.md) · [Replay checks](../tools/simulations/)

Start with the [reuse matrix](reuse-matrix.csv) to filter by mechanic or search for a game. The guide links each proposal to a standalone project. The catalog title helps locate the listing. The edition title comes from the HTML document and can describe a different theme or a more specific ruleset.

The 35 records describe source code inspected in the current standalone editions. Each reference gives a function name and its declaration line in that snapshot. Use the name if a project has been reformatted. The proposed checks and game concepts are design work for the next project. This review traced source and did not execute the proposed tests.

[Extraction steps](#how-to-extract-a-mechanic) · [Five game concepts](#combinations-worth-prototyping) · [CSV field guide](#reading-the-matrix)

## Where to start

- [Planning](#planning) covers limited resources, opponents, queues and turn order. Start with a copied state and compare the projected result with a committed move.
- [Motion](#motion) covers collision, gesture coordinates, timing and paths. Treat canvas units, CSS pixels, radians and seconds as different quantities.
- [Puzzles](#puzzles) covers reversible changes, legal moves and generation. Keep a reproducible starting state and record what qualifies as a solution.
- [Memory](#memory) covers study, response and reveal. Separate the sequence being shown from the order used to score a response.
- [Reasoning](#reasoning) covers evidence, chronology and truth conditions. Test the answer key independently of the shuffled presentation.

## How to extract a mechanic

1. Follow a project link and search for the first function in the record. Read the other named functions before moving code. A name such as **step** or **init** has a different contract in each file.
2. Write one deterministic example using the existing rule, including its boundary case. Copy only the required state, constants and helpers into a project specific module. Inject the clock and random source when a rule depends on timing or chance.
3. Return state changes and events from the rule. Bind visual feedback, focus, sound and controls in the new game. Avoid sharing mutable page globals, resetting the board from a draw function or installing another document level key listener.
4. Compare the example before and after extraction. Exercise reset, retry, pausing and a second round. Confirm input mapping on a portrait device and with a keyboard before release. Keep source credits and check rights separately for any art or third party material.

## Combinations worth prototyping

### Signal nursery

Combine **Diya Lights** and **Mudra Garden**. A gardener opens neighbouring shades in three adjacent beds while keeping each dial within its growth cycle. First prototype the existing three dials with the shade rule as a single move vector. Build the reverse move table only after defining the new goal. A successful hint should reduce the exact remaining move count by one. Avoid applying the full search to a large field of independent lamps.

### Last ferry

Combine **The Last Local** and **The Dawn Route**. Group ferry passengers by destination, then choose a landing that serves the adjacent districts. Send each committed batch through the neighbourhood preview once. Add the remaining ward targets to the queue solver state before claiming that every schedule can win. Try a queue that reaches the revenue target while leaving one district unserved.

### Observatory relay

Combine **Cue Circuit** and **Box Trial**. Launch a light beam around circular mirrors from a slanted control table. Convert the pointer into floor coordinates once, simulate the beam on a copy and project the preview back onto the table. Compare the first rebound with a real launch from both views. An incorrect inverse will show up as a diverging guide.

### Night watch

Combine **Echo Tiles**, **The Four Schools** and **The Shadow Stall**. Memorise lighthouse shapes, then reproduce a short sequence of mirrored signals. Store the source order separately from the shape transformation. Start with three signals, one hint and no timer during input. Restart during a flash and check that the old timer cannot reveal a signal in the next lesson.

### The missing logbook

Combine **Second Source**, **Missing Dates** and **One False Seal**. Choose which record establishes the date of a fictional event, spot an inconsistent witness and insert the event into a timeline. Keep evidence credit separate from placement credit. Start with unique dates and confirm a wrong placement still adds the event at its correct position.

## Reading the matrix

Each row is a single edition. Use **id** for joins and **project_path** relative to this directory. The **functions** and **source_lines** cells are comma separated lists inside quoted CSV fields. Use a CSV reader so the commas in prose and lists stay inside their fields. The five narrative columns explain current behaviour, dependencies, a limit, a proposed test and a possible new use.

## Planning

### [Yuga](../projects/yuga/index.html)

Source locations include `give L353`, `bot L361`.

Evaluate a draft by trying each unclaimed token pair on a copy of the player bag. Completed lamps score most, with partial credit for the next two recipes.

**Dependencies**

Give the evaluator a player with id, bag and lit, the pair lookup, candidate cards and a random source for tie variation.

**Guardrail**

Copy the nested bag before trial scoring. The eight lamp limit and four token types are built into the recipe system.

**Suggested check**

Supply enough tokens to complete two consecutive lamps. Confirm the simulation consumes both pairs and the real bag changes only after selection.

**New game idea**

Draft parts for a greenhouse, rewarding finished irrigation lines and partial progress on the next bed.

### [Earth Forge](../projects/earth/index.html)

Source locations include `hit L255`, `cast L261`, `action L275`.

Resolve opposing riders on a bridge with a shove, a shield that can revive a fallen rider or a gap closing rush.

**Dependencies**

Carry an array of units indexed by lane and team, the unit constructor, spell data, chosen lane, cooldowns and respawn clocks. Return shock events to the renderer.

**Guardrail**

Keep action checks ahead of cast. Calling cast directly bypasses cooldown and lane respawn restrictions.

**Suggested check**

Shield a rider, apply a hit and verify both position and health stay fixed. Revive a fallen rider and check the three second shield.

**New game idea**

Dispatch canal crews that push obstructions aside or restore a damaged boat on a competing route.

### [The Indigo Table](../projects/clay/index.html)

Listed as **Paint a Patti · Full Deck**. Source locations include `score L148`, `swap L155`, `init L139`.

Rank a hand of three tiles and preview a substitution without mutating it. The deal generator rejects five hand sets whose visible choices cannot reach 20.

**Dependencies**

Provide rank and suit records, a selected slot, an offer row and a shuffle function. The score function itself takes only the hand.

**Guardrail**

Keep the scoring priority explicit. A run worth five outranks a single suit worth four, and blind bonuses live outside score.

**Suggested check**

Score a same suit run in reverse order and expect five points. Preview each slot and compare the original hand with a saved copy.

**New game idea**

Let players trade three coloured specimens to complete museum collections while one tray stays hidden.

### [The Last Local](../projects/thela/index.html)

Listed as **Thela Empire**. Source locations include `works L112`, `batch L123`, `earn L124`.

Search the first four orders for a winning sequence, then preview exact proceeds including front tips and hot batches.

**Dependencies**

Lift works out of init. Supply the queue, previous dish, turns remaining and score, with earn reading the same service rules.

**Guardrail**

The search assumes at most five points per order. Change its pruning bound alongside any new tip rule and cap generation attempts.

**Suggested check**

With two identical front orders and a hot griddle, expect two sales and ten points. A cold griddle should sell just one for five.

**New game idea**

Schedule ferry boarding where grouping adjacent passenger types earns priority bonuses.

### [Akhri Yudh](../projects/akhri/index.html)

Source locations include `plan L205`, `play L414`.

Generate a nine exchange rival schedule and resolve both moves together, including stamina, healing, reflection and one elemental burst.

**Dependencies**

Pass enemy definitions, queue position, health caps, energy, element and spent state. Replace disabled button checks with explicit move eligibility.

**Guardrail**

Preserve healing before incoming damage and the separate simultaneous knockout result. Do not let retries silently change the opponent schedule.

**Suggested check**

Set both actors to lethal range and resolve a shared knockout. Replay the same queue and verify the opening move remains Cut.

**New game idea**

Build a debate duel where a rebuttal reflects an accusation and recovery restores composure.

### [The Dawn Route](../projects/andolan/index.html)

Listed as **ANDOLAN**. Source locations include `light L107`, `count L108`, `init L109`.

Project one neighbourhood meeting onto a copied grid, adding two locally and one orthogonally. Count completed rows and columns independently.

**Dependencies**

Use a nine element board, nine targets and six indexed lines. The generator derives targets by replaying five choices.

**Guardrail**

The hardcoded stride of three assumes a square board. Prevent row wrap at both side boundaries when generalising.

**Suggested check**

Preview the top right corner on an empty board. Only indices 2, 1 and 5 may change, with index 2 gaining two.

**New game idea**

Plan mobile clinics whose visits cover adjoining districts and unlock full transit corridors.

### [Class Clown](../projects/clown/index.html)

Source locations include `init L332`, `move L343`, `handle L365`.

Advance a turn based patrol over a five column desk grid, preview the next watched line and offer hiding as a safe turn cost.

**Dependencies**

Keep the blocked cells, exit, prank records, watch schedule, position and turn counters. Supply the seen predicate and action dispatcher.

**Guardrail**

Only allow hide with the current position. Its special branch skips adjacency validation and relies on the caller to keep the actor still.

**Suggested check**

Reject a jump from index 4 to 5 without spending a turn. Hide and verify the patrol advances once with no strike.

**New game idea**

Retrieve exhibits in a gallery while guards sweep alternating rows and columns.

### [Two Bats Left](../projects/jhk/index.html)

Listed as **Jaanta Hai Kya**. Source locations include `init L111`, `outcome L112`, `act L119`.

Pair each delivery with a different guarded shot. Score the response and remove that shot from the available set until a single reset.

**Dependencies**

Supply four shot indices, current delivery and fielder, spent choices, spare bat flag, wickets and runs.

**Guardrail**

Keep the mixed result type explicit. The wicket result is a string and must never enter numeric addition. Shot availability is enforced by the buttons.

**Suggested check**

For a matching and unguarded choice expect six runs. Pick the fielder next, expect one wicket, then verify a bat change restores all shots only once.

**New game idea**

Route four specialist rescue crews to changing emergencies before a single shift rotation.

## Motion

### [8 Ball Esports](../projects/eight/index.html)

Source locations include `step L401`, `pocket L393`, `settle L423`.

Advance balls with drag and damped cushions, separate overlapping pairs and exchange a normal impulse. Settle applies fouls once motion stops.

**Dependencies**

Pass ball records with position, velocity, number and out flag, pocket centres, radius, rail limits and elapsed seconds.

**Guardrail**

The current black ball is balls[4]. Replace this positional assumption with a role lookup when changing rack order.

**Suggested check**

Test an early black, a scratch on the final black and a clean finish. A scratch alone must respot the cue clear of active balls.

**New game idea**

Build a tabletop recycling game where hazardous discs must leave the table last.

### [Cue Circuit](../projects/cue/index.html)

Source locations include `move L262`, `forecast L280`.

Use the same reflected motion calculation for a projected dotted path and the live ball. Truncate the guide after its first rebound plus 190 distance units.

**Dependencies**

Supply an independent particle record, bounds, bumper circles, ball radius, launch angle and power. Replace ring and circle with preview samples.

**Guardrail**

Keep forecast and shot speeds and integration intervals aligned. Preview on a copy so planning cannot move the live ball.

**Suggested check**

Aim directly into a bumper. Compare the first reflected sample with a live simulation at 1 over 240 second steps, then check the original particle stayed put.

**New game idea**

Plan magnetic cargo launches around circular deflectors before committing a limited fuel charge.

### [Paddle Duel · Break Point](../projects/paddle-duel/index.html)

Listed as **Paddle Duel**. Source locations include `grab L329`, `step L291`, `arm L281`, `grab override L403`.

Lock each pointer to a paddle, steer returns by hit position and bank two successful contacts for a stronger shot.

**Dependencies**

Supply court dimensions, paddle centres and half height, pointer map, ball velocities, charge and opponent mode. Include the later grab override for portrait.

**Guardrail**

The rotated court maps horizontal touch movement to simulation y. Clear pointer ownership on cancellation, focus loss and orientation changes.

**Suggested check**

Drag two pointers across the divider in local mode. Neither should swap sides. Charge twice and verify the next armed return clears that charge.

**New game idea**

Make a cooperative relay where opposite platforms bounce a probe through moving targets.

### [Kat Gaya](../projects/kat/index.html)

Source locations include `handle L341`, `step L351`.

Generate three lane traffic with one lane clear of cars in each new batch. A timed horn removes cars from the target lane while preserving tickets.

**Dependencies**

Supply lane positions, current and desired positions, traffic records, city speed, horn cooldown, clock and random number functions.

**Guardrail**

An open lane per batch does not guarantee a reachable route through overlapping batches. Recheck speed and spacing when changing difficulty.

**Suggested check**

Activate the horn with a ticket and cars in different lanes. Keep the ticket and adjacent car, remove the eligible car and block immediate repeat use.

**New game idea**

Guide a storm rescue truck through flooded lanes while keeping passenger pickups intact.

### [Neon Invaders](../projects/stereo/index.html)

Source locations include `formation L339`, `burst L366`, `step L370`.

Build six columns of foes with armoured leaders in later waves. Animate formation offsets and charge a piercing missile after five hits.

**Dependencies**

Keep wave index, elapsed wave time, firing timers, ship and projectile lists, health, charge and a separate particle list.

**Guardrail**

Use the transition delay to clear projectiles before the next formation. Turning off particles must leave hit and charge accounting unchanged.

**Suggested check**

Generate waves one to three. Expect 18, 24 and 30 foes, with two hit leaders only after wave one. Compare scoring with and without bursts.

**New game idea**

Clear invasive spores drifting above a reef with a charged beam that also intercepts debris.

### [Confluence](../projects/conf/index.html)

Source locations include `pulse L249`, `cast L262`.

Push enemies radially away from the acting character and temporarily interrupt their movement. A separate team rally protects against the rival pulse.

**Dependencies**

Pass the crew, acting member, team assignments, distance helper, shimmer timer, cooldowns and a list of visual effects.

**Guardrail**

The current implementation distinguishes the player by object identity and protects team zero. Make those roles explicit before adding teams.

**Suggested check**

Place enemies at the actor centre and 175 and 176 units away. Only the 175 unit target should receive the player impulse.

**New game idea**

Design an ice rink contest where crews hold a marked circle using timed gusts and group bracing.

### [Orbit Guard · Solar Reserve](../projects/orbit-guard/index.html)

Listed as **Orbit Guard**. Source locations include `aim L333`, `step L300`, `spend L299`.

Steer a shield with pointer angle and test incoming rocks inside a radial band. Gold pickups store one two second pulse that covers all angles.

**Dependencies**

Supply a square playfield, pointer bounds, shield angle, radial rock positions, wave counts and a bounded frame interval.

**Guardrail**

Keep the centre dead zone in display pixels and the collision band in simulation units. Large time steps can skip the entire band.

**Suggested check**

At radius 170 place rocks on opposite sides of the angle wrap. A 0.51 radian separation should catch, while 0.53 should miss without a pulse.

**New game idea**

Protect a tide pool by steering an inlet that admits selected drifting seeds.

### [Gate Flight](../projects/flight/index.html)

Source locations include `init L334`, `step L366`, `gate L457`.

Choose ten gates and sample aim every three seconds. Distance determines a perfect, ordinary or missed crossing with a limited streak bonus.

**Dependencies**

Use a shared simulation clock, gate coordinates, current and desired aim, movement limits and a display projection.

**Guardrail**

The generator accepts its last candidate after twenty tries even if spacing fails. The scoring radius is fixed at evaluation time while the display ring grows.

**Suggested check**

At the same crossing time test offsets of 20, 21, 68 and 69 units. Expect perfect, clear, clear and miss in independent trials.

**New game idea**

Photograph migrating birds by centring a viewfinder at planned shutter intervals.

### [Ctrl + Alt + Detention](../projects/detention/index.html)

Source locations include `toss L350`, `target L368`, `resolve L374`, `bank L339`.

Record the aim and tool at launch, sample moving destinations on arrival and accumulate unbanked rewards that the player can secure separately.

**Dependencies**

Pass projectile travel times, target curves, clock, reduced motion rate, streak, stash, reload and observer phase.

**Guardrail**

Use the same target clock for drawing and scoring. A catch during flight clears the pending projectile and stash before resolution.

**Suggested check**

Launch at a moving bin and change tools midflight. The original multiplier must apply. Bank twice and check that the second action adds zero.

**New game idea**

Throw parcels onto moving river barges and decide when to cash out a delivery streak.

### [Akhri Yudh · Yuga](../projects/yuga-arena/index.html)

Source locations include `route L237`, `reset L245`, `target L253`, `strike L264`.

Shuffle eight ring targets, limit opposite jumps and rotate the route for each runner. A nearby successful strike delays competing runners.

**Dependencies**

Supply lamp positions, runner records, timers, a distance function and the current route index for each runner.

**Guardrail**

Rotation offsets assume eight evenly distributed targets. The retry loop has no bound, so retain a known valid route for deterministic fallback.

**Suggested check**

Check that every route is a permutation with at most two opposite transitions. At distance 57 a strike counts, just beyond it should fail.

**New game idea**

Race weather drones between ring sensors while contestants share the same route geometry.

### [Cue Circuit · 2D](../projects/cue2/index.html)

Source locations include `place L253`, `evaluate L422`, `settle L429`.

Recreate the same rack for the player and the house, then compare shots using distinct scratch, miss, near miss and pot scores.

**Dependencies**

Pass shot contact, cue and target positions, pocket geometry, rack configuration, a score pair and the next frame callback.

**Guardrail**

A positive tie favours the player, but a double zero favours the house. Preserve scratch precedence over a target pot.

**Suggested check**

Place the cue exactly at the centre after a legal pot and expect 130 points. Sink the cue as well and expect zero.

**New game idea**

Build a curling duel in which both teams face identical starting stones and earn a precision bonus.

### [Seal Circuit](../projects/seal/index.html)

Source locations include `newFace L329`, `distance L344`, `judge L345`.

Choose a new symbol and score the circular separation between a rotating pointer and its target, with a shrinking window after each point.

**Dependencies**

Keep pointer and arc angles in radians, selected and required symbols, sweep direction, win counters and a feedback freeze timer.

**Guardrail**

Retain the wrapped angular distance. Direct subtraction breaks when the pointer crosses the negative pi boundary.

**Suggested check**

Test a target just below positive pi against a pointer just above negative pi. A matching symbol near the seam should earn the centre bonus.

**New game idea**

Tune a mechanical observatory by choosing the correct lens and striking a rotating alignment mark.

### [Box Trial](../projects/box-trial/index.html)

Source locations include `touch L383`, `jumpTo L358`, `project L417`, `handle L367`.

Invert the displayed floor transform before dashing, limit travel and accept a timed counter only inside the marked pad.

**Dependencies**

Supply floor and canvas coordinates, the selected projection, position, pad, cooldowns, shot timer and drawing context.

**Guardrail**

The parent pointer handler already converts display pixels to canvas units. Avoid scaling twice and preserve the strict distance below 63.

**Suggested check**

Round trip a nearby pad through both views. When 0.54 seconds remain, a distance of 62 qualifies for a counter and 63 does not.

**New game idea**

Deflect incoming signals from a projected factory floor where each pad opens for a short window.

## Puzzles

### [Diya Lights · Petal Courts](../projects/diya-lights/index.html)

Listed as **Diya Lights**. Source locations include `affected L236`, `flip L242`, `begin L264`.

Build a solvable toggle field by starting lit and applying reversible moves. Each tile can affect orthogonal or diagonal neighbours.

**Dependencies**

Supply board width, a Boolean array, diagonal indices and stage definitions. Separate button construction from the random scramble.

**Guardrail**

The generation move count provides a known solution length. It does not establish an optimal path. Bound retries for new stage sizes.

**Suggested check**

Flip an edge tile twice and compare the complete board. Replay the recorded scramble on the starting board and expect every lamp lit.

**New game idea**

Create a greenhouse shade puzzle where diagonal and straight shutters redirect sunlight.

### [Crate Yard · Manifest 05](../projects/crate-yard/index.html)

Listed as **Crate Yard**. Source locations include `move L298`, `undo L308`.

Apply a directional step or a single crate push and keep a snapshot of the player and boxes for undo. Warn about trapped corners.

**Dependencies**

Provide a wall bordered flat map, four direction offsets, player index, parallel box and goal arrays and a history stack.

**Guardrail**

The wall border prevents row wrapping. Corner detection is a local warning and cannot establish that every other position is solvable.

**Suggested check**

Push into another box and check history stays unchanged. Undo a valid push and verify the player and every crate return together.

**New game idea**

Organise fragile observatory mirrors onto matching mounts without pulling or stacking.

### [Quiet Field · The Gardener’s Glove](../projects/quiet-field/index.html)

Listed as **Quiet Field**. Source locations include `around L225`, `spread L231`, `deducible L240`, `plant L256`.

Protect the opening cell and its neighbours, flood open clear patches and simulate local deductions to prefer boards that can be solved logically.

**Dependencies**

Supply square size, total hazards, grid indices, neighbour counts and sets for opened, marked and hazardous cells.

**Guardrail**

The 160 attempt loop retains its last board even if deduction fails. Add a checked fallback before promising a guess free mode.

**Suggested check**

Exercise corner and centre starts on both sizes. Confirm zero adjacent hazards and force exhaustion to test the fallback separately.

**New game idea**

Survey a submerged ruin by using sonar counts to identify fragile floor tiles.

### [Earth Forge · Afterglow](../projects/afterglow/index.html)

Source locations include `valid L219`, `move L347`, `back L344`.

Grow a nonrepeating path through selected cells. Reaching the exit early or running out of valid neighbours closes the path and offers limited undo.

**Dependencies**

Supply a row stride, list of allowed cells, path, exit, undo budget and callbacks for feedback and drawing.

**Guardrail**

The first and last entries in the map determine the endpoints. Check a new layout for a complete traversable route before shipping.

**Suggested check**

Attempt a row wrap and a revisit, then enter the exit early. Undo must reopen input and remove only the final cell.

**New game idea**

Trace an electrical inspection route that must cover every relay before reconnecting power.

### [Pigment Thief](../projects/rang/index.html)

Listed as **Paint a Patti · Rang Mahal**. Source locations include `init L112`, `act L115`, `reset L113`.

Generate a target by pouring around three pots in a cycle. Snapshot the previous quantities so a transfer can be undone.

**Dependencies**

Carry three nonnegative counts, the cyclic successor rule, target vector, step counter, total moves and a snapshot stack.

**Guardrail**

The UI disables empty pots and unavailable undo. Enforce both in the extracted rule function. A generated target may be reachable in fewer pours.

**Suggested check**

Transfer from Blue to Red and undo. Assert a total of nine drops after every action and reset the history on a completed mural.

**New game idea**

Balance fuel among three satellites linked by a one way transfer circuit.

### [Cinder Court](../projects/cinder/index.html)

Source locations include `slide L342`, `handle L363`.

Slide to a wall, collect distinct flame bits in transit and spend a collected flame to break a barricade where motion stops.

**Dependencies**

Supply a bordered character grid, unit direction and a state of x, y, collected flame mask and broken wall mask.

**Guardrail**

The current traversal loop is capped at fourteen iterations and the exit expects both wall bits. Revisit both constants on larger maps.

**Suggested check**

Cross the same flame twice and confirm no duplicate credit. Break a wall, stop on its tile and keep the next wall closed until another flame is collected.

**New game idea**

Move a maintenance drone down ice tunnels where unique battery cells power locked bulkheads.

### [Mudra Garden](../projects/mudra/index.html)

Source locations include `init L338`, `handle L345`, `route setup L325`.

Build a reverse breadth first table from the three lamp goal. Sample states at an exact move distance and look up the next hint or a budget failure.

**Dependencies**

Port the route and queue construction immediately before init, all three spell vectors, modulo four arithmetic and the target key 333.

**Guardrail**

The map is built once from the spell set. Rebuild it if the goal or moves change and reject empty difficulty buckets.

**Suggested check**

For every reachable nonterminal key apply its recorded hint. Verify the new key has distance one less. Exhaust the budget on an unsolved position.

**New game idea**

Design a three channel radio tuning puzzle with guaranteed shortest move counts and a single hint.

## Memory

### [Echo Tiles · Mirror Tide](../projects/echo-tiles/index.html)

Listed as **Echo Tiles**. Source locations include `watch L301`, `choose L310`, `press L325`.

Present a timed sequence, then let the player choose forward recall or a reversed copy for double score.

**Dependencies**

Keep sequence, phase, cursor, lives and two timer handles together. Replace glow and show with application specific feedback.

**Guardrail**

Input is accepted only in the input phase. Cancel playback timers on interruption and reverse a copy to keep later rounds consistent.

**Suggested check**

Pause in the middle of a flash and resume. Replay three signs backwards and verify 60 points and an unchanged original sequence.

**New game idea**

Teach crane signals where repeating a dispatch clears a shift and reversing it earns an extra contract.

### [Gesture Arcade](../projects/gesture/index.html)

Source locations include `newSet L329`, `handle L340`.

Switch between a fixed teaching sequence and growing random challenges. Every answer must counter the displayed pose using a three symbol cycle.

**Dependencies**

Supply the pose list, choice of mode, sequence index, phase, review allowance, hearts and points.

**Guardrail**

Review is available once per duel set and costs up to 40 points. Keep the current index on an incorrect answer.

**Suggested check**

Submit an incorrect pose in teaching mode and check lives stay unchanged. In duel mode a miss costs one heart without advancing the slot.

**New game idea**

Train a courier to read harbour flags and signal a safe route using the counter for each flag.

### [Earth Forge · The Four Schools](../projects/dojo/index.html)

Source locations include `deal L201`, `study L214`, `act L376`.

Build four lessons of three moves, hide them for recall and keep the current step on a miss while reducing lives.

**Dependencies**

Supply a lesson deck, move labels, level and step indices, phase, remaining lives and hint policy. Route feedback to the learner view.

**Guardrail**

The first two moves differ but the third may repeat. Limit guesses to the perform phase and preserve the deck on retry.

**Suggested check**

Miss the second move, then correct it. Check that the third move remains available and three successes advance exactly one lesson.

**New game idea**

Teach emergency hand signals with a study phase and a choice between extra hints and extra attempts.

### [The Shadow Stall](../projects/silhouettes/index.html)

Listed as **Paint a Patti · Silhouette Studies**. Source locations include `stamp L94`, `init L97`, `act L99`.

Represent handle side, lid and foot as independent bits. Generate direct matches and mirror challenges by toggling the two handle bits.

**Dependencies**

Use valid feature masks, an SVG outline builder, shuffled alternatives and a reveal phase. Carry the required feature across a turn.

**Guardrail**

Only masks with one handle are sampled. Two handles or no handles would make the mirror identical and could duplicate a choice.

**Suggested check**

Enumerate all eight source masks. Applying XOR 3 twice must restore each mask and preserve the two decoration bits.

**New game idea**

Identify reverse impressions on handmade seals where orientation changes but decoration stays fixed.

## Reasoning

### [Second Source](../projects/ay/index.html)

Listed as **Andhbhakt ya Deshbhakt**. Source locations include `init L129`, `draw L130`, `act L136`.

Randomise the decisive document and truth value independently. Award a point for the evidence choice and another for the verdict.

**Dependencies**

Create case records with headline, supporting and contradicting accounts, a distractor and a rationale. Track selection separately from result.

**Guardrail**

Keep the distractor neutral for both versions. If external authors provide cases, render their content as text instead of interpolating it into markup.

**Suggested check**

For one file exercise all four evidence and verdict combinations. Expect totals of zero, one, one and two with a single reveal.

**New game idea**

Train a field scientist to compare fictional sensor logs before approving a discovery.

### [Missing Dates](../projects/sabha/index.html)

Listed as **SABHA**. Source locations include `init L136`, `draw L137`, `act L143`.

Start from two sorted anchors and ask for the gap where a new event belongs. Insert at the correct index even after an incorrect guess.

**Dependencies**

Use archive entries keyed by year, a shuffled deck, ordered timeline, feedback phase and one decade clue.

**Guardrail**

Insertion counts strictly earlier years. Duplicate years need a secondary key or an explicit rule accepting ties.

**Suggested check**

Try a date earlier than all anchors, a date in the middle and a later date. Miss one placement and verify the rail still sorts correctly.

**New game idea**

Reconstruct a fictional expedition log from specimen dates and a limited season clue.

### [One False Seal](../projects/original/index.html)

Listed as **Paint a Patti · Original**. Source locations include `init L103`, `draw L104`, `act L105`.

Build two consecutive candidate numbers and three shuffled statements with exactly one contradiction. Reveal why the selected statement succeeds or fails.

**Dependencies**

Provide the number range, parity clue, a statement builder that tags truth and a stable mapping from speaker to shuffled claim.

**Guardrail**

The current clue distinguishes consecutive numbers. More candidates can make parity insufficient, so verify uniqueness after changing the range.

**Suggested check**

Enumerate hidden numbers 1 through 9. Confirm the candidates contain the answer, parity identifies one candidate and just one claim is false.

**New game idea**

Investigate a fictional lab anomaly by finding the single report inconsistent with an instrument reading.
