import "../../../styles/routes/faq.css";
import Link from "next/link";
import PageLayout from "@/components/PageLayout";
import { translations } from "@/lib/translations";
import { renderAccent } from "@/lib/accent";

const t = translations.en;

export const metadata = {
  title: t.faq.metaTitle,
  description: t.faq.metaDescription,
};

function renderFaqAnswer(text: string) {
  return text.split(/(\[[^\]]+\]\([^)]+\))/g).map((part, index) => {
    const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    if (link) {
      const [, label, href] = link;
      const isExternal = href.startsWith("http") || href.startsWith("mailto:");
      if (isExternal) {
        return (
          <a
            key={index}
            className="argr-faq-link"
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
          >
            {label}
          </a>
        );
      }
      const localized = href === "/harga" ? "/harga-en" : href === "/contact" ? "/contact-en" : href;
      return (
        <Link key={index} className="argr-faq-link" href={localized}>
          {label}
        </Link>
      );
    }
    return part;
  });
}

export default function FaqEnPage() {
  return (
    <PageLayout lang="en" idHref="/faq" enHref="/faq-en" faqHref="#daftar-faq">
      <main className="argr-faq-page">
        <h1 className="argr-faq-sr-only">{t.faq.srTitle}</h1>

        <section className="argr-faq-hero">
          <div className="argr-faq-wrap argr-faq-hero__inner">
            <span className="argr-faq-eyebrow">{t.faq.eyebrow}</span>
            <h2 className="argr-faq-h2">{renderAccent(t.faq.heading)}</h2>
            <p className="argr-faq-lead">{t.faq.lead}</p>
          </div>
        </section>

        <section className="argr-faq-section" id="daftar-faq">
          <div className="argr-faq-wrap">
            <div className="argr-faq-list" data-argr-faq-list>
              {t.faq.items.map((item, index) => (
                <article key={index} className={index === 0 ? "argr-faq-item is-open" : "argr-faq-item"}>
                  <h3 className="argr-faq-item__q">
                    <button
                      type="button"
                      className="argr-faq-item__btn"
                      aria-expanded={index === 0 ? "true" : "false"}
                      aria-controls={`faq-${index + 1}-panel`}
                      id={`faq-${index + 1}-btn`}
                    >
                      <span>{item.q}</span>
                      <svg className="argr-faq-item__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M19 9l-7 7-7-7"></path>
                      </svg>
                    </button>
                  </h3>
                  <div className="argr-faq-item__a" id={`faq-${index + 1}-panel`} role="region" aria-labelledby={`faq-${index + 1}-btn`}>
                    <div className="argr-faq-item__text">
                      <p>{renderFaqAnswer(item.a)}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="argr-faq-support">
          <div className="argr-faq-wrap">
            <div className="argr-faq-support__card">
              <span className="argr-faq-eyebrow">{t.faq.support.eyebrow}</span>
              <h2 className="argr-faq-h2">{t.faq.support.title}</h2>
              <p className="argr-faq-lead">{t.faq.support.lead}</p>
              <div className="argr-faq-support__actions">
                <a className="argr-faq-cta argr-faq-cta--primary" href="https://wa.me/6283126043763" target="_blank" rel="noopener noreferrer">
                  {t.faq.support.whatsapp}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                    <path d="M5 12h14M12 5l7 7-7 7" strokeWidth="2"></path>
                  </svg>
                </a>
                <Link className="argr-faq-cta argr-faq-cta--ghost" href="/contact-en">
                  {t.faq.support.contact}
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </PageLayout>
  );
}
