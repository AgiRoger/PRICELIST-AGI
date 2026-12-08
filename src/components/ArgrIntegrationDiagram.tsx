"use client";

import { useEffect, useRef, useState } from "react";

interface ArgrIntegrationDiagramProps {
  lang: "id" | "en";
}

interface NodeGeo {
  p: number;
  labelId: string;
  labelEn: string;
  x1: number; // line start (node)
  y1: number;
  x2: number; // line end (hub)
  y2: number;
  cx: number; // node circle center
  cy: number;
  labelX: number;
  labelY: number;
  anchor: "start" | "end";
  delay: string;
}

// 12 fixed spatial node positions (p=0 to p=11) with their geometry and dot delays
const NODE_GEOS: NodeGeo[] = [
  // p:0 (Top / Right-ish, previously Inventory)
  {
    p: 0,
    labelId: "ERP SYSTEM",
    labelEn: "ERP SYSTEM",
    x1: 461.96,
    y1: 82.62,
    x2: 421.93,
    y2: 223.06,
    cx: 464.7,
    cy: 73.01,
    labelX: 480.7,
    labelY: 73.01,
    anchor: "start",
    delay: "-0s",
  },
  // p:1
  {
    p: 1,
    labelId: "INVENTORY",
    labelEn: "INVENTORY",
    x1: 230.51,
    y1: 459.32,
    x2: 341.71,
    y2: 354.79,
    cx: 223.22,
    cy: 466.17,
    labelX: 209.12,
    labelY: 466.17,
    anchor: "end",
    delay: "-0.75s",
  },
  // p:2
  {
    p: 2,
    labelId: "PENJUALAN",
    labelEn: "SALES",
    x1: 631.78,
    y1: 241.62,
    x2: 477.58,
    y2: 280.46,
    cx: 641.48,
    cy: 239.18,
    labelX: 657.48,
    labelY: 239.18,
    anchor: "start",
    delay: "-1.5s",
  },
  // p:3
  {
    p: 3,
    labelId: "CRM & LOYALTY",
    labelEn: "CRM & LOYALTY",
    x1: 168.22,
    y1: 241.62,
    x2: 322.42,
    y2: 280.46,
    cx: 158.52,
    cy: 239.18,
    labelX: 144.42,
    labelY: 239.18,
    anchor: "end",
    delay: "-2.25s",
  },
  // p:4
  {
    p: 4,
    labelId: "LAPORAN REAL-TIME",
    labelEn: "REAL-TIME REPORTS",
    x1: 569.49,
    y1: 459.32,
    x2: 458.29,
    y2: 354.79,
    cx: 576.78,
    cy: 466.17,
    labelX: 592.78,
    labelY: 466.17,
    anchor: "start",
    delay: "-3s",
  },
  // p:5
  {
    p: 5,
    labelId: "MARKETPLACE",
    labelEn: "MARKETPLACE",
    x1: 338.04,
    y1: 82.62,
    x2: 378.07,
    y2: 223.06,
    cx: 335.3,
    cy: 73.01,
    labelX: 321.2,
    labelY: 73.01,
    anchor: "end",
    delay: "-3.75s",
  },
  // p:6
  {
    p: 6,
    labelId: "ACCOUNTING",
    labelEn: "ACCOUNTING",
    x1: 338.04,
    y1: 517.38,
    x2: 378.07,
    y2: 376.94,
    cx: 335.3,
    cy: 526.99,
    labelX: 321.2,
    labelY: 526.99,
    anchor: "end",
    delay: "-4.5s",
  },
  // p:7
  {
    p: 7,
    labelId: "MULTI-CABANG",
    labelEn: "MULTI-BRANCH",
    x1: 569.49,
    y1: 140.68,
    x2: 458.29,
    y2: 245.21,
    cx: 576.78,
    cy: 133.83,
    labelX: 592.78,
    labelY: 133.83,
    anchor: "start",
    delay: "-5.25s",
  },
  // p:8
  {
    p: 8,
    labelId: "WEBSITE",
    labelEn: "WEBSITE",
    x1: 168.22,
    y1: 358.38,
    x2: 322.42,
    y2: 319.54,
    cx: 158.52,
    cy: 360.82,
    labelX: 144.42,
    labelY: 360.82,
    anchor: "end",
    delay: "-6s",
  },
  // p:9
  {
    p: 9,
    labelId: "CUSTOM SYSTEM",
    labelEn: "CUSTOM SYSTEM",
    x1: 631.78,
    y1: 358.38,
    x2: 477.58,
    y2: 319.54,
    cx: 641.48,
    cy: 360.82,
    labelX: 657.48,
    labelY: 360.82,
    anchor: "start",
    delay: "-6.75s",
  },
  // p:10
  {
    p: 10,
    labelId: "E-COMMERCE",
    labelEn: "E-COMMERCE",
    x1: 230.51,
    y1: 140.68,
    x2: 341.71,
    y2: 245.21,
    cx: 223.22,
    cy: 133.83,
    labelX: 209.12,
    labelY: 133.83,
    anchor: "end",
    delay: "-7.5s",
  },
  // p:11
  {
    p: 11,
    labelId: "PURCHASING",
    labelEn: "PURCHASING",
    x1: 461.96,
    y1: 517.38,
    x2: 421.93,
    y2: 376.94,
    cx: 464.7,
    cy: 526.99,
    labelX: 480.7,
    labelY: 526.99,
    anchor: "start",
    delay: "-8.25s",
  },
];

