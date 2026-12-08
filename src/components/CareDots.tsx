"use client";

import { useEffect, useRef } from "react";
import "@/styles/components/CareDots.css";

const TEXT = {
  id: {
    slides: [
      ["Layanan 24 jam", "Untuk operasional bisnis Anda"],
      ["Hotline 24/7", "Konsultasi dan bantuan teknis"],
      ["Teknis Lapangan", "Instalasi dan pemeliharaan di lokasi"],
      ["Enterprise", "Dukungan untuk bisnis skala besar"],
    ],
    go: "Tampilkan bagian",
    pause: "Jeda atau putar animasi",
  },
  en: {
    slides: [
      ["24-hour support", "For your daily operations"],
      ["24/7 Hotline", "Technical consultation and help"],
      ["On-site Support", "Installation and maintenance on site"],
      ["Enterprise", "Support for large-scale businesses"],
    ],
    go: "Show part",
    pause: "Pause or play animation",
  },
};

const W = 400,
  H = 230,
  STEP = 7;
const LENGTH = 4.4,
  MOVE = 1;

export default function CareDots({ lang }: { lang: "id" | "en" }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const canvas = root.querySelector(".dm-canvas") as HTMLCanvasElement;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const caption = root.querySelector(".dm-caption") as HTMLDivElement;
    const title = root.querySelector(".dm-title") as HTMLParagraphElement;
    const sub = root.querySelector(".dm-sub") as HTMLParagraphElement;
    const pauseBtn = root.querySelector(".dm-pause") as HTMLButtonElement;
    const steps = Array.from(root.querySelectorAll(".dm-step"));

    if (!ctx || !caption || !title || !sub || !pauseBtn) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const grid = document.createElement("canvas");

    let shapes: any[] = [],
      dots: any[] = [],
      colors: any = {},
      gridKey = "";
    let current = 0,
      elapsed = 0,
      last: number | null = null,
      paused = false,
      animationFrame: number;

    const clamp = (v: number) => Math.max(0, Math.min(1, v));
    const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

    const DRAW = [
      function brand(c: CanvasRenderingContext2D) {
        c.font = "800 118px " + getComputedStyle(root).fontFamily;
        c.textBaseline = "middle";
        const letters = [..."ARGR"],
          gap = 9;
        const widths = letters.map((l) => c.measureText(l).width);
        const total = widths.reduce((a, b) => a + b, 0) + gap * 3;
        const scale = Math.min(1, 380 / total);
        c.translate(W / 2, H / 2);
        c.scale(scale, scale);
        let x = -total / 2;
        letters.forEach((l, i) => {
          c.fillText(l, x, 4);
          x += widths[i] + gap;
        });
      },
      function headset(c: CanvasRenderingContext2D) {
        c.lineWidth = 18;
        c.beginPath();
        c.arc(200, 114, 80, Math.PI, 0);
        c.stroke();
        c.fill(new Path2D("M108 108h22a12 12 0 0 1 12 12v44a12 12 0 0 1-12 12h-10a12 12 0 0 1-12-12z"));
        c.fill(new Path2D("M292 108h-22a12 12 0 0 0-12 12v44a12 12 0 0 0 12 12h10a12 12 0 0 0 12-12z"));
        c.lineWidth = 11;
        c.stroke(new Path2D("M280 174C280 202 256 208 226 208"));
        c.fillRect(196, 197, 38, 22);
      },
      function wrench(c: CanvasRenderingContext2D) {
        c.translate(200, 115);
        c.rotate(Math.PI / 4);
        c.scale(0.96, 0.96);
        c.fillRect(-19, -60, 38, 130);
        c.beginPath();
        c.arc(0, -66, 48, 0, Math.PI * 2);
        c.fill();
        c.beginPath();
        c.arc(0, 76, 33, 0, Math.PI * 2);
        c.fill();
        c.globalCompositeOperation = "destination-out";
        c.fillRect(-18, -120, 36, 58);
        c.beginPath();
        c.arc(0, 76, 13, 0, Math.PI * 2);
        c.fill();
      },
      function shield(c: CanvasRenderingContext2D) {
        c.fill(new Path2D("M200 12L292 46V112C292 166 254 203 200 222C146 203 108 166 108 112V46Z"));
        c.globalCompositeOperation = "destination-out";
        c.lineWidth = 22;
        c.lineCap = "square";
        c.stroke(new Path2D("M158 112L186 140L242 84"));
      },
    ];

    function sample(draw: (c: CanvasRenderingContext2D) => void) {
      const off = document.createElement("canvas");
      off.width = W;
      off.height = H;
      const c = off.getContext("2d");
      if (!c) return [];
      c.fillStyle = c.strokeStyle = "#000";
      draw(c);
      const data = c.getImageData(0, 0, W, H).data;
      const points = [];
      for (let y = 3; y < H; y += STEP)
        for (let x = 4; x < W; x += STEP)
          if (data[(y * W + x) * 4 + 3] > 128) points.push([x, y]);
      return points.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    }

    function build() {
      shapes = DRAW.map(sample);
      const count = Math.max(...shapes.map((s) => s.length));
      dots = Array.from({ length: count }, () => ({ x: Math.random() * W, y: Math.random() * H }));
    }

    function show(index: number) {
      current = index;
      elapsed = 0;
      const shape = shapes[index];
      dots.forEach((d: any, i: number) => {
        [d.tx, d.ty] = shape[Math.floor((i * shape.length) / dots.length)];
        d.fx = d.x;
        d.fy = d.y;
        d.delay = (d.tx / W) * 0.45 + Math.random() * 0.15;
        d.bend = (Math.random() - 0.5) * 36;
      });
      [title.textContent, sub.textContent] = TEXT[lang].slides[index];
      caption.style.animation = "none";
      void caption.offsetWidth;
      caption.style.animation = "";
      steps.forEach((s, i) => s.setAttribute("aria-current", (i === index).toString()));
      if (reduced) elapsed = LENGTH - 0.01;
    }

    function draw() {
      readColors();
      if (!ctx) return;
      const w = canvas.clientWidth,
        h = canvas.clientHeight;
      const ratio = window.devicePixelRatio || 1;
      const scale = Math.min(w / W, h / H);
      const ox = (w - W * scale) / 2,
        oy = (h - H * scale) / 2;
      const key = [w, h, ratio, colors.grid].join();

      if (key !== gridKey) {
        gridKey = key;
        canvas.width = grid.width = Math.round(w * ratio);
        canvas.height = grid.height = Math.round(h * ratio);
        const g = grid.getContext("2d");
        if (!g) return;
        g.setTransform(ratio, 0, 0, ratio, 0, 0);
        g.fillStyle = colors.grid;
        const step = STEP * scale;
        for (let y = (oy + 3 * scale) % step; y < h; y += step)
          for (let x = (ox + 4 * scale) % step; x < w; x += step) {
            g.beginPath();
            g.arc(x, y, step * 0.16, 0, Math.PI * 2);
            g.fill();
          }
      }
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(grid, 0, 0);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

      const sweep = reduced ? -999 : ((elapsed - 2) / 1.5) * (W + H) - 60;
      const paths = Array.from({ length: 5 }, () => new Path2D());
      const radius = STEP * scale * 0.39;

      dots.forEach((d: any) => {
        const p = reduced ? 1 : clamp((elapsed - d.delay) / MOVE);
        const e = ease(p),
          arc = Math.sin(p * Math.PI);
        d.x = d.fx + (d.tx - d.fx) * e;
        d.y = d.fy + (d.ty - d.fy) * e + arc * d.bend;
        const gold = Math.max(arc, clamp(1 - Math.abs(d.x + d.y * 0.6 - sweep) / 50));
        const path = paths[Math.round(gold * 4)];
        const px = ox + d.x * scale,
          py = oy + d.y * scale;
        path.moveTo(px + radius, py);
        path.arc(px, py, radius, 0, Math.PI * 2);
      });
      paths.forEach((path, i) => {
        ctx.fillStyle =
          "rgb(" +
          colors.dot.map((c: number, k: number) => Math.round(c + (colors.gold[k] - c) * (i / 4))).join(",") +
          ")";
        ctx.fill(path);
      });
    }

    function frame(now: number) {
      const dt = last === null ? 0 : Math.min(now - last, 100) / 1000;
      last = now;
      if (!paused) elapsed += dt;
      if (elapsed >= LENGTH && !paused && !reduced) show((current + 1) % DRAW.length);
      draw();
      animationFrame = requestAnimationFrame(frame);
    }

    function readColors() {
      const style = getComputedStyle(root!);
      const get = (name: string) => style.getPropertyValue(name).trim();
      colors = { dot: rgb(get("--dm-dot")), gold: rgb(get("--dm-gold")), grid: get("--dm-grid") };
    }

    function applyLang() {
      [title.textContent, sub.textContent] = TEXT[lang].slides[current];
      steps.forEach((s, i) => s.setAttribute("aria-label", TEXT[lang].go + " " + (i + 1)));
      pauseBtn.setAttribute("aria-label", TEXT[lang].pause);
    }

    function setPaused(value: boolean) {
      paused = value;
      root!.classList.toggle("is-paused", value);
      pauseBtn.setAttribute("aria-pressed", value.toString());
    }

    pauseBtn.addEventListener("click", () => setPaused(!paused));
    steps.forEach((s, i) =>
      s.addEventListener("click", () => {
        setPaused(false);
        show(i);
      })
    );

    document.fonts.ready.then(() => {
      readColors();
      build();
      applyLang();
      show(0);
      animationFrame = requestAnimationFrame(frame);
    });

    return () => {
      cancelAnimationFrame(animationFrame);
    };
  }, [lang]);

  return (
    <div className="dm" ref={rootRef}>
      <div className="dm-inner">
        <p className="dm-brand">
          ARGR <span>CARE</span>
        </p>
        <canvas className="dm-canvas" aria-hidden="true"></canvas>
        <div className="dm-bottom">
          <div className="dm-caption">
            <p className="dm-title"></p>
            <p className="dm-sub"></p>
          </div>
          <div className="dm-controls">
            {[0, 1, 2, 3].map((i) => (
              <button className="dm-step" type="button" key={i}>
                <span></span>
              </button>
            ))}
            <button className="dm-pause" type="button">
              <svg className="dm-i-pause" viewBox="0 0 12 12" aria-hidden="true">
                <path d="M2 1h3v10H2zM7 1h3v10H7z" />
              </svg>
              <svg className="dm-i-play" viewBox="0 0 12 12" aria-hidden="true">
                <path d="M2 1l9 5-9 5z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
