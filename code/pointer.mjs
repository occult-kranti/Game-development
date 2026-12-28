// The angle is the clockwise CSS rotation of the rendered canvas in degrees.
export function canvasPoint(event, rect, width, height, angle = 0) {
  if (!Number.isInteger(angle) || angle % 90 !== 0) {
    throw new RangeError('Only quarter turns are supported');
  }
  const {left, top, width: w, height: h} = rect;
  if (![left, top, w, h, width, height, event.clientX, event.clientY].every(Number.isFinite)
      || Math.min(w, h, width, height) <= 0) return null;
  const u = (event.clientX - left) / w;
  const v = (event.clientY - top) / h;
  const [x, y] = [[u,v], [v,1-u], [1-u,1-v], [1-v,u]][((angle / 90) % 4 + 4) % 4];
  const clamp = t => Math.min(1, Math.max(0, t));
  return {x: clamp(x) * width, y: clamp(y) * height, inside: u >= 0 && u <= 1 && v >= 0 && v <= 1};
}

export function bindPointer(element, {
  width = element.width, height = element.height, angle = 0,
  start, move, end, cancel
}) {
  let owner = null;
  const point = event => canvasPoint(event, element.getBoundingClientRect(), width, height,
    typeof angle === 'function' ? angle() : angle);
  function finish(p) {
    if (owner === null) return;
    const id = owner;
    owner = null; // release may synchronously report lost capture
    try { element.releasePointerCapture?.(id); } catch { /* already released */ }
    if (p) end?.(p);
    else cancel?.();
  }
  const events = {
    pointerdown(event) {
      if (owner !== null || event.button !== 0) return;
      const p = point(event);
      if (!p?.inside) return;
      owner = event.pointerId;
      event.preventDefault();
      try { element.setPointerCapture?.(owner); } catch { /* detached target */ }
      start?.(p);
    },
    pointermove(event) {
      if (event.pointerId !== owner) return;
      const p = point(event);
      if (p) move?.(p);
      else finish();
    },
    pointerup(event) {
      if (event.pointerId === owner) finish(point(event));
    },
    pointercancel(event) {
      if (event.pointerId === owner) finish();
    },
    lostpointercapture(event) {
      if (event.pointerId === owner) finish();
    },
    pointerleave(event) {
      if (event.pointerId === owner && !element.hasPointerCapture?.(owner)) finish();
    }
  };
  for (const [type, fn] of Object.entries(events)) element.addEventListener(type, fn);
  return {
    cancel: () => finish(),
    destroy() {
      for (const [type, fn] of Object.entries(events)) element.removeEventListener(type, fn);
      finish();
    }
  };
}
