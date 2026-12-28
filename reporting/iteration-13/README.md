# Gameslop 13 · The first move and the second try

[Play the collection](https://gameslop.occultkranti.com/play) · [All 35 changes](games.md) · [Canvas samples](../../renders/play-13.webp) · [Source briefs](../../projects/) · [Offline pack](../../releases/Gameslop-13-offline.zip)

The first question for a player is simple. What can I do right now? In **Confluence**, Take summit starts the match and sends the captain toward the ring. In **Yuga**, the highlighted guardian gets a matching offer in the first deal. In **The Dawn Route**, the first ward is viable. Each opening shows an immediate consequence before asking for a long-term plan.

The second attempt should invite a different decision. Five clean pickups in **Kat Gaya** earn ₹300, but honking to clear a dangerous lane breaks the chain. In **Afterglow**, try reaching the star in time or cross in reverse. In **Quiet Field**, a matching flag count lets a player dig several plots in one tap. A misplaced flag may cost the glove. Each risk follows a rule the player can see.

## What shipped

- 24 main editions and 11 alternate editions received changes. The [game log](games.md) records mechanics, feedback and replay guidance per edition. The [machine-readable handoff](changes.json) contains the objective, action, replay prompt and implementation summary for each ID.
- The Gameslop home feature and edition details use the objective and a short instruction. An existing game link still opens the player directly. Each solo edition signals its ending. The player checks for prior input and for the active sandbox before awarding a local stamp. Winning is optional. Pausing, opening help and reaching an intermediate board do not qualify on their own.
- A player can open **Next try** after a result. **My games → Stamped** lists distinct editions finished in this browser. Privacy settings can clear stamps. Stamps never go to the server or count as extra plays. Direct standalone files do not have the website’s shelf.
- The site's three multiplayer games, classic links and creator submissions remain separate. This release changes the public game editions. It does not redesign online rules or import any competitor assets.

## What informed the work

[Comparison matrix](artdirection.csv) · [Scope of the comparison](artdirection.md) · [First play studies](experience-sources.md) · [Five review records](rules-v13.csv) · [Source and license register](../../references/)

The comparison covers 32 distinct published games and 21 technical candidates. Picked for a specific problem, each comparator is an example to reason from. The technical stack column describes **our** implementation. The source anchors in this study refer to release 12. [Current source locations](../../reuse/reuse-matrix.csv) track this release. The published descriptions establish premises and developer credits. They cannot reveal internal engine design or demonstrate that a mechanic increases retention.

For the fundamentals we used the perspective-taking questions in [Schell Games’ overview](https://www.schellgames.com/art-of-game-design), the developer discussion of [introducing concepts in sequence](https://iwataasks.nintendo.com/interviews/wii/mario25th/2/2/) and [Apple’s first-launch session](https://developer.apple.com/videos/play/wwdc2017/816/). For feedback and rendering we used [Steve Swink on predictable response](https://www.gamedeveloper.com/design/principles-of-virtual-sensation) and [Riot’s discussion of shader clarity](https://www.riotgames.com/en/news/valorant-shaders-and-gameplay-clarity). The practical rule is to keep the outcome tied to the input. Cinder Court previews stops with its real slide function. Mudra displays the same lantern transition it commits. Fixed-step collision and input validation stay separate from effects.

Reviews were consulted through indexed excerpts on 28 December 2026 UTC. Four critic accounts and one self-selected player discussion cover four games. Publication dates and platforms are recorded where available. Exact builds, player experience and locale were not consistently supplied. These accounts include praise and criticism. They are too small and too old to measure incidence. Official pages support premise checks only.

| Record | Design risk and decision | Owner | Acceptance check |
|---|---|---|---|
| A · Mini Metro | An obvious first input can hide the correction. Show a legal destination before the move. | Arcade | In Cinder Court compare slide previews against the actual stops. Check an undo and a new route. |
| B · Downwell | A palette can obscure danger. Use a countdown and an arrowhead in Neon Invaders. | Arcade | Interrupt a marked shot and verify the volley is cancelled. Contrast in outdoor light needs a device. |
| C · Downwell | An extra button can distract from a familiar action. Reward restraint on the existing horn. | Arcade | A sixth pickup after a honk starts a new chain. Check the fifth clean slip and its ₹300 bonus. |
| D · Balatro | A menu can bury the first decision. Start with a highlighted guardian and a playable pair. | Strategy | Try every guardian. Preview gains without changing the inventory. Verify the first offer can light a lamp. |
| E · Baba Is You | Compounding rules can leave a player stranded. Calculate the next push from the current yard. | Puzzles | Solve the five docks, test a detour and inspect failure at a dead end. A search cutoff must not count as victory. |

## Verification and remaining questions

[Timed work log](panel.csv) · [Ten checks per edition](rounds.csv) · [Hosted files](routes.csv) · [Studio checks](../validation.txt)

[Replay the tests](../../tools/simulations/) · [Reuse the new mechanics](../../reuse/second-run.md)

The final packaged build passed 68 website tests, including cross-window isolation, clearing stamps and storage denial. The pre-release test also observed at least ten terminal events per title across separate simulated game sessions. Every public game document returned with a sandbox policy. A browser preview relay timeout prevented a rendered browser check.

Five agents split 50 timed phases. Two reviewed the catalogue and three owned groups of 10, 10 and 15 games. Agents rotated because only three could run together. The work log records actual times. Strategy round 9 exceeded the 60-second limit at 86.4 seconds during a session interruption. The 350 game checks are separate scripted simulations, ten per edition. They use seeded inputs, staged states, jsdom, canvas stubs or native canvas, and modelled portrait dimensions. Some checks exercise several replays. This is not a study of 350 players.

The route ledger compares anonymous HTTP responses to the built worker. The round ledger identifies standalone files by hash. Hosted documents include the player bridge, so their hashes differ. The simulations do not measure frame rate, real touch latency, screen reader use or network reliability.

For a first-play study, assign a fresh player to one version of one game on a specific device. Do not coach. Observe the first deliberate game action, an error and recovery, whether the person can explain the goal and whether they voluntarily try again. Record interruptions and forced replays separately. Compare against the prior build at matched screen sizes. A start count alone cannot tell us enjoyment, completion or retention.