/**
 * Split label into 2 lines ONLY IF length > 11 AND contains space (split at space).
 * Hyphenated words (e.g. REAL-TIME, MULTI-CABANG, E-COMMERCE) are NEVER split at hyphens.
 * Computed dynamically.
 */
function getLabelLines(text: string): { line1: string; line2: string } {
  // If length <= 11 or no space, return 1 line
  if (text.length <= 11 || !text.includes(" ")) {
    return { line1: text, line2: "" };
  }

  const words = text.split(" ");
  if (words.length <= 1) {
    return { line1: text, line2: "" };
  }

  // Find space split index that minimizes max line length while keeping & at end of line 1
  let bestIndex = 1;
  let minMaxLen = Infinity;

  for (let i = 1; i < words.length; i++) {
    const l1 = words.slice(0, i).join(" ");
    const l2 = words.slice(i).join(" ");
    // Ensure '&' does not end up at the start of line 2
    if (l2.startsWith("&")) continue;
    const maxLen = Math.max(l1.length, l2.length);
    if (maxLen < minMaxLen) {
      minMaxLen = maxLen;
      bestIndex = i;
    }
  }

  const line1 = words.slice(0, bestIndex).join(" ");
  const line2 = words.slice(bestIndex).join(" ");
  return { line1, line2 };
}

