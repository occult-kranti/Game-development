# Dusk Ferry

Open [dusk-ferry/index.html](dusk-ferry/index.html) directly in a recent browser. The page includes all art and code and works offline. The same HTML can run inside an iframe restricted to `sandbox="allow-scripts"`. No local server, build, login, audio, network connection or storage access is needed.

## Play a crossing

Choose **Cast off** and bring the ferry into the lantern's channel as the gold bar empties. Tap a channel on the water, drag across the water, choose a large button, press 1–3, or use the left and right arrows. The ferry needs a little over half a second to cross the full distance. The next channel is announced so you can plan a long move.

Each round lasts 24 seconds of simulation. Collect eight of twelve lanterns to light the harbour. **Pause**, P or Escape stops the clock. Returning from another tab leaves the round paused. **Less motion** holds lanterns and wake still while the progress bar keeps time. The checkbox starts from the device motion preference.

After docking, **Try again** repeats the same route, **Watch run** plays the recorded inputs, and **New route** advances the seed. The recording stays in memory and disappears when you reload or choose another route.

## Build your own edition

1. Copy the complete HTML for a standalone prototype. Change the title, goal copy, lane names, colour palette or drawing functions to suit the game.
2. For rules changes, work in [rules.mjs](dusk-ferry/rules.mjs). The function `course` generates twelve nonrepeating adjacent destinations using an injected stream. `cross` consumes the selected lane on a fixed tick. The ferry moves at most nine world units per tick, and collection requires a distance of at most 48 at the crossing. Check the displayed goal, duration, channel spacing, progress and test expectations when changing these constants.
3. Change the input, replay or timing helpers in [code](../code/README.md). The marked section of the HTML is generated. Keep custom changes outside it. The synchroniser is intentionally limited to the listed import-free modules with named function or const exports. Update the target in the synchroniser for a differently named fork.
4. From the repository root, rebuild the marked section and test the result.

```sh
node code/sync-starter.mjs
node code/sync-starter.mjs --check
node --test code/kit.test.mjs
```

## Design references

| Earlier edition | Reused idea | Adaptation |
| --- | --- | --- |
| [Kat Gaya](../projects/kat/index.html) | `touch` selects a lane while `step` moves the vehicle toward it | `aim` and `cross` distinguish steering intent from contact position. |
| [Gate Flight](../projects/flight/index.html) | `point` scales input and `step` judges a gate at a deadline | The countdown resolves every 120 ticks, independent of paint rate. |
| [Neon Invaders](../projects/stereo/index.html) | `plate` caches painted scenery and `frame` drives updates | A seeded painted seascape occupies a separate canvas and the simulation clock owns each tick. |
| [Cinder Court](../projects/cinder/index.html) | `clearInput` prevents an interrupted gesture carrying into another state | Pause cancels the active pointer and discards unconsumed steering. |

## Check on devices

Test the narrowest phone first with browser controls open. Confirm that water, steering and pause stay reachable together. Enable reduced motion, drag across a channel boundary and switch tabs. Check that resume preserves the countdown and that replay finishes with the same catch count. Verify keyboard focus and text wrapping with larger system text. The included offline suite checks state and rendering calls. Physical touch, visual composition and screen reader behaviour still need device review.
