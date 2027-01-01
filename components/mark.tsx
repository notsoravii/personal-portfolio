"use client";

import { useEffect, useRef } from "react";

const ROWS = ["1110.1110", "1001.1001", "1110.1110", "1010.1000", "1001.1000"];
const NOTES = [0, 2, 4, 7, 9]; // major pentatonic, so any two blocks sound fine together
const WIDTH = 560;
const HEIGHT = 330;
const SIZE = 44;
const REST = 30;
const LIFT = 34;
const COS = Math.cos(Math.PI / 6);

type Cell = { c: number; r: number; h: number; glow: number };
const at = (c: number, r: number, h: number): [number, number] => [
  5 * SIZE * COS + (c - r) * SIZE * COS + 6,
  (c + r) * SIZE * 0.5 - h + REST + 4,
];

export function Mark() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cells: Cell[] = ROWS.flatMap((row, r) =>
      [...row].flatMap((on, c) => (on === "1" ? [{ c, r, h: still ? REST : 0, glow: 0 }] : [])),
    ).sort((a, b) => a.c + a.r - (b.c + b.r));
    const map = new Map(cells.map((cell) => [`${cell.c},${cell.r}`, cell]));
    const start = performance.now();
    let pointer: [number, number] | null = null;
    let frame = 0;
    let hatch: CanvasPattern;
    let fg = "";
    let bg = "";
    let audio: AudioContext | undefined;

    function theme() {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      canvas.width = WIDTH * dpr;
      canvas.height = HEIGHT * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ({ color: fg, backgroundColor: bg } = getComputedStyle(canvas));
      const tile = document.createElement("canvas");
      tile.width = tile.height = 8 * dpr;
      const t = tile.getContext("2d")!;
      t.scale(dpr, dpr);
      t.strokeStyle = fg;
      t.globalAlpha = 0.28;
      t.beginPath();
      for (const o of [-8, 0, 8]) {
        t.moveTo(o - 1, 9);
        t.lineTo(o + 9, -1);
      }
      t.stroke();
      hatch = ctx.createPattern(tile, "repeat")!;
      hatch.setTransform(new DOMMatrix().scale(1 / dpr));
      wake();
    }

    function near(cell: Cell) {
      if (!pointer) return 0;
      const [x, y] = at(cell.c + 0.5, cell.r + 0.5, REST);
      return Math.exp(-((x - pointer[0]) ** 2 + ((y - pointer[1]) * 1.6) ** 2) / 5200);
    }

    function line(a: [number, number], b: [number, number], alpha: number) {
      if (alpha < 0.02) return;
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      ctx.moveTo(...a);
      ctx.lineTo(...b);
      ctx.stroke();
    }

    function face(points: [number, number][], fill: string | CanvasPattern) {
      ctx.globalAlpha = 1;
      ctx.fillStyle = fill;
      ctx.beginPath();
      points.forEach((p) => ctx.lineTo(...p));
      ctx.fill();
    }

    function draw({ c, r, h, glow }: Cell) {
      // An edge shared with a neighbour shows only as far as their heights differ,
      // so resting blocks read as one solid letter.
      const edge = (dc: number, dr: number) => {
        const other = map.get(`${c + dc},${r + dr}`);
        return other ? Math.min(1, Math.abs(other.h - h) / 8) : 1;
      };
      const ink = 0.34 + 0.66 * glow;
      const [back, right, front, left] = [at(c, r, h), at(c + 1, r, h), at(c + 1, r + 1, h), at(c, r + 1, h)];
      const [right0, front0, left0] = [at(c + 1, r, 0), at(c + 1, r + 1, 0), at(c, r + 1, 0)];
      const [toRight, toLeft] = [edge(1, 0), edge(0, 1)];
      const openRight = !map.has(`${c + 1},${r}`);
      const openLeft = !map.has(`${c},${r + 1}`);

      face([left, front, right, right0, front0, left0], bg);
      face([back, right, front, left], bg);
      face([back, right, front, left], hatch);

      ctx.strokeStyle = fg;
      line(back, left, ink * edge(-1, 0));
      line(back, right, ink * edge(0, -1));
      line(right, front, ink * toRight);
      line(left, front, ink * toLeft);
      if (openRight) {
        line(right0, front0, ink);
        line(right, right0, ink * edge(0, -1));
      }
      if (openLeft) {
        line(left0, front0, ink);
        line(left, left0, ink * edge(-1, 0));
      }
      line(front, front0, ink * (openRight === openLeft && openRight ? 1 : Math.max(openRight ? 0 : toRight, openLeft ? 0 : toLeft)));
    }

    function tick(now: number) {
      frame = 0;
      let moving = false;
      for (const cell of cells) {
        const waiting = !still && now - start < (cell.c + cell.r) * 45;
        const glow = near(cell);
        const height = waiting ? 0 : REST + (still ? 0 : LIFT * glow);
        cell.h += (height - cell.h) * 0.14;
        cell.glow += (glow - cell.glow) * (still ? 1 : 0.14);
        if (waiting || Math.abs(height - cell.h) > 0.1 || Math.abs(glow - cell.glow) > 0.005) moving = true;
      }
      ctx.clearRect(0, 0, WIDTH, HEIGHT);
      cells.forEach(draw);
      if (moving) wake();
    }

    function wake() {
      frame ||= requestAnimationFrame(tick);
    }

    function move(e: PointerEvent) {
      const box = canvas.getBoundingClientRect();
      if (box.bottom < 0) return;
      pointer = [((e.clientX - box.left) / box.width) * WIDTH, ((e.clientY - box.top) / box.height) * HEIGHT];
      wake();
    }

    function press(e: PointerEvent) {
      move(e);
      const cell = cells.reduce((a, b) => (near(b) > near(a) ? b : a));
      if (near(cell) < 0.7) return;
      if (!still) cell.h = 0;
      audio ??= new AudioContext();
      void audio.resume();
      const t = audio.currentTime;
      const tone = audio.createOscillator();
      const gain = audio.createGain();
      tone.type = "triangle";
      tone.frequency.value = 220 * 2 ** ((NOTES[4 - cell.r] + 12 * Math.floor(cell.c / 4)) / 12);
      gain.gain.setValueAtTime(0.18, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.7);
      tone.connect(gain).connect(audio.destination);
      tone.start(t);
      tone.stop(t + 0.7);
    }

    function leave() {
      pointer = null;
      wake();
    }

    const scheme = matchMedia("(prefers-color-scheme: dark)");
    const observer = new MutationObserver(theme);
    observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
    scheme.addEventListener("change", theme);
    addEventListener("pointermove", move);
    document.documentElement.addEventListener("pointerleave", leave);
    canvas.addEventListener("pointerdown", press);
    theme();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      scheme.removeEventListener("change", theme);
      removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      canvas.removeEventListener("pointerdown", press);
      void audio?.close();
    };
  }, []);

  return <canvas ref={ref} className="mark" width={WIDTH} height={HEIGHT} aria-hidden="true" />;
}
