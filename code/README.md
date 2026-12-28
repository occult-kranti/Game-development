# Small game modules

These modules handle one round at a time. Copy the parts you need or use [Dusk Ferry](../starters/dusk-ferry/index.html) to see all three together. The modules have no package dependencies. Tests and the offline bundling script use Node 20 or newer.

Run from the repository root.

```sh
node --test code/kit.test.mjs
node code/sync-starter.mjs --check
```

## Reproduce a run

[replay.mjs](replay.mjs) provides a seeded number stream and a small command log. Call the stream in the same order for a given simulation. Use another seed for decoration. For example, this script reproduces an entire crossing in Node.

```sh
node --input-type=module <<'JS'
import {seeded,recordRun,readRun} from './code/replay.mjs';
import {course,cross,interval} from './starters/dusk-ferry/rules.mjs';
const run = recordRun(417);
const plan = course(seeded(417));
plan.route.forEach((lane,i) => run.push(i*interval,lane));
const playback = readRun(JSON.parse(JSON.stringify(run.snapshot())));
const game = course(seeded(playback.seed));
for (let t=0; cross(game,t,playback.at(t)[0]); t++) {}
console.log(game.caught); // 12
JS
```

- Give `seeded` an unsigned 32-bit integer. It returns a function yielding numbers from zero up to but excluding one.
- Use `push(tick,command)` with nondecreasing nonnegative simulation ticks and integer commands. Snapshots are copies. The format is version 1 with a seed and an array of at most 65,536 pairs. `at(tick)` returns an independent list in entry order. Missing ticks give an empty list.
- Store the game rules version separately when carrying a recording between releases. The starter samples a single destination per tick and records it only when consumed. Keep raw event coordinates and account data out of recordings.
- The stream is for reproducibility. Do not use it for security or treat scores from untrusted recordings as verified. Bound input size before parsing and validate command meaning in the game.

The separation of gameplay randomness and decorative detail comes from [Kat Gaya](../projects/kat/index.html), specifically `init`, `step`, `noise` and `plate`. The old game calls `Math.random` during play. The module adds an explicit stream and a command log.

## Map screen touches

[pointer.mjs](pointer.mjs) adapts [Gate Flight](../projects/flight/index.html) functions `point`, `capture` and `touch`. It retains one pointer, attempts capture and ignores other fingers. [Cinder Court](../projects/cinder/index.html) uses `touch` to commit a slide on release. Its cancellation path illustrates why losing capture must clear the origin without committing a move.

```js
import {bindPointer} from './code/pointer.mjs';
const pad = document.querySelector('canvas');
pad.style.touchAction = 'none';
let drag = null;
const input = bindPointer(pad, {
  width: 540, height: 638, angle: 0,
  start: p => { drag = p; },
  move: p => { drag = p; },
  end: p => { console.log('Released', p.x, p.y, p.inside); drag = null; },
  cancel: () => { drag = null; }
});
// During pause call input.cancel(). On teardown call input.destroy().
```

For one event use `canvasPoint(event, element.getBoundingClientRect(), width, height, angle)`. Pass the logical world dimensions and the rendered element's actual rectangle. Results clamp to the world boundaries. Check `inside` before converting an edge to a grid index. A hidden or zero-sized canvas returns null. Clockwise CSS rotations in multiples of 90 degrees are supported, including negative values. The binding also accepts an angle getter. Rotated drawing contexts, padding, letterboxing, skew and perspective require a separate camera or content transform. Cancel the gesture on orientation changes if the mapping changes mid-drag.

## Advance time

[clock.mjs](clock.mjs) follows `start`, `pause` and `frame` in [Neon Invaders](../projects/stereo/index.html). Its accumulator gives every update the same duration even when presentation rates differ.

```js
import {fixedClock} from './code/clock.mjs';
let distance = 0;
const loop = fixedClock({
  step(tick,dt) { distance += 90*dt; return tick < 599; },
  paint(completedTicks) { console.log(completedTicks, distance); }
});
loop.resume();
```

The first frame establishes time zero. Updates are zero-based at 60 Hz by default. Returning false stops the clock after that update and paints the final state. `pause()` cancels the outstanding frame, `resume()` keeps the tick and fractional remainder, and `reset()` stops at tick zero. Reset your game model separately. Supply `hz`, `maxSteps`, `request` and `cancel` for other timing budgets or tests. The default eight-step cap drops excess elapsed time after stalls. This suits a local game with fair pauses. A wall-clock deadline needs its own time source.

## Verification

Eight tests cover replay copies and malformed input, quarter turns, cancellation and lost capture, bounded catch-up, pause, deterministic playback, bundle freshness, and a complete standalone run through replay and reset. The default page test uses a minimal DOM and drawing spy. If the optional native canvas package already exists locally, run `RENDER_NATIVE=1 node --test code/kit.test.mjs` to exercise actual Canvas 2D drawing. Neither mode measures layout or physical input.
