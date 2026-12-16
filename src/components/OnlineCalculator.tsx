"use client";

import { useRef, useState } from "react";
import {
  CALCULATOR_CONFIG,
  CALCULATOR_COPY,
  CONTACT_INFO,
} from "@/data/pricing";

const {
  basePrice: BASE,
  minUsers: MIN,
  maxUsers: MAX,
  getMultiplier,
} = CALCULATOR_CONFIG;

const rupiah = (value: number) => "Rp" + value.toLocaleString("id-ID");

// kosong/non-angka -> nilai sebelumnya, negatif -> MIN, melebihi batas -> MAX
const sanitize = (raw: string, fallback: number) => {
  const s = String(raw ?? "").trim();
  if (s === "") return fallback;
  const v = Math.floor(Number(s));
  if (!Number.isFinite(v)) return fallback;
  if (v < MIN) return MIN;
  if (v > MAX) return MAX;
  return v;
};

export default function OnlineCalculator({
  lang = "id",
}: {
  lang?: "id" | "en";
}) {
  const t = CALCULATOR_COPY[lang];
  const [count, setCount] = useState(1);
  const [draft, setDraft] = useState("1");
  const inputRef = useRef<HTMLInputElement>(null);

  const normal = count * BASE;
  const total = Math.round(normal * getMultiplier(count));
  const waHref =
    `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=` +
    encodeURIComponent(
      t.waIntro + count + t.waOutro + rupiah(total) + t.waMonth,
    );

  const step = (next: number) => {
    const value = sanitize(String(next), count);
    setCount(value);
    setDraft(String(value));
    inputRef.current?.focus();
  };

  return (
    <div className="calc-card glow-card flex flex-col h-full" id="online-calculator">
      <div className="calc-top">
        <span className="calc-eyebrow">{t.eyebrow}</span>
        <h2 className="calc-title calc-title--online">Online</h2>
        <p className="calc-subhead">{t.subhead}</p>
      </div>

      <div className="calc-mid">
        <div className="calc-mid-left">
          <div className="calc-field-head">
            <label className="calc-label mb-0" htmlFor="calc-users">
              {t.usersLabel}
            </label>
          </div>
          <div className="calc-stepper">
            <button
              type="button"
              className="calc-stepper-btn"
              id="calc-minus"
              aria-label={t.minusLabel}
              onClick={() => step(count - 1)}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <line x1="5" y1="12" x2="19" y2="12"></line>
              </svg>
            </button>
            <input
              id="calc-users"
              ref={inputRef}
              className="calc-input"
              type="number"
              inputMode="numeric"
              min="1"
              max="100000"
              step="1"
              aria-describedby="calc-hint"
              value={draft}
              onChange={(e) => {
                setDraft(e.target.value);
                setCount(sanitize(e.target.value, count));
              }}
              onBlur={() => {
                const value = sanitize(draft, count);
                setCount(value);
                setDraft(String(value));
              }}
            />
            <button
              type="button"
              className="calc-stepper-btn"
              id="calc-plus"
              aria-label={t.plusLabel}
              onClick={() => step(count + 1)}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <line x1="12" y1="5" x2="12" y2="19"></line>
                <line x1="5" y1="12" x2="19" y2="12"></line>
              </svg>
            </button>
          </div>
        </div>

        <div className="calc-mid-right">
          <div className="calc-field-head">
            <span className="calc-label mb-0 inline-flex items-baseline gap-1.5">
              <strong id="calc-count" className="font-bold tabular-nums text-inherit">
                {count}
              </strong>
              <span>{t.resultLabel}</span>
            </span>
          </div>
          <div className="calc-price-box">
            <dl className="calc-breakdown">
              <div className="calc-row" id="calc-normal-row" hidden={count <= 1}>
                <dt>{t.normalLabel}</dt>
                <dd>
                  <span className="calc-price--normal" id="calc-normal">
                    {rupiah(normal)}
                  </span>
                </dd>
              </div>
              <div className="calc-row calc-row--total">
                <dt className="calc-row-label">{t.yourLabel}</dt>
                <dd className="calc-price--you-wrap">
                  <strong className="calc-price--you" id="calc-total">
                    {rupiah(total)}
                  </strong>
                  <span className="calc-price-suffix" id="calc-suffix">
                    {t.suffix}
                  </span>
                </dd>
              </div>
            </dl>
            <span
              className="calc-badge-saved"
              id="calc-saved"
              hidden={count <= 1}
            >
              {t.saved}
            </span>
          </div>
        </div>

        <div className="calc-mid-note">
          <p className="calc-hint" id="calc-hint">
            {t.hint}
          </p>
          <p className="calc-note calc-note--footer">{t.note}</p>
        </div>
      </div>

      <div className="calc-bottom mt-auto">
        <p className="calc-setup-note">{t.setupNote}</p>
        <ul className="space-y-4 mb-0 p-0 list-none">
          <li className="flex items-start gap-3 text-neutral-400 text-sm m-0">
            <span className="pricing-plus select-none" aria-hidden="true">+</span>
            <span>Akses Multi-Device (PC, Tablet, Smartphone)</span>
          </li>
          <li className="flex items-start gap-3 text-neutral-400 text-sm m-0">
            <span className="pricing-plus select-none" aria-hidden="true">+</span>
            <span>Hosting Premium &amp; Domain Kustom</span>
          </li>
          <li className="flex items-start gap-3 text-neutral-400 text-sm m-0">
            <span className="pricing-plus select-none" aria-hidden="true">+</span>
            <span>Sistem Online Backup &amp; Enkripsi Data</span>
          </li>
        </ul>
        <a
          id="calc-wa"
          className="calc-cta mt-auto"
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>{t.ctaText}</span>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path d="M5 12h14M12 5l7 7-7 7" strokeWidth="2"></path>
          </svg>
        </a>
      </div>
    </div>
  );
}
