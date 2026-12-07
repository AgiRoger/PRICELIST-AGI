"use client";

import React from "react";
import Link from "next/link";

interface NavbarProps {
  lang: "id" | "en";
  /** lang-switch targets: the active language's own page, the other one gets hreflang */
  idHref: string;
  enHref: string;
  /** pricing pages point at their own "#pricing" anchor, other pages at the pricing page */
  pricingHref?: string;
  careHref?: string;
  faqHref?: string;
  contactHref?: string;
}

export default function Navbar({
  lang,
  idHref,
  enHref,
  pricingHref,
  careHref = "/argr-care",
  faqHref = "/faq",
  contactHref = "/contact",
}: NavbarProps) {
  const isEn = lang === "en";
  const pricing = pricingHref ?? (isEn ? "/harga-en" : "/harga");
  const onPricingPage = pricing === "#pricing";

  return (
    <header className="brand-header">
      <div className="header-container">
        <Link
          href={isEn ? "/index-en" : "/"}
          className="header-logo"
          aria-label={isEn ? "ARGR Home" : "ARGR Beranda"}
        >
          <img
            id="header-logo-img"
            src="/assets/logo/argr-logo-light.png"
            alt="ARGR Logo"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = "none";
              document
                .getElementById("header-logo-fallback")
                ?.style.setProperty("display", "block");
            }}
          />
          <span
            id="header-logo-fallback"
            className="logo-fallback"
            style={{ display: "none" }}
          >
            ARGR
          </span>
        </Link>

        <nav
          className="header-nav"
          id="argr-site-nav"
          aria-label={isEn ? "Main navigation" : "Navigasi utama"}
        >
          <Link
            href={pricing}
            className="header-nav-link"
            aria-current={onPricingPage ? "page" : undefined}
          >
            {isEn ? "Pricing" : "Harga"}
          </Link>

          <div className="argr-nav-dropdown" data-argr-dropdown>
            <button
              type="button"
              className="header-nav-link argr-nav-dropdown__trigger"
              id="argr-support-trigger"
              aria-haspopup="true"
              aria-expanded="false"
              aria-controls="argr-support-menu"
            >
              Support
              <svg
                className="argr-nav-dropdown__chevron"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M6 9l6 6 6-6"></path>
              </svg>
            </button>

            <div className="argr-nav-dropdown__menu" id="argr-support-menu">
              <Link className="argr-nav-dropdown__item" href={careHref}>
                <svg
                  className="argr-nav-dropdown__icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                </svg>
                ARGR Care
              </Link>
              <Link className="argr-nav-dropdown__item" href={faqHref}>
                <svg
                  className="argr-nav-dropdown__icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="10"></circle>
                  <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
                  <line x1="12" y1="17" x2="12.01" y2="17"></line>
                </svg>
                FAQ
              </Link>
              <Link className="argr-nav-dropdown__item" href={contactHref}>
                <svg
                  className="argr-nav-dropdown__icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
                </svg>
                {isEn ? "Contact Us" : "Hubungi Kami"}
              </Link>
            </div>
          </div>
        </nav>

        <div className="header-actions">
          <div
            className="lang-switch-container"
            role="group"
            aria-label="Pilih bahasa website / Choose website language"
          >
            <Link
              href={idHref}
              className={isEn ? "lang-option" : "lang-option is-active"}
              hrefLang={!isEn ? "id" : undefined}
              aria-current={isEn ? undefined : "page"}
            >
              ID
            </Link>
            <span className="lang-switch-divider" aria-hidden="true"></span>
            <Link
              href={enHref}
              className={isEn ? "lang-option is-active" : "lang-option"}
              hrefLang={isEn ? undefined : "en"}
              aria-current={isEn ? "page" : undefined}
            >
              EN
            </Link>
          </div>

          <div className="theme-switch-container">
            <button
              id="theme-toggle-btn"
              className="theme-toggle-btn"
              aria-label="Toggle Theme"
            >
              <span className="theme-toggle-icon sun">
                <svg viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="4"></circle>
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>
                </svg>
              </span>
              <span className="theme-toggle-icon moon">
                <svg viewBox="0 0 24 24">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                </svg>
              </span>
              <span className="theme-toggle-pill"></span>
            </button>
          </div>

          <button
            type="button"
            className="argr-menu-btn"
            id="argr-menu-btn"
            aria-label={isEn ? "Open navigation menu" : "Buka menu navigasi"}
            aria-expanded="false"
            aria-controls="argr-site-nav"
          >
            <span className="argr-menu-btn__bar"></span>
            <span className="argr-menu-btn__bar"></span>
            <span className="argr-menu-btn__bar"></span>
          </button>
        </div>
      </div>
    </header>
  );
}
