// Fixed updates, one paint per frame. No hidden-tab debt or duplicate loops.
export function fixedClock({
  step, paint, hz = 60, maxSteps = 8,
  request = fn => requestAnimationFrame(fn),
  cancel = id => cancelAnimationFrame(id)
}) {
  if (!Number.isSafeInteger(hz) || hz < 1 || !Number.isSafeInteger(maxSteps) || maxSteps < 1) {
    throw new RangeError('Expected a positive integer frequency and catch-up limit');
  }
  let running = false, tick = 0, last = null, due = 0, pending = null, generation = 0;
  function schedule() {
    const epoch = generation;
    pending = request(now => {
      if (!running || generation !== epoch) return;
      pending = null;
      if (last !== null) due = Math.min(maxSteps, due + Math.max(0, now - last) * hz / 1000);
      last = now;
      while (running && due >= 1 - 1e-9) {
        due = Math.max(0, due - 1);
        const more = step(tick++, 1 / hz);
        if (generation !== epoch) return;
        if (more === false) { pause(); break; }
      }
      paint(tick);
      if (running && generation === epoch) schedule();
    });
  }
  function pause() {
    running = false;
    generation++;
    if (pending !== null) cancel(pending);
    pending = null;
    last = null;
  }
  return {
    get tick() { return tick; },
    get running() { return running; },
    resume() {
      if (running) return;
      running = true;
      schedule();
    },
    pause,
    reset() {
      pause();
      tick = 0;
      due = 0;
    }
  };
}
