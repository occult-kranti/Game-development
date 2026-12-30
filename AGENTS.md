# Working in the Gameslop studio

Use this repository as the common index for Gameslop production. Start with README.md, the target project brief, and the reuse matrix. Choose the closest existing mechanic before making a new system. Explain what was reused and which constraints changed.

- For experiments, tools/start.py creates a separate work copy. Preserve adopted games and their prior release evidence.
- Keep artwork traceable. Record the source, owner, scale, export settings, rights and visible consumers. Use the relevant folder guide for editable sources.
- Keep the directory guide and local finder current when a game changes. Update the source record, approved hash and per-game notes together. Add a README to a new shared directory.
- For release work, follow reporting/README.md. Distinguish observed play, scripted simulations, proposed tests and unverified hardware behavior.
- Use the checks in tools/README.md for affected systems. Rebuild derived assets from their sources and inspect the diff.

The checkout is public. Keep unreleased games, raw submissions, private working files, private storage links and any credentials outside the public tree. Use the restricted production folder for internal handoff. Publishing these files and deploying the live game service are separate operations.

<!-- safe-sync:start -->
## Saving work to GitHub: every change, every time

Before you end a turn in which you changed anything here, run:

```sh
python3 .github/sync/save.py "what changed, in a few words"
```

It checks for passwords, keys and user data, commits, brings in newer work, and pushes. Then act on what it prints:

- **Saved**: done.
- **BLOCKED**: take the value or file out and use an environment variable's name instead. Never switch the check off or go round it with a plain `git push`. For a false alarm only, add the id it shows to `allow` in `.github/sync/config.json` with a reason, and tell the owner.
- **CONFLICT**: someone else changed the same lines. Your work is safe on the `conflict/` branch it names. Merge by hand, keep both sides' changes, save again, and tell the owner.
- **NOT PUSHED YET**: run `python3 .github/sync/save.py --push` again before you finish.

Never force-push, rewrite pushed commits, or delete a branch. Never commit passwords, keys, `.env` files, database contents or user data: list only the names of the keys that are needed.
<!-- safe-sync:end -->
