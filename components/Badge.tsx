"use client";

import { useEffect, useRef, useState } from "react";

// Patient-monitor vitals card. Every page load picks a rhythm (normal sinus,
// brady, tach, sinus with PVCs, a-fib, or first-degree block) and builds a
// fresh strip for it, the same way the ECG trainer does. The trace sweeps at a
// fixed paper speed, so a faster rate means beats packed closer together, and
// the number is read off the actual beat-to-beat intervals as they scroll by.

const BASE = 34;          // baseline y in the trace viewBox
const SPEED = 78;         // trace units per second (fixed "paper speed")
const STRIP = 325;        // visible width in trace units (~4 seconds)

type Kind = "normal" | "pvc";
type Beat = { x: number; kind: Kind };
type Rhythm = {
  key: string;
  label: string;
  weight: number;
  rate: [number, number];
  jitter: number;          // beat-to-beat variation (0.03 = 3%)
  p: "normal" | "long" | "none";
  pvcEvery?: [number, number];
  fib?: boolean;
};

const RHYTHMS: Rhythm[] = [
  { key: "nsr", label: "Sinus rhythm", weight: 5, rate: [62, 88], jitter: 0.03, p: "normal" },
  { key: "brady", label: "Sinus brady", weight: 2, rate: [48, 58], jitter: 0.03, p: "normal" },
  { key: "tach", label: "Sinus tach", weight: 2, rate: [102, 124], jitter: 0.02, p: "normal" },
  { key: "pvc", label: "Sinus w/ PVCs", weight: 2, rate: [66, 84], jitter: 0.03, p: "normal", pvcEvery: [4, 8] },
  { key: "afib", label: "A-fib", weight: 2, rate: [82, 118], jitter: 0.32, p: "none", fib: true },
  { key: "avb1", label: "1st-degree AVB", weight: 1, rate: [58, 78], jitter: 0.03, p: "long" },
];

const rnd = (a: number, b: number) => a + Math.random() * (b - a);
const ri = (a: number, b: number) => Math.round(rnd(a, b));
const f = (n: number) => n.toFixed(1);

function pickRhythm(): Rhythm {
  const total = RHYTHMS.reduce((s, r) => s + r.weight, 0);
  let t = Math.random() * total;
  for (const r of RHYTHMS) if ((t -= r.weight) <= 0) return r;
  return RHYTHMS[0];
}

// Lay out beats along one loop, long enough that the repeat isn't obvious.
function layout(r: Rhythm) {
  const mean = 60 / rnd(r.rate[0], r.rate[1]);
  const beats: Beat[] = [];
  let x = 40;
  let untilPvc = r.pvcEvery ? ri(r.pvcEvery[0], r.pvcEvery[1]) : Infinity;
  while (x < STRIP * 3 || beats.length < 8) {
    let kind: Kind = "normal";
    let rr = mean * (1 + (Math.random() - 0.5) * 2 * r.jitter);
    if (--untilPvc <= 0 && r.pvcEvery) {
      kind = "pvc";
      untilPvc = ri(r.pvcEvery[0], r.pvcEvery[1]);
    }
    beats.push({ x, kind });
    // a PVC comes early, then a compensatory pause makes up the difference
    if (kind === "pvc") {
      const prev = beats[beats.length - 2];
      if (prev) beats[beats.length - 1].x = prev.x + mean * SPEED * 0.62;
      x = beats[beats.length - 1].x + mean * SPEED * 1.38;
      continue;
    }
    x += rr * SPEED;
  }
  const loop = x - 40; // the next beat would sit exactly where the copy's first beat lands
  return { beats, loop, mean };
}

// One beat drawn in the same angular style as before, with a P and T added.
// `room` is how far it is to where the next beat starts, so fast rates squeeze
// the T wave in instead of drawing over the next complex. Returns where it ended.
function beatPath(b: Beat, r: Rhythm, room = 80): { d: string; end: number } {
  const x = b.x;
  if (b.kind === "pvc") {
    const tEnd = Math.min(32, room);
    return {
      d: ` L${f(x - 5)} ${BASE} L${f(x - 1)} ${BASE - 19} L${f(x + 7)} ${BASE + 17} L${f(x + 12)} ${BASE}` +
        (tEnd > 20 ? ` L${f(x + tEnd - 14)} ${BASE} Q${f(x + tEnd - 7)} ${BASE - 11} ${f(x + tEnd)} ${BASE}` : ""),
      end: x + (tEnd > 20 ? tEnd : 12),
    };
  }
  let d = "";
  if (r.p !== "none") {
    const p0 = r.p === "long" ? x - 27 : x - 15;
    d += ` L${f(p0)} ${BASE} Q${f(p0 + 3.5)} ${BASE - 4} ${f(p0 + 7)} ${BASE}`;
  }
  d += ` L${f(x - 4)} ${BASE} L${f(x - 1.5)} ${BASE + 4} L${f(x + 1.5)} ${BASE - 24} L${f(x + 5)} ${BASE + 9} L${f(x + 8)} ${BASE}`;
  const tEnd = Math.min(27, room);
  if (tEnd >= 16) {
    const tStart = Math.max(10, tEnd - 12);
    d += ` L${f(x + tStart)} ${BASE} Q${f(x + (tStart + tEnd) / 2)} ${BASE - 7} ${f(x + tEnd)} ${BASE}`;
    return { d, end: x + tEnd };
  }
  return { d, end: x + 8 };
}

