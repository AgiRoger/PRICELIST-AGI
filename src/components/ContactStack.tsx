"use client";

import { useEffect, useRef } from "react";
import "@/styles/components/ContactStack.css";

const MODULES = [
  "custom",
  "accounting",
  "reports",
  "branches",
  "purchasing",
  "inventory",
  "website",
  "marketplace",
  "ecommerce",
  "crm",
  "sales",
];

const PHASES = [
  { open: false, dur: 3.2 },
  { open: true, dur: 3.8, all: true },
  { open: true, dur: 2.8, group: [9, 10] },
  { open: true, dur: 2.8, group: [6, 8] },
  { open: true, dur: 2.8, group: [3, 5] },
  { open: true, dur: 2.8, group: [1, 2] },
  { open: true, dur: 2.8, group: [0, 0] },
  { open: false, dur: 3.8, final: true },
];

const TEXT = {
  id: {
    modules: {
      sales: "Penjualan",
      crm: "CRM & Loyalty",
      ecommerce: "E-commerce",
      marketplace: "Marketplace",
      website: "Website",
      inventory: "Inventory",
      purchasing: "Purchasing",
      branches: "Multi-cabang",
      reports: "Laporan Real-time",
      accounting: "Accounting",
      custom: "Custom System",
    },
    phases: [
      ["Satu sistem untuk seluruh bisnis", "Dari penjualan sampai pembukuan"],
      ["Modul dalam satu ERP", "Saling terhubung dan dapat disesuaikan"],
      ["Penjualan dan pelanggan", "Penjualan serta CRM & Loyalty"],
      ["Kanal online", "E-commerce, marketplace, dan website"],
      ["Operasional", "Inventory, purchasing, dan multi-cabang"],
      ["Keuangan dan laporan", "Accounting dan laporan real-time"],
      ["Custom System", "Mengikuti cara kerja perusahaan Anda"],
      ["Semua terhubung di ARGR", "Dalam satu sistem terintegrasi"],
    ],
    go: "Tampilkan bagian",
    pause: "Jeda atau putar animasi",
  },
  en: {
    modules: {
      sales: "Sales",
      crm: "CRM & Loyalty",
      ecommerce: "E-commerce",
      marketplace: "Marketplace",
      website: "Website",
      inventory: "Inventory",
      purchasing: "Purchasing",
      branches: "Multi-branch",
      reports: "Real-time Reports",
      accounting: "Accounting",
      custom: "Custom System",
    },
    phases: [
      ["One system for your whole business", "From sales to bookkeeping"],
      ["Modules in one ERP", "Connected and adaptable"],
      ["Sales and customers", "Sales with CRM & Loyalty"],
      ["Online channels", "E-commerce, marketplace and website"],
      ["Operations", "Inventory, purchasing and multi-branch"],
      ["Finance and reports", "Accounting and real-time reports"],
      ["Custom System", "Follows the way your company works"],
      ["All connected in ARGR", "Within one integrated system"],
    ],
    go: "Show part",
    pause: "Pause or play animation",
  },
};