export default function ArgrIntegrationDiagram({ lang }: ArgrIntegrationDiagramProps) {
  const [mounted, setMounted] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    setMounted(true);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    if (!svgRef.current) return;
    const updateTheme = () => {
      const theme = document.documentElement.getAttribute("data-theme") || "dark";
      svgRef.current?.setAttribute("data-theme", theme);
    };
    updateTheme();
    const mo = new MutationObserver(updateTheme);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => mo.disconnect();
  }, []);

  if (!mounted) {
    return (
      <div
        className="argr-diagram-stage"
        style={{ width: "100%", aspectRatio: "860/600" }}
        aria-hidden="true"
      />
    );
  }

  return (
    <div className="argr-diagram-stage">
      <svg
        ref={svgRef}
        viewBox="-30 0 860 600"
        preserveAspectRatio="xMidYMid meet"
        role="img"
        aria-label={lang === "en" ? "ARGR Integrated System Diagram" : "Diagram Sistem Terintegrasi ARGR"}
        className="argr-diagram-svg"
        data-theme={document.documentElement.getAttribute("data-theme") || "dark"}
        data-lang={lang}
      >
        <defs>
          <pattern id="argr-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M40 0H0V40" fill="none" stroke="var(--argr-diagram-grid)" strokeWidth="1" />
          </pattern>
          <radialGradient id="argr-fade" cx="50%" cy="50%" r="50%">
            <stop offset="40%" stopColor="#000" stopOpacity="1" />
            <stop offset="100%" stopColor="#000" stopOpacity="0" />
          </radialGradient>
          <mask id="argr-grid-mask">
            <rect width="100%" height="100%" fill="url(#argr-fade)" />
          </mask>
        </defs>

        <rect
          className="argr-diagram-grid-rect"
          width="100%"
          height="100%"
          fill="url(#argr-grid)"
          mask="url(#argr-grid-mask)"
          aria-hidden="true"
        />

        <circle
          className="argr-diagram-orbit"
          cx="400"
          cy="300"
          r="160"
          fill="none"
          stroke="var(--argr-diagram-line-soft)"
          strokeWidth="1"
          aria-hidden="true"
        />

        {NODE_GEOS.map((node) => {
          const rawLabel = lang === "en" ? node.labelEn : node.labelId;
          const { line1, line2 } = getLabelLines(rawLabel);

          // Calculate exact vector from node start (x1, y1) to hub end (x2, y2)
          const dxVal = node.x2 - node.x1;
          const dyVal = node.y2 - node.y1;

          return (
            <g
              key={node.p}
              className="argr-diagram-node"
              style={{ "--p": node.p } as React.CSSProperties}
              data-module={rawLabel}
            >
              <line
                className="argr-diagram-line"
                x1={node.x1}
                y1={node.y1}
                x2={node.x2}
                y2={node.y2}
                aria-hidden="true"
              />
              <line
                className="argr-diagram-hot"
                x1={node.x1}
                y1={node.y1}
                x2={node.x2}
                y2={node.y2}
                style={{ animation: reducedMotion ? "none" : "argr-hot 18s ease-in-out infinite" }}
                aria-hidden="true"
              />

              <circle
                className="argr-diagram-ring"
                cx={node.cx}
                cy={node.cy}
                r="7"
                style={{
                  transformOrigin: `${node.cx}px ${node.cy}px`,
                  animation: reducedMotion ? "none" : "argr-ring 18s ease-out infinite",
                  animationDelay: `${node.p * 1.5}s`,
                }}
                aria-hidden="true"
              />
              <circle
                className="argr-diagram-node-bg"
                cx={node.cx}
                cy={node.cy}
                r="7"
                aria-hidden="true"
              />
              <circle
                className="argr-diagram-node-dot"
                cx={node.cx}
                cy={node.cy}
                r="2.6"
                aria-hidden="true"
              />

              <g className="argr-diagram-beat" style={{ animationDelay: `${node.p * 1.5}s` }}>
                <circle
                  className="argr-diagram-na"
                  cx={node.cx}
                  cy={node.cy}
                  r="7"
                  style={{
                    transformOrigin: `${node.cx}px ${node.cy}px`,
                    animation: reducedMotion ? "none" : "argr-beat 18s ease-in-out infinite",
                    animationDelay: `${node.p * 1.5}s`,
                  }}
                  aria-hidden="true"
                />
                <circle
                  className="argr-diagram-nf"
                  cx={node.cx}
                  cy={node.cy}
                  r="2.6"
                  style={{
                    transformOrigin: `${node.cx}px ${node.cy}px`,
                    animation: reducedMotion ? "none" : "argr-beat 18s ease-in-out infinite",
                    animationDelay: `${node.p * 1.5}s`,
                  }}
                  aria-hidden="true"
                />
              </g>

              <text
                className="argr-diagram-label"
                x={node.labelX}
                y={node.labelY}
                dy={line2 ? "0" : ".35em"}
                textAnchor={node.anchor}
                style={{
                  animation: reducedMotion ? "none" : "argr-lbl 18s ease-in-out infinite",
                  animationDelay: `${node.p * 1.5}s`,
                }}
              >
                {line1 && (
                  <tspan x={node.labelX} dy={line2 ? "-.25em" : ".35em"}>
                    {line1}
                  </tspan>
                )}
                {line2 && (
                  <tspan x={node.labelX} dy="1.2em">
                    {line2}
                  </tspan>
                )}
              </text>
            </g>
          );
        })}

        <circle
          className="argr-diagram-dash"
          cx="400"
          cy="300"
          r="94"
          style={{ animation: reducedMotion ? "none" : "argr-spin 140s linear infinite" }}
          aria-hidden="true"
        />
        <circle
          className="argr-diagram-hub"
          cx="400"
          cy="300"
          r="80"
          aria-hidden="true"
        />
        <circle
          className="argr-diagram-pulse"
          cx="400"
          cy="300"
          r="80"
          style={{ animation: reducedMotion ? "none" : "argr-pulse 6s ease-out infinite" }}
          aria-hidden="true"
        />
        <text
          className="argr-diagram-brand"
          x="404.7"
          y="300"
          dy=".36em"
          textAnchor="middle"
        >
          ARGR
        </text>
        <rect
          className="argr-diagram-tick"
          x="388"
          y="322"
          width="24"
          height="2"
          rx="1"
          aria-hidden="true"
        />

        {NODE_GEOS.map((node) => {
          const dxVal = node.x2 - node.x1;
          const dyVal = node.y2 - node.y1;
          return (
            <g
              key={`dot-${node.p}`}
              className="argr-diagram-dot"
              style={
                {
                  "--dx": `${dxVal}px`,
                  "--dy": `${dyVal}px`,
                  animationDelay: node.delay,
                  opacity: reducedMotion ? 0.9 : 0,
                  transform: reducedMotion
                    ? `translate(calc(${dxVal}px * 0.5), calc(${dyVal}px * 0.5))`
                    : "translate(0,0)",
                } as React.CSSProperties
              }
              aria-hidden="true"
            >
              <circle className="argr-diagram-dot-h" cx={node.x1} cy={node.y1} r="7" />
              <circle className="argr-diagram-dot-c" cx={node.x1} cy={node.y1} r="2.6" />
            </g>
          );
        })}
      </svg>

      <style jsx global>{`
        .argr-diagram-stage {
          position: relative;
          width: 100%;
          background: transparent;
        }

        .argr-diagram-svg {
          width: 100%;
          height: 100%;
          display: block;
        }

        .argr-diagram-grid-rect path {
          fill: none;
          stroke: var(--argr-diagram-grid);
          stroke-width: 1;
          shape-rendering: crispEdges;
        }

        .argr-diagram-svg :is(circle, ellipse, line, rect, path) {
          vector-effect: non-scaling-stroke;
        }

        .argr-diagram-orbit {
          fill: none;
          stroke: var(--argr-diagram-line-soft);
          stroke-width: 1;
        }

        .argr-diagram-line {
          stroke: var(--argr-diagram-line);
          stroke-width: 1;
        }

        .argr-diagram-hot {
          stroke: var(--argr-diagram-accent);
          stroke-width: 1;
          opacity: 0;
        }

        .argr-diagram-hub {
          fill: var(--argr-diagram-hub-fill);
          stroke: var(--argr-diagram-line);
          stroke-width: 1;
        }

        .argr-diagram-dash {
          fill: none;
          stroke: var(--argr-diagram-line);
          stroke-width: 1.5;
          stroke-linecap: round;
          stroke-dasharray: 0.1 9;
          transform-box: fill-box;
          transform-origin: center;
        }

        .argr-diagram-pulse {
          fill: none;
          stroke: var(--argr-diagram-accent);
          stroke-width: 1;
          opacity: 0;
          transform-box: fill-box;
          transform-origin: center;
        }

        .argr-diagram-brand {
          font: 800 36px var(--font-sans);
          letter-spacing: 0.26em;
          fill: var(--argr-diagram-ink);
          text-rendering: geometricPrecision;
        }

        .argr-diagram-tick {
          fill: var(--argr-diagram-accent);
        }

        .argr-diagram-node-bg {
          fill: var(--argr-diagram-node-fill);
          stroke: var(--argr-diagram-node-stroke);
          stroke-width: 1.25;
        }

        .argr-diagram-node-dot {
          fill: var(--argr-diagram-muted);
        }

        .argr-diagram-na {
          fill: none;
          stroke: var(--argr-diagram-accent);
          stroke-width: 1.25;
        }

        .argr-diagram-nf {
          fill: var(--argr-diagram-accent);
        }

        .argr-diagram-beat {
          opacity: 0;
          animation: beat 18s ease-in-out infinite;
        }

        .argr-diagram-ring {
          fill: none;
          stroke: var(--argr-diagram-accent);
          stroke-width: 1;
          opacity: 0;
          transform-box: fill-box;
          transform-origin: center;
        }

        .argr-diagram-label {
          font: 600 19px var(--font-sans);
          letter-spacing: 0.12em;
          fill: var(--argr-diagram-label);
          opacity: 0.74;
          text-rendering: geometricPrecision;
        }

        .argr-diagram-dot {
          opacity: 0;
          animation: flow 9s ease-in-out infinite;
          animation-delay: var(--d);
        }

        .argr-diagram-dot-h {
          fill: var(--argr-diagram-accent);
          opacity: 0.16;
        }

        .argr-diagram-dot-c {
          fill: var(--argr-diagram-accent);
        }

        @keyframes flow {
          0% {
            transform: translate(0, 0);
            opacity: 0;
          }
          8% {
            opacity: 1;
          }
          37% {
            opacity: 1;
          }
          45%,
          100% {
            transform: translate(var(--dx), var(--dy));
            opacity: 0;
          }
        }

        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes pulse {
          0% {
            transform: scale(1);
            opacity: 0;
          }
          12% {
            opacity: 0.4;
          }
          100% {
            transform: scale(1.22);
            opacity: 0;
          }
        }

        @keyframes beat {
          0% {
            opacity: 0;
          }
          5% {
            opacity: 1;
          }
          14% {
            opacity: 0;
          }
          100% {
            opacity: 0;
          }
        }

        @keyframes hot {
          0% {
            opacity: 0;
          }
          5% {
            opacity: 0.55;
          }
          15% {
            opacity: 0;
          }
          100% {
            opacity: 0;
          }
        }

        @keyframes ring {
          0% {
            transform: scale(1);
            opacity: 0;
          }
          3% {
            opacity: 0.5;
          }
          17%,
          100% {
            transform: scale(2.8);
            opacity: 0;
          }
        }

        @keyframes lbl {
          0% {
            opacity: 0.74;
          }
          5% {
            opacity: 1;
          }
          16% {
            opacity: 0.74;
          }
          100% {
            opacity: 0.74;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .argr-diagram-svg *,
          .argr-diagram-svg *::before,
          .argr-diagram-svg *::after {
            animation: none !important;
          }

          .argr-diagram-dot {
            opacity: 0.9;
            transform: translate(calc(var(--dx) * 0.5), calc(var(--dy) * 0.5));
          }

          .argr-diagram-label {
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}