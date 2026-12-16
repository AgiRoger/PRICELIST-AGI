"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { translations } from "@/lib/translations";

interface NavbarProps {
  lang: "id" | "en";
  /** Set on [locale] pages so nav links get the /id or /en prefix. */
  locale?: "id" | "en";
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
  locale,
  idHref,
  enHref,
  pricingHref,
  careHref,
  faqHref,
  contactHref,
}: NavbarProps) {
  const router = useRouter();
  const isEn = lang === "en";
  const t = translations[lang];
  const prefix = locale ? `/${locale}` : "";
  const pricing =
    pricingHref ?? (locale ? `${prefix}/harga` : isEn ? "/harga-en" : "/harga");
  const care = careHref ?? (locale ? `${prefix}/argr-care` : isEn ? "/argr-care-en" : "/argr-care");
  const faq = faqHref ?? (locale ? `${prefix}/faq` : isEn ? "/faq-en" : "/faq");
  const contact = contactHref ?? (locale ? `${prefix}/contact` : isEn ? "/contact-en" : "/contact");
  const onPricingPage = pricing === "#pricing";

  const home = locale ? `/${locale}` : isEn ? "/index-en" : "/";

  // Logo always goes home, drops any #hash and scrolls to the top, even when
  // the current page already is the home page.
  const onLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey
    )
      return;
    e.preventDefault();
    const path = window.location.pathname.replace(/\/$/, "") || "/";
    if (path === home) {
      window.history.replaceState(null, "", home);
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    } else {
      router.push(home);
    }
  };

  // Keep ?query and #hash when switching language on [locale] pages.
  const keepState = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!locale) return;
    if (
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey
    )
      return;
    e.preventDefault();
    window.location.assign(
      e.currentTarget.href + window.location.search + window.location.hash,
    );
  };


  return (
    <header className="brand-header">
      <div className="header-container">
        <Link
          href={home}
          className="header-logo"
          aria-label={t.nav.homeAria}
          onClick={onLogoClick}
        >
          <span className="logo-fallback">ARGR</span>
        </Link>

        <nav
          className="header-nav"
          id="argr-site-nav"
          aria-label={t.nav.mainNavAria}
        >
          <Link
            href={pricing}
            className="header-nav-link"
            aria-current={onPricingPage ? "page" : undefined}
          >
            {t.nav.pricing}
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
              {t.nav.support}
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
              <Link className="argr-nav-dropdown__item" href={care}>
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
              <Link className="argr-nav-dropdown__item" href={faq}>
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
                {t.nav.faq}
              </Link>
              <Link className="argr-nav-dropdown__item" href={contact}>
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
                {t.nav.contact}
              </Link>
            </div>
          </div>
        </nav>

        <div className="header-actions">
          <div
            className="lang-switch-container"
            role="group"
            aria-label={t.nav.langGroupAria}
          >
            <Link
              href={idHref}
              className={isEn ? "lang-option" : "lang-option is-active"}
              hrefLang={!isEn ? "id" : undefined}
              aria-current={isEn ? undefined : "page"}
              onClick={keepState}
            >
              ID
            </Link>
            <span className="lang-switch-divider" aria-hidden="true"></span>
            <Link
              href={enHref}
              className={isEn ? "lang-option is-active" : "lang-option"}
              hrefLang={isEn ? undefined : "en"}
              aria-current={isEn ? "page" : undefined}
              onClick={keepState}
            >
              EN
            </Link>
          </div>

          <div className="theme-switch-container">
            <button
              id="theme-toggle-btn"
              className="theme-toggle-btn"
              aria-label={t.nav.themeToggle}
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
            aria-label={t.nav.openMenu}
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
