# Reusing guidance and rewards

Use a forecast to explain a decision the player can still change. Connect the cue to the same rule that will resolve the action. A preview can be useful without exposing a hidden answer. The following are release 13 implementations.

| Technique | Code to open | Important constraint | Test when porting |
|---|---|---|---|
| Reachability after a move | [Crate Yard · liveRoute](../projects/crate-yard/index.html#L312) | A node holds worker position and **ordered** box positions. A reverse pull search rejects areas a specific box cannot leave. The A* estimate sums pull distances and omits walking. | Clear the last dock, deviate and request a new hint. A cutoff at 30,000 expansions is inconclusive. Keep Undo available. |
| Fewest moves remaining | [Rang · poursLeft](../projects/rang/index.html#L97) | Three bowls share nine drops. The finite state space has 55 distributions. Changing the total changes the search size. | Check every target, then change a goal and verify undo refreshes the budget. |
| Feasible future turns | [The Dawn Route · reachable](../projects/andolan/index.html#L114) | Sorted meeting choices prune repeated orders. This relies on order-independent signature additions. | A new rule that decays a signature would require searching order again. |
| Honest uncertainty | [The Indigo Table · possibleBlind](../projects/clay/index.html#L122) | Use only the public suit and parity. Remove visible tiles. Include the blind bonus in the range. | For two hidden tiles consistent with the same clues, the preview must be identical. |
| Mirror a shot | [Paddle Duel · returnGuide](../projects/paddle-duel/index.html#L203) | Fold the time-projected intercept over a double rail span. This assumes constant speed between straight rail bounces. | Compare both rails and multiple rebounds. Replace this shortcut if spin changes velocity in flight. |
| Project curved or damped travel | [Cue Circuit · forecast](../projects/cue/index.html#L280) | Simulate a copy of the ball in fixed steps of 1/240 second. Advance a separate ring index. | Aim for a rail, cancel, and verify launch position and budget have not changed. |
| Preview a reversible action | [Mudra · projectPose](../projects/mudra/index.html#L334) and [Cinder Court · slide](../projects/cinder/index.html#L342) | Compute a possible state with the real move rule. Do not spend a move or write undo history. | Project an overflow and a cracked obstacle, then compare the committed values. |
| Make a shortcut risky | [Quiet Field · frontier](../projects/quiet-field/index.html#L267) | Matching the number of flags does not certify their positions. Check hazards when committing. | Place a wrong flag with and without the glove. A scan and a saved mistake share a single allowance. |
| Reward a detour | [Gate Flight · nextStar](../projects/flight/index.html#L348) | A pickup is provisional until the next gate is cleared. | Miss the gate after collecting the star. Check that the bonus does not settle on a later gate. |

## Why these implementations are small

[JavaScript A*](https://github.com/bgrins/javascript-astar) illustrates weighted graph search. A static worker path cannot represent changing box positions. The yard instead uses a state key that includes every box. [Pooltool](https://github.com/ekiefl/pooltool) is a detailed physics reference. The browser pool games use their own lightweight 2D collision rules. [MapSynth](https://github.com/xirtus/Mapsynth) stays in the offline materials workflow. Reuse [prelit tiles](../assets/tiles/) at the intended screen scale. Keep the aiming line, landing markers and clue digits independent of surface detail.

The [technical register](../references/sources.csv) records source revisions and terms. None of these comparisons requires bundling another engine, importing game artwork or making a network call during play.
