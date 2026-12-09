"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Scripts from "@/components/Scripts";

interface PageLayoutProps {
  lang: "id" | "en";
  /** Set on [locale] pages so nav links get the /id or /en prefix. */
  locale?: "id" | "en";
  idHref: string;
  enHref: string;
  pricingHref?: string;
  careHref?: string;
  faqHref?: string;
  contactHref?: string;
  children: React.ReactNode;
}

/** Everything the original pages had outside <main>: canvas, nav, footer, scripts. */
export default function PageLayout({
  lang,
  locale,
  idHref,
  enHref,
  pricingHref,
  careHref,
  faqHref,
  contactHref,
  children,
}: PageLayoutProps) {
  return (
    <div className="spatial-canvas">
      <div className="grid-overlay"></div>
      <div className="ambient-glows">
        <div className="glow-orb glow-orb-1"></div>
        <div className="glow-orb glow-orb-2"></div>
        <div className="glow-orb glow-orb-3"></div>
      </div>

      <Navbar
        lang={lang}
        locale={locale}
        idHref={idHref}
        enHref={enHref}
        pricingHref={pricingHref}
        careHref={careHref}
        faqHref={faqHref}
        contactHref={contactHref}
      />

      {children}

      <Footer lang={lang} />
      <Scripts lang={lang} />
    </div>
  );
}
