// Three channels and twelve crossings. Only the simulation owns these values.
export const interval = 120;
export const goal = 8;

export function course(random) {
  const route = [];
  let next = Math.floor(random() * 3);
  for (let i = 0; i < 12; i++) {
    route.push(next);
    next = (next + 1 + Math.floor(random() * 2)) % 3;
  }
  return {route, target: 1, x: 150, passed: 0, caught: 0, lastHit: null};
}

export function cross(state, tick, command) {
  if (state.passed === state.route.length) return false;
  if (Number.isInteger(command) && command >= 0 && command <= 2) state.target = command;
  const delta = state.target * 150 - state.x;
  state.x += Math.max(-9, Math.min(9, delta));
  if ((tick + 1) % interval === 0) {
    state.lastHit = Math.abs(state.x - state.route[state.passed] * 150) <= 48;
    if (state.lastHit) state.caught++;
    state.passed++;
  }
  return state.passed < state.route.length;
}
