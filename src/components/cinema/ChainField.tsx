"use client";

import { useEffect, useRef } from "react";

/**
 * Carbon chains drawn on a canvas.
 *
 * `stage` is a float from 0 to 5. At 0 the chains are long and tangled, like
 * polymer waste. Moving up the stages they crack into short pieces, turn
 * amber, sort into lanes and finally stream out as clean, straight jet-range
 * chains. Everything is derived from that one number, so scrolling can drive
 * it directly.
 */

type Anchor = {
  tangle: number;
  piece: number;
  order: number;
  r: number;
  g: number;
  b: number;
  speed: number;
};

const ANCHORS: Anchor[] = [
  { tangle: 1, piece: 40, order: 0, r: 150, g: 176, b: 164, speed: 0.25 }, // waste
  { tangle: 0.85, piece: 14, order: 0.1, r: 242, g: 150, b: 58, speed: 0.55 }, // YieldBoost
  { tangle: 0.45, piece: 14, order: 0.55, r: 255, g: 206, b: 130, speed: 0.4 }, // Magnet
  { tangle: 0.18, piece: 12, order: 0.85, r: 255, g: 214, b: 150, speed: 0.4 }, // precursors
  { tangle: 0.08, piece: 9, order: 0.92, r: 111, g: 224, b: 180, speed: 0.55 }, // specialty
  { tangle: 0, piece: 10, order: 1, r: 190, g: 232, b: 255, speed: 1.1 }, // SAF
];

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => t * t * (3 - 2 * t);

function sample(stage: number): Anchor {
  const s = Math.min(Math.max(stage, 0), ANCHORS.length - 1);
  const i = Math.min(Math.floor(s), ANCHORS.length - 2);
  const t = ease(s - i);
  const a = ANCHORS[i];
  const b = ANCHORS[i + 1];
  return {
    tangle: lerp(a.tangle, b.tangle, t),
    piece: lerp(a.piece, b.piece, t),
    order: lerp(a.order, b.order, t),
    r: lerp(a.r, b.r, t),
    g: lerp(a.g, b.g, t),
    b: lerp(a.b, b.b, t),
    speed: lerp(a.speed, b.speed, t),
  };
}

type Props = {
  /** Read every frame so a parent can drive it without re-rendering. */
  stageRef?: React.MutableRefObject<number>;
  /** Fixed stage when no ref is given. */
  stage?: number;
  className?: string;
  /** Overall brightness, 0 to 1. */
  intensity?: number;
};

export default function ChainField({
  stageRef,
  stage = 0,
  className,
  intensity = 1,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let raf = 0;
    let visible = true;
    let smooth = stageRef ? stageRef.current : stage;
    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };

    // Phones and tablets get a lighter drawing: fewer chains, 1x resolution, 30 frames a second.
    const light = window.matchMedia("(max-width: 899px), (pointer: coarse)").matches;
    const COUNT = light ? 26 : 70;
    const BEADS = light ? 30 : 44;
    const frameGap = light ? 1000 / 30 : 0;
    let lastFrame = 0;
    const chains = Array.from({ length: COUNT }, (_, i) => {
      const rnd = (n: number) => {
        const x = Math.sin(i * 127.1 + n * 311.7) * 43758.5453;
        return x - Math.floor(x);
      };
      return {
        x: rnd(1),
        y: rnd(2),
        a0: rnd(3) * Math.PI * 2,
        dir: rnd(4) > 0.5 ? 1 : -1,
        curl: 0.7 + rnd(5) * 1.1,
        phase: rnd(6) * 10,
        lane: (i + 0.5) / COUNT,
        shade: 0.75 + rnd(7) * 0.5,
      };
    });

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = light ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (time: number) => {
      if (frameGap && time - lastFrame < frameGap && !reduced) {
        if (visible) raf = requestAnimationFrame(draw);
        return;
      }
      lastFrame = time;
      const target = stageRef ? stageRef.current : stage;
      smooth += (target - smooth) * (reduced ? 1 : 0.08);
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;

      const p = sample(smooth);
      const t = reduced ? 0 : time / 1000;
      const unit = Math.max(width, height) / 150;
      const step = unit * (1.5 + (1 - p.tangle) * 0.5);

      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = Math.max(1, unit * 0.2);

      for (const c of chains) {
        // Chains start from a scattered point, then slide into lanes as they sort.
        const sx = c.x * width;
        const sy = c.y * height;
        const laneY = c.lane * height;
        const baseX = lerp(sx, ((c.x + t * 0.02 * p.speed * 6) % 1.2) * width - width * 0.1, p.order);
        const baseY = lerp(sy, laneY, p.order) + (mouse.y - 0.5) * 14 * (1 - p.order * 0.5);

        let x = baseX + (mouse.x - 0.5) * 20;
        let y = baseY;
        const piece = Math.max(3, Math.round(p.piece));
        const alpha = (0.2 + 0.32 * c.shade) * intensity;
        ctx.strokeStyle = `rgba(${p.r | 0},${p.g | 0},${p.b | 0},${alpha})`;

        ctx.beginPath();
        ctx.moveTo(x, y);
        for (let j = 1; j < BEADS; j++) {
          // Tangled angle wanders; ordered angle is a steady run to the right.
          const wander =
            c.a0 +
            c.dir * j * 0.2 * c.curl +
            Math.sin(j * 0.45 + c.phase + t * 0.6 * p.speed) * 1.25;
          const ordered = Math.sin(c.phase + t * 0.3) * 0.05;
          const angle = lerp(ordered, wander, p.tangle);
          x += Math.cos(angle) * step;
          y += Math.sin(angle) * step;
          if (j % piece === 0) {
            // A break between pieces: this is where a chain has been cracked.
            ctx.moveTo(x + Math.cos(angle) * step * 0.9, y + Math.sin(angle) * step * 0.9);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();
      }

      // Soft bead highlights give the chains some weight.
      ctx.fillStyle = `rgba(${p.r | 0},${p.g | 0},${p.b | 0},${0.5 * intensity})`;
      for (let i = 0; i < chains.length; i += 3) {
        const c = chains[i];
        const bx = lerp(c.x * width, c.lane * width, p.order * 0.4);
        const by = lerp(c.y * height, c.lane * height, p.order);
        ctx.beginPath();
        ctx.arc(bx, by, unit * 0.34, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reduced && visible) raf = requestAnimationFrame(draw);
    };

    const start = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.tx = (e.clientX - rect.left) / rect.width;
      mouse.ty = (e.clientY - rect.top) / rect.height;
    };

    resize();
    start();
    // The browser toolbar sliding in and out changes the height a little; only a real resize reallocates the canvas.
    let lastW = canvas.clientWidth;
    let lastH = canvas.clientHeight;
    const ro = new ResizeObserver(() => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (w === lastW && Math.abs(h - lastH) < lastH * 0.2) return;
      lastW = w;
      lastH = h;
      resize();
      start();
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) start();
        else cancelAnimationFrame(raf);
      },
      { threshold: 0 },
    );
    io.observe(canvas);
    window.addEventListener("pointermove", onMove, { passive: true });
    // With reduced motion the loop does not run, so redraw when the page scrolls.
    const onScroll = () => {
      if (reduced && visible) requestAnimationFrame(draw);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, [stageRef, stage, intensity]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