export default function ContactStack({ lang }: { lang: "id" | "en" }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const stack = root.querySelector(".isx-stack") as SVGGElement;
    const flow = root.querySelector(".isx-flow") as SVGLineElement;
    const caption = root.querySelector(".isx-caption") as HTMLDivElement;
    const title = root.querySelector(".isx-title") as HTMLParagraphElement;
    const sub = root.querySelector(".isx-sub") as HTMLParagraphElement;
    const pauseBtn = root.querySelector(".isx-pause") as HTMLButtonElement;
    const dots = Array.from(root.querySelectorAll(".isx-dot")) as HTMLButtonElement[];

    if (!stack || !flow || !caption || !title || !sub || !pauseBtn) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let current = 0;

    // SVG element creation
    const SVG = "http://www.w3.org/2000/svg";
    function make(tag: string, attrs: Record<string, string>, parent: SVGElement | SVGGElement) {
      const el = document.createElementNS(SVG, tag);
      for (const key in attrs) el.setAttribute(key, attrs[key]);
      parent.appendChild(el);
      return el;
    }

    stack.textContent = "";
    const layers = [...MODULES, null].map((key, i) => {
      const g = make("g", { class: "isx-layer" + (key ? "" : " isx-cap") }, stack) as SVGGElement;
      make("polygon", { class: "l", points: "-96,0 0,48 0,56 -96,8" }, g);
      make("polygon", { class: "r", points: "0,48 96,0 96,8 0,56" }, g);
      make("polygon", { class: "t", points: "0,-48 96,0 0,48 -96,0" }, g);
      if (key) {
        const right = i % 2 === 0;
        const label = make("g", { class: "isx-label" }, g);
        make("path", { d: right ? "M101 4H115" : "M-101 4H-115" }, label);
        make("text", {
          x: right ? "120" : "-120",
          y: "9",
          "text-anchor": right ? "start" : "end",
          "data-m": key,
        }, label);
      } else {
        const text = make("text", {
          transform: "matrix(.894 -.447 .894 .447 0 0)",
          x: "1",
          y: "1",
          "text-anchor": "middle",
          "dominant-baseline": "central",
        }, g);
        text.textContent = "ARGR";
      }
      return g;
    });

    function place(i: number, p: any) {
      if (!p.open) return 231 - i * 10;
      let y = 295 - i * 19;
      if (!p.group) return y - 14;
      if (i >= p.group[0]) y -= 14;
      if (i > p.group[1]) y -= 14;
      return y;
    }

    function arrange(p: any) {
      layers.forEach((el, i) => {
        const gold = i < MODULES.length && (!!p.final || (!!p.group && i >= p.group[0] && i <= p.group[1]));
        el.style.transform = "translate(250px, " + place(i, p) + "px)";
        el.style.transitionDelay = "0s";
        el.classList.toggle("is-gold", gold);
        el.querySelectorAll("polygon").forEach((s) => ((s as SVGPolygonElement).style.transitionDelay = p.final ? 0.5 + i * 0.09 + "s" : "0s"));
      });
      flow.setAttribute("y1", place(MODULES.length, p) + 8 + "");
      flow.setAttribute("y2", place(0, p) + "");
      (root as HTMLDivElement).classList.toggle("is-open", p.open);
      (root as HTMLDivElement).classList.toggle("is-all", !!p.all);
      (root as HTMLDivElement).classList.toggle("is-final", !!p.final);
    }

    function drop() {
      const p = PHASES[0];
      layers.forEach((el, i) => {
        el.style.transition = "none";
        el.style.transform = "translate(250px, " + (place(i, p) - 220) + "px)";
        el.style.opacity = "0";
      });
      void (root as any).offsetWidth;
      layers.forEach((el) => (el.style.transition = ""));
      arrange(p);
      layers.forEach((el, i) => {
        el.style.transitionDelay = i * 0.09 + "s";
        el.style.opacity = "1";
      });
    }

    function writeCaption() {
      [title.textContent, sub.textContent] = TEXT[lang].phases[current];
    }

    function show(index: number) {
      current = index;
      if (index === 0 && !reduced) drop();
      else {
        layers.forEach((el) => (el.style.opacity = "1"));
        arrange(PHASES[index]);
      }
      writeCaption();
      caption.style.animation = "none";
      dots.forEach((d, i) => {
        d.classList.remove("is-now");
        d.classList.toggle("is-done", i < index);
      });
      void (root as any).offsetWidth;
      caption.style.animation = "";
      dots[index].style.setProperty("--dur", PHASES[index].dur + "s");
      dots[index].classList.add("is-now");
    }

    function applyLang() {
      (root as HTMLDivElement).querySelectorAll("[data-m]").forEach((el) => {
        const key = el.getAttribute("data-m") as keyof typeof TEXT.id.modules;
        el.textContent = TEXT[lang].modules[key];
      });
      dots.forEach((d, i) => d.setAttribute("aria-label", TEXT[lang].go + " " + (i + 1)));
      pauseBtn.setAttribute("aria-label", TEXT[lang].pause);
      writeCaption();
    }

    const animationEndHandler = (e: any) => {
      if (e.animationName === "isx-fill") show((current + 1) % PHASES.length);
    };
    root.addEventListener("animationend", animationEndHandler);

    pauseBtn.addEventListener("click", () => {
      pauseBtn.setAttribute("aria-pressed", (root as HTMLDivElement).classList.toggle("is-paused").toString());
    });

    dots.forEach((d, i) =>
      d.addEventListener("click", () => {
        (root as HTMLDivElement).classList.remove("is-paused");
        pauseBtn.setAttribute("aria-pressed", "false");
        show(i);
      })
    );

    applyLang();
    show(reduced ? 1 : 0);

    return () => {
      root.removeEventListener("animationend", animationEndHandler);
      // clean up other listeners if necessary
    };
  }, [lang]);

  return (
    <div className="isx" ref={rootRef}>
      <div className="isx-inner">
        <div className="isx-glow"></div>
        <p className="isx-brand">
          ARGR <span>ERP</span>
        </p>

        <svg className="isx-art" viewBox="-15 0 530 360" aria-hidden="true">
          <g className="isx-float">
            <line className="isx-flow" x1="154" x2="154" y1="60" y2="290" />
            <g className="isx-stack"></g>
          </g>
        </svg>

        <div className="isx-caption">
          <p className="isx-title"></p>
          <p className="isx-sub"></p>
        </div>

        <div className="isx-controls">
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <button className="isx-dot" type="button" key={i}>
              <span>
                <i></i>
              </span>
            </button>
          ))}
          <button className="isx-pause" type="button">
            <svg className="isx-i-pause" viewBox="0 0 12 12" aria-hidden="true">
              <path d="M2 1h3v10H2zM7 1h3v10H7z" />
            </svg>
            <svg className="isx-i-play" viewBox="0 0 12 12" aria-hidden="true">
              <path d="M2 1l9 5-9 5z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
