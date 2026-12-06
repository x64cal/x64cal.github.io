"use client";

import { useEffect, useRef, useState } from "react";

// Patient-monitor vitals card. Every page load picks a rhythm, then the trace
// is generated live, the same way the ECG trainer does it: beats are scheduled
// on the fly with their own timing, each column of the strip is sampled from a
// waveform model as the sweep bar passes, and the old trace gets written over.
// Nothing repeats. The bpm is read off the real beat-to-beat intervals.

const W = 325;          // strip width in columns (viewBox units)
const H = 62;
const MIDY = 38;        // baseline height
const AMP = 26;         // how tall a 1.0 R wave draws
const TWIN = 4;         // seconds of trace across the strip
const GAP = 14;         // blank columns ahead of the sweep bar

type Rhythm = {
  label: string;
  weight: number;
  rate: [number, number];
  jitter: number;                 // beat-to-beat variation
  p: "normal" | "long" | "none";
  pvcEvery?: [number, number];
  fib?: boolean;
};

const RHYTHMS: Rhythm[] = [
  { label: "Sinus rhythm", weight: 5, rate: [62, 88], jitter: 0.03, p: "normal" },
  { label: "Sinus brady", weight: 2, rate: [46, 57], jitter: 0.03, p: "normal" },
  { label: "Sinus tach", weight: 2, rate: [104, 126], jitter: 0.02, p: "normal" },
  { label: "Sinus w/ PVCs", weight: 2, rate: [66, 84], jitter: 0.03, p: "normal", pvcEvery: [3, 7] },
  { label: "A-fib", weight: 2, rate: [84, 118], jitter: 0.45, p: "none", fib: true },
  { label: "1st-degree AVB", weight: 1, rate: [58, 78], jitter: 0.03, p: "long" },
];

const rnd = (a: number, b: number) => a + Math.random() * (b - a);
const ri = (a: number, b: number) => Math.round(rnd(a, b));
const gauss = (x: number, mu: number, s: number) => Math.exp(-((x - mu) ** 2) / (2 * s * s));

function pickRhythm(): Rhythm {
  const total = RHYTHMS.reduce((s, r) => s + r.weight, 0);
  let t = Math.random() * total;
  for (const r of RHYTHMS) if ((t -= r.weight) <= 0) return r;
  return RHYTHMS[0];
}

type Beat = { t: number; pvc: boolean };

// One complex, as a function of time from its R wave (seconds).
function complex(dt: number, r: Rhythm, pvc: boolean): number {
  if (pvc) {
    // wide and bizarre, no P, T going the other way
    return 0.95 * gauss(dt, 0, 0.04) - 0.55 * gauss(dt, 0.1, 0.05) + 0.3 * gauss(dt, 0.3, 0.06);
  }
  let y = 0;
  if (r.p === "normal") y += 0.14 * gauss(dt, -0.17, 0.022);
  if (r.p === "long") y += 0.14 * gauss(dt, -0.3, 0.022);
  y += -0.06 * gauss(dt, -0.025, 0.007);
  y += 1.0 * gauss(dt, 0, 0.009);
  y += -0.22 * gauss(dt, 0.028, 0.009);
  y += 0.26 * gauss(dt, 0.2, 0.038);
  return y;
}

// Smooth pseudo-noise for the baseline (tiny wander, or the a-fib squiggle).
function mkNoise(seed: number) {
  const h = (n: number) => {
    const x = Math.sin(n * 127.1 + seed * 7.13) * 43758.5453;
    return (x - Math.floor(x)) * 2 - 1;
  };
  return (t: number) => {
    const x = t * 22, i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f);
    return h(i) * (1 - u) + h(i + 1) * u;
  };
}

