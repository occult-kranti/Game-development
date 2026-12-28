// Integer commands are sampled on simulation ticks, never animation timestamps.
const UINT_MAX = 0xffffffff;
function checkSeed(value) {
  if (!Number.isInteger(value) || value < 0 || value > UINT_MAX) {
    throw new RangeError('Expected an unsigned 32-bit seed');
  }
  return value;
}

export function seeded(seed) {
  let state = checkSeed(seed);
  // Same recurrence as the early-edition test harness. One stream per concern.
  return function next() {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export function recordRun(seed) {
  checkSeed(seed);
  const commands = [];
  return {
    push(tick, command) {
      if (!Number.isSafeInteger(tick) || tick < 0 || tick < (commands.at(-1)?.[0] ?? 0)) {
        throw new RangeError('Expected nondecreasing, nonnegative ticks');
      }
      if (!Number.isSafeInteger(command)) throw new TypeError('Expected an integer command');
      if (commands.length >= 65536) throw new RangeError('Run is full');
      commands.push([tick, command]);
    },
    snapshot() {
      return {format: 1, seed, commands: commands.map(pair => pair.slice())};
    }
  };
}

export function readRun(run) {
  if (run?.format !== 1 || !Array.isArray(run.commands) || run.commands.length > 65536) {
    throw new TypeError('Invalid run');
  }
  const validator = recordRun(run.seed);
  const steps = new Map();
  for (const pair of run.commands) {
    if (!Array.isArray(pair) || pair.length !== 2) throw new TypeError('Invalid command');
    const [tick, value] = pair;
    validator.push(tick, value);
    if (!steps.has(tick)) steps.set(tick, []);
    steps.get(tick).push(value);
  }
  return {seed: run.seed, at: tick => steps.get(tick)?.slice() ?? []};
}
