(() => {
/**
 * Folds: twelve folded sarees in a pile. The one under the pointer slides out
 * of the pile and those above it lift a little, staggered outwards from it on
 * the 700ms curve. Each saree shows the two turns of its fold and its woven
 * border, at a different place on each. The slider is how far one slides.
 */
const {
  Cam, clamp, facing, fit, open, poly, prism, proj, put, rings, ringAt, run, seg, solid,
  tdone, tset, tval, tween, disposer, mk, pointer, reflect, register,
} = HL;

const N = 12, W = 92, D = 62, TH = 6.6, GAP = 1.1, PITCH = TH + GAP, STEP = 34, LIFT = 3;
// a hand-stacked pile: every saree sits a little off the one below it, [dx, dy], bottom first
const OFF = [[0, 0], [2, -1], [-1, 1.5], [1.5, 2], [-2, 0], [0.5, -1.5], [2.5, 1], [-1.5, -0.5], [1, 2], [-0.5, 0], [2, -1], [-1, 3]];
// where each saree's border runs, and how wide it is
const BAND = [[14, 10], [66, 9], [22, 7], [58, 12], [12, 8], [68, 8], [30, 9], [16, 12], [62, 7], [24, 10], [64, 10], [16, 11]];

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let pull = value;
  const C = Cam(45, 0.5, 1.62), top = N * PITCH;
  // fitted with a saree fully out at the slider's far end, so nothing leaves the frame
  fit(C, [[0, 0, 0], [W, D + 44, 0], [W, 0, 0], [0, D + 44, 0], [0, 0, top + LIFT], [W, 0, top + LIFT]], 200, 164);
  const P = proj(C), front = facing(C);
  const g = mk("g", {}, svg);
  reflect(svg, g, P, front, rings(0, 0, W, D, 7, 1.4)[0], 0, 14);

  const items = OFF.map(([dx, dy], i) => {
    const s = solid(g);
    return { s, turn: mk("path", { class: "nf lo" }, s.g), band: mk("path", { class: "nf lo" }, s.g), dx, dy, y: tween(i === N - 1 ? 5 : 0), z: tween(0), last: "" };
  });

  function draw(i, out, lift) {
    const it = items[i], key = out + "/" + lift;
    if (it.last === key) return;
    it.last = key;
    const x0 = it.dx, y0 = it.dy + out, z0 = i * PITCH + lift, z1 = z0 + TH, [bx, bw] = BAND[i];
    const [ring, inner] = rings(x0, y0, x0 + W, y0 + D, 7, 1.6);
    put(it.s, prism(P, front, ring, inner, z0, z1));
    it.turn.setAttribute("d", open(ringAt(P, run(ring, front), z0 + TH * 0.5)));
    it.band.setAttribute("d", [bx, bx + bw].map((b) => open([P(x0 + b, y0 + 1.6, z1), P(x0 + b, y0 + D, z1), P(x0 + b, y0 + D, z0)])).join(""));
  }

  // The hit test reads the pile's resting walls: how high above the ground edge the point is, at its own x.
  const L = P(0, D, 0), M = P(W, D, 0), R = P(W, 0, 0), up = L[1] - P(0, D, 1)[1], B0 = P(0, 0, 0);
  const line = (a, b, x) => a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0]);
  function hit([x, y]) {
    if (x < L[0] - 4 || x > R[0] + 4) return -1;
    const near = x < M[0] ? line(L, M, x) : line(M, R, x), far = x < B0[0] ? line(L, B0, x) : line(B0, R, x);
    if (y > near + 6 || y < far - top * up - 6) return -1;
    return clamp(Math.floor((near - y) / up / PITCH), 0, N - 1);
  }

  const loop = register(stage, (_dt, now) => {
    let moving = false;
    items.forEach((it, i) => { draw(i, tval(it.y, now), tval(it.z, now)); if (!tdone(it.y, now) || !tdone(it.z, now)) moving = true; });
    return moving;
  });
  bag.add(loop.unregister);

  let act = -1;
  function pose(from) {
    const now = performance.now();
    items.forEach((it, i) => {
      const wait = Math.abs(i - from) * STEP;
      tset(it.y, act < 0 ? (i === N - 1 ? 5 : 0) : i === act ? pull : 0, now, wait);
      tset(it.z, act >= 0 && i > act ? LIFT : 0, now, wait);
      const lit = act < 0 ? i === N - 1 : i === act;
      it.s.sil.classList.toggle("hi", lit);
    });
    loop.wake();
  }
  /** Slides saree a out (-1 puts them all back); the stagger spreads from it, or from the one let go. */
  function setActive(a) {
    if (a === act) return;
    const from = a >= 0 ? a : act;
    act = a;
    pose(from);
    read.textContent = a < 0 ? "rest" : String(N - a).padStart(2, "0");
  }
  pose(N - 1);

  bag.add(pointer(stage, { move: (p) => setActive(hit(p)), down: (p) => setActive(hit(p)), leave: () => setActive(-1) }));
  bag.add(() => svg.replaceChildren());
  return { set: (v) => { pull = v; if (act >= 0) pose(act); }, pick: (n) => setActive(n < 0 ? -1 : N - 1 - n), destroy: bag.dispose };
}

hairline({
  name: "folds",
  means: "Twelve folded sarees in a pile: the one under the pointer slides out, and those above it lift in turn.",
  rules: [1, 2, 8, 9],
  range: [16, 28, 44],
  tour: [[150, 150], [230, 190], [170, 210], null],
  mount,
});
})();