export default function Badge() {
  const [hr, setHr] = useState<number | null>(null);
  const [label, setLabel] = useState("");
  const traceRef = useRef<SVGPathElement | null>(null);
  const cursorRef = useRef<SVGLineElement | null>(null);

  useEffect(() => {
    const r = pickRhythm();
    setLabel(r.label);
    const base = 60 / rnd(r.rate[0], r.rate[1]);
    setHr(Math.round(60 / base));

    const noise = mkNoise(Math.random() * 997 + 1);
    const beats: Beat[] = [];
    let horizon = 0.3 + Math.random() * base * 0.5;
    let untilPvc = r.pvcEvery ? ri(r.pvcEvery[0], r.pvcEvery[1]) : Infinity;

    // schedule beats out ahead of wherever we're sampling
    const ensureBeats = (upTo: number) => {
      while (horizon < upTo) {
        const rr = base * (1 + (Math.random() - 0.5) * 2 * r.jitter);
        const prev = beats[beats.length - 1];
        if (r.pvcEvery && prev && --untilPvc <= 0) {
          untilPvc = ri(r.pvcEvery[0], r.pvcEvery[1]);
          const early = prev.t + base * 0.62;   // the PVC lands early...
          beats.push({ t: early, pvc: true });
          horizon = early + base * 1.38;        // ...then a compensatory pause
          continue;
        }
        beats.push({ t: horizon, pvc: false });
        horizon += rr;
      }
      while (beats.length > 40) beats.shift(); // forget beats long gone
    };

    const sampleAt = (t: number) => {
      ensureBeats(t + 1.6);
      let y = r.fib ? 0.045 * noise(t) : 0.012 * noise(t);
      for (let i = beats.length - 1; i >= 0; i--) {
        const dt = t - beats[i].t;
        if (dt > 0.5) break;
        if (dt > -0.35) y += complex(dt, r, beats[i].pvc);
      }
      return y;
    };

    const ys: number[] = new Array(W).fill(NaN);
    const dtPerCol = TWIN / W;
    let colTime = 0, writeCol = 0, acc = 0, last = 0, raf = 0;
    let counted = 0; // time of the last beat the monitor counted
    const recent: number[] = [];

    const draw = () => {
      let d = "", pen = false;
      for (let c = 0; c < W; c++) {
        const v = ys[c];
        if (Number.isNaN(v)) { pen = false; continue; }
        d += (pen ? "L" : "M") + c + "," + (MIDY - v * AMP).toFixed(1);
        pen = true;
      }
      traceRef.current?.setAttribute("d", d);
      cursorRef.current?.setAttribute("transform", `translate(${writeCol + 2} 0)`);
    };

    // count each beat once the sweep has written its R wave
    const countBeats = () => {
      for (let i = 1; i < beats.length; i++) {
        const b = beats[i];
        if (b.t <= colTime && b.t > counted) {
          recent.push(b.t - beats[i - 1].t);
          if (recent.length > 4) recent.shift();
          const avg = recent.reduce((s, v) => s + v, 0) / recent.length;
          setHr(Math.round(60 / avg));
          counted = b.t;
        }
      }
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // no animation: fill one still strip
      for (let c = 0; c < W; c++) { colTime += dtPerCol; ys[c] = sampleAt(colTime); }
      writeCol = W - 1;
      draw();
      return;
    }

    const tick = (ts: number) => {
      if (!last) last = ts;
      let dt = (ts - last) / 1000;
      last = ts;
      if (dt > 0.1) dt = 0.1;
      acc += dt;
      let cols = Math.floor(acc / dtPerCol);
      if (cols > W) cols = W;
      acc -= cols * dtPerCol;
      for (let k = 0; k < cols; k++) {
        colTime += dtPerCol;
        writeCol = (writeCol + 1) % W;
        ys[writeCol] = sampleAt(colTime);
        for (let g = 1; g <= GAP; g++) ys[(writeCol + g) % W] = NaN;
      }
      if (cols) { countBeats(); draw(); }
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
          Heart rate{label && <span className="rhythm"> · {label}</span>}
        </div>
        <div className="n">
          {hr ?? "--"}
          <small> bpm</small>
        </div>
      </div>
      <div className="vcard-trace" aria-hidden="true">
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
          <path ref={traceRef} />
          <line ref={cursorRef} className="vcard-cursor" x1="0" y1="6" x2="0" y2={H - 6} />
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
