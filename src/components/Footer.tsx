"use client";

import React from "react";
import { CONTACT_INFO } from "@/data/pricing";

interface FooterProps {
  lang: "id" | "en";
}

export default function Footer({ lang }: FooterProps) {
  const isEn = lang === "en";

  return (
    <footer className="brand-footer">
      <div className="footer-container">
        <div className="footer-brand-column">
          <div className="footer-logo">
            <img
              id="footer-logo-img"
              src="/assets/logo/argr-logo-light.png"
              alt="ARGR Logo"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = "none";
                const fallback = document.getElementById(
                  "footer-logo-fallback",
                );
                if (fallback) fallback.style.display = "block";
              }}
            />
            <span
              id="footer-logo-fallback"
              className="logo-fallback"
              style={{ display: "none", fontSize: "1.25rem" }}
            >
              ARGR
            </span>
          </div>
          <p className="footer-brand-desc">
            {isEn
              ? "ARGR provides POS systems, ERP, and business integrations for companies that need large-scale operational systems."
              : "ARGR menyediakan sistem kasir, ERP, dan integrasi bisnis untuk perusahaan yang membutuhkan sistem operasional berskala besar."}
          </p>
        </div>

        <div className="footer-links-column">
          <div>
            <h4 className="footer-group-title">
              {isEn ? "Contact Us" : "Hubungi Kami"}
            </h4>
            <ul>
              <li className="footer-list-item">
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="footer-link"
                >
                  {CONTACT_INFO.email}
                </a>
              </li>
              <li className="footer-list-item">
                <a
                  href={`https://wa.me/${CONTACT_INFO.whatsappNumber}`}
                  className="footer-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {CONTACT_INFO.whatsappDisplayFormatted}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="footer-group-title">
              {isEn ? "Social Media" : "Sosial Media"}
            </h4>
            <ul>
              <li className="footer-list-item">
                <a
                  href={CONTACT_INFO.instagramUrl}
                  className="footer-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>&copy; 2026 ARGR Digital Agency. All rights reserved.</span>
        <span>Crafted for high-performance operations.</span>
      </div>
    </footer>
  );
}
