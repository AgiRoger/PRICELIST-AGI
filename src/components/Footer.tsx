"use client";

import React from "react";
import { CONTACT_INFO } from "@/data/pricing";
import { translations } from "@/lib/translations";

interface FooterProps {
  lang: "id" | "en";
}

export default function Footer({ lang }: FooterProps) {
  const t = translations[lang];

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
            {t.footer.brandDesc}
          </p>
        </div>

        <div className="footer-links-column">
          <div>
            <h4 className="footer-group-title">
              {t.footer.contactTitle}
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
              {t.footer.socialTitle}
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
        <span>{t.footer.copyright}</span>
        <span>{t.footer.crafted}</span>
      </div>
    </footer>
  );
}
