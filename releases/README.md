# Public downloads

[Download the 35-game offline pack](https://github.com/occult-kranti/Game-development/raw/refs/heads/main/releases/Gameslop-13-offline.zip) or open the [repository file](Gameslop-13-offline.zip). Extract the whole ZIP and open index.html. Each game also runs directly inside its own folder. Online multiplayer and synchronized accounts use the [live service](https://gameslop.occultkranti.com/).

[Download the studio starter](https://github.com/occult-kranti/Game-development/raw/refs/heads/main/starters/dusk-ferry/index.html) or see its [editing instructions](../starters/). The [Figma board](../figma/field-studies.svg) and [reuse table](../reuse/reuse-matrix.csv) are the other public handoff files.

[SHA256SUMS](SHA256SUMS) lists the four exports. From the repository root, run `sha256sum --check releases/SHA256SUMS`. Each public game has an independent hash in the [catalog](../projects/catalog.csv). The package contains only the approved game HTMLs plus a simple launcher. The [verification ledger](../reporting/) distinguishes scripted checks from device testing.

[Release 13 change log](../reporting/iteration-13/) · [Previous offline pack](Gameslop-12-offline.zip)

For rollback, fetch the previous reviewed commit into a separate directory, verify its checksums, then restore its export through the relevant release process. A source checkout by itself does not change the website.