// how far before its R wave a beat starts drawing
const lead = (b: Beat, r: Rhythm) => (b.kind === "pvc" ? 5 : r.p === "long" ? 27 : r.p === "normal" ? 15 : 4);

// Fibrillatory baseline wiggle between beats for a-fib.
function fibPath(from: number, to: number): string {
  let d = "";
  for (let x = from + 3; x < to - 3; x += 3.2) d += ` L${f(x)} ${f(BASE + (Math.random() - 0.5) * 3.2)}`;
  return d;
}

function buildStrip(r: Rhythm) {
  const { beats, loop, mean } = layout(r);
  let d = `M0 ${BASE}`;
  let end = 0;
  for (let copy = 0; copy < 2; copy++) {
    const off = copy * loop;
    beats.forEach((b, i) => {
      const bx = b.x + off;
      const nb = beats[i + 1] ?? { x: beats[0].x + loop, kind: beats[0].kind };
      const room = nb.x - b.x - lead(nb, r) - 2;
      if (r.fib) d += fibPath(end, bx - 4);
      const out = beatPath({ ...b, x: bx }, r, room);
      d += out.d;
      end = out.end;
    });
  }
  if (r.fib) d += fibPath(end, loop * 2 + 30);
  d += ` L${f(loop * 2 + 40)} ${BASE}`;
  return { d, beats, loop, startHr: Math.round(60 / mean) };
}

// Deterministic first render (so server and browser HTML match), swapped for a
// random strip as soon as the page loads.
const FIRST: Rhythm = RHYTHMS[0];

export default function Badge() {
  const [hr, setHr] = useState(72);
  const [label, setLabel] = useState(FIRST.label);
  const [d, setD] = useState(() => {
    const b: Beat[] = Array.from({ length: 12 }, (_, i) => ({ x: 40 + i * 65, kind: "normal" as Kind }));
    return `M0 ${BASE}` + b.map((x) => beatPath(x, FIRST).d).join("") + ` L${12 * 65 + 40} ${BASE}`;
  });
  const gRef = useRef<SVGGElement | null>(null);

  useEffect(() => {
    const rhythm = pickRhythm();
    const strip = buildStrip(rhythm);
    setD(strip.d);
    setLabel(rhythm.label);
    setHr(strip.startHr);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    // R-wave positions across both copies, so we can tell when one scrolls past
    const rs = [...strip.beats.map((b) => b.x), ...strip.beats.map((b) => b.x + strip.loop)];
    const recent: number[] = [];
    let raf = 0;
    let last = performance.now();
    let tx = 0;
    let next = 1; // index of the next R wave to cross the readout point

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      tx -= SPEED * dt;
      if (tx <= -strip.loop) {
        tx += strip.loop;
        next = 1;
        while (next < rs.length && rs[next] <= -tx + STRIP) next++;
      }
      if (gRef.current) gRef.current.setAttribute("transform", `translate(${tx} 0)`);

      // The monitor "counts" a beat when its R wave reaches the right edge.
      const edge = -tx + STRIP;
      while (next < rs.length && rs[next] <= edge) {
        const rr = (rs[next] - rs[next - 1]) / SPEED;
        recent.push(rr);
        if (recent.length > 4) recent.shift();
        const avg = recent.reduce((s, v) => s + v, 0) / recent.length;
        setHr(Math.round(60 / avg));
        next++;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <aside className="vcard" aria-label="Live status card for Calvin Spear">
      <div className="vcard-top">
        <span>ST. JOSEPH · NOC</span>
        <b>● LIVE</b>
      </div>
      <div className="vcard-num">
        <div className="lab">
          Heart rate <span className="rhythm">· {label}</span>
        </div>
        <div className="n">
          {hr}
          <small> bpm</small>
        </div>
      </div>
      <div className="vcard-trace" aria-hidden="true">
        <svg viewBox={`0 0 ${STRIP} 62`} preserveAspectRatio="none">
          <g ref={gRef}>
            <path d={d} />
          </g>
        </svg>
      </div>
      <dl className="vcard-meta">
        <div>
          <dt>Unit</dt>
          <dd>Long-term care</dd>
        </div>
        <div>
          <dt>Next</dt>
          <dd>EMT, Spring 2027</dd>
        </div>
      </dl>
    </aside>
  );
}
