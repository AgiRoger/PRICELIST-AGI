"use client";

import { useEffect, useLayoutEffect, useRef, useState, startTransition, type ReactNode } from "react";
import { PRICING_TABS, WEBSITE_TAB_DATA, CUSTOM_TAB_DATA } from "@/data/pricing";
import "@/styles/components/PricingTabs.css";

type TabKey = "pos" | "website" | "custom";

interface TabPanel {
  key: TabKey;
  label: string;
  content: ReactNode;
}

interface PricingTabsProps {
  lang: "id" | "en";
  tabs: TabPanel[];
}

function WebsiteTab({ lang }: { lang: "id" | "en" }) {
  const data = WEBSITE_TAB_DATA[lang];
  const waUrl =
    lang === "id"
      ? "https://wa.me/6283126043763?text=Halo%20ARGR%2C%20saya%20tertarik%20dengan%20paket%20Website"
      : "https://wa.me/6283126043763?text=Hello%20ARGR%2C%20I%20am%20interested%20in%20the%20Website%20package";

  return (
    <>
      <div className="pricing-tabs__grid" role="list">
        {data.plans.map((plan, idx) => (
          <article
            key={plan.title}
            className="pricing-tabs__card glow-card"
            role="listitem"
            style={{ "--d": `${(idx * 0.12 + 0.05).toFixed(2)}s` } as React.CSSProperties}
          >
            <h2>{plan.title}</h2>
            <div className="pricing-tabs__eyebrow">{plan.type}</div>
            <div className="pricing-tabs__price">
              <small>Rp</small>
              <span className="pricing-tabs__amt">{plan.price}</span>
            </div>
            <p className="pricing-tabs__note">{plan.note}</p>
            <ul className="pricing-tabs__features">
              {plan.features.map((feature, j) => (
                <li key={feature} style={{ "--j": j } as React.CSSProperties}>
                  <span className="pricing-tabs__check">+</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <a
              className="pricing-tabs__cta no-underline"
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>{plan.cta}</span>
              <span className="pricing-tabs__cta-arrow" aria-hidden="true">→</span>
            </a>
          </article>
        ))}
      </div>
      <p className="pricing-tabs__foot">{data.foot}</p>
    </>
  );
}

function CustomTab({ lang }: { lang: "id" | "en" }) {
  const data = CUSTOM_TAB_DATA[lang];
  const waUrl =
    lang === "id"
      ? "https://wa.me/6283126043763?text=Halo%20ARGR%2C%20saya%20tertarik%20dengan%20Sistem%20Kustom"
      : "https://wa.me/6283126043763?text=Hello%20ARGR%2C%20I%20am%20interested%20in%20a%20Custom%20System";

  return (
    <>
      <div className="pricing-tabs__grid" role="list">
        {data.plans.map((plan, idx) => (
          <article
            key={plan.title}
            className="pricing-tabs__card glow-card"
            role="listitem"
            style={{ "--d": `${(idx * 0.12 + 0.05).toFixed(2)}s` } as React.CSSProperties}
          >
            <h2>{plan.title}</h2>
            <div className="pricing-tabs__eyebrow">{plan.type}</div>
            <div className="pricing-tabs__price">{plan.price}</div>
            <p className="pricing-tabs__note">{plan.note}</p>
            <ul className="pricing-tabs__features">
              {plan.features.map((feature, j) => (
                <li key={feature} style={{ "--j": j } as React.CSSProperties}>
                  <span className="pricing-tabs__check">+</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <a
              className="pricing-tabs__cta no-underline"
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>{plan.cta}</span>
              <span className="pricing-tabs__cta-arrow" aria-hidden="true">→</span>
            </a>
          </article>
        ))}
      </div>
      <p className="pricing-tabs__foot">{data.foot}</p>
    </>
  );
}

export { WebsiteTab, CustomTab };

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export default function PricingTabs({ lang, tabs }: PricingTabsProps) {
  const [active, setActive] = useState<TabKey>(tabs[0].key);
  const [shown, setShown] = useState<TabKey>(tabs[0].key);
  const pill = useRef<HTMLSpanElement>(null);
  const btns = useRef<Record<TabKey, HTMLButtonElement | null>>({
    pos: null,
    website: null,
    custom: null,
  });
  const activeRef = useRef(active);
  const first = useRef(true);
  const prevLabels = useRef("");
  const labelsKey = tabs.map((t) => t.label).join("|");
  activeRef.current = active;

  const place = (instant: boolean) => {
    const b = btns.current[activeRef.current];
    const p = pill.current;
    if (!b || !p) return;
    if (instant) p.style.transition = "none";
    p.style.width = b.offsetWidth + "px";
    p.style.transform = "translateX(" + b.offsetLeft + "px)";
    if (instant) {
      void p.offsetWidth;
      p.style.transition = "";
    }
  };

  useIsoLayoutEffect(() => {
    const labelsChanged = prevLabels.current !== labelsKey;
    place(first.current || labelsChanged);
    first.current = false;
    prevLabels.current = labelsKey;
  }, [active, labelsKey]);

  useEffect(() => {
    const redo = () => place(true);
    window.addEventListener("resize", redo);
    document.fonts?.ready.then(redo);
    return () => window.removeEventListener("resize", redo);
  }, []);

  const select = (key: TabKey) => {
    if (key === active) return;
    setActive(key);
    startTransition(() => setShown(key));
  };

  return (
    <>
      <div className="pt-tabs" role="tablist">
        <span className="pt-pill" ref={pill} aria-hidden="true" />
        {tabs.map((t) => (
          <button
            key={t.key}
            ref={(el) => { btns.current[t.key] = el; }}
            type="button"
            role="tab"
            aria-selected={active === t.key}
            className={"pt-tab" + (active === t.key ? " is-active" : "")}
            onClick={() => select(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div key={shown} className="pt-panel">
        {tabs.find((t) => t.key === shown)?.content}
      </div>
    </>
  );
}