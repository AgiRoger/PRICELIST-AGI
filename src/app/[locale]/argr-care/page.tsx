import "../../../styles/routes/care.css";
import CareDots from "@/components/CareDots";
import PageLayout from "@/components/PageLayout";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, translations } from "@/lib/translations";
import { renderAccent } from "@/lib/accent";

interface ArgrCarePageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: ArgrCarePageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return {
    title: translations[locale].care.metaTitle,
    description: translations[locale].care.metaDescription,
  };
}

export default async function ArgrCarePage({ params }: ArgrCarePageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const t = translations[locale];

  return (
    <PageLayout
      lang={locale}
      locale={locale}
      idHref="/id/argr-care"
      enHref="/en/argr-care"
    >
      <main className="argr-care-page">
        <h1 className="argr-care-sr-only">{t.care.metaTitle}</h1>

        <section className="argr-care-hero">
          <div className="argr-care-wrap">
            <div className="argr-care-hero__grid">
              <div className="argr-care-hero__copy">
                <span className="argr-care-eyebrow">
                  {t.care.heroEyebrow}
                </span>
                <h2 className="argr-care-h1">
                  {renderAccent(t.care.heroTitle)}
                </h2>
                <div className="argr-care-hero__actions">
                  <Link
                    className="argr-care-cta argr-care-cta--primary"
                    href={`/${locale}/contact`}
                  >
                    {t.care.heroCta}
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14M12 5l7 7-7 7" strokeWidth="2"></path>
                    </svg>
                  </Link>
                </div>
              </div>
              <div className="argr-care-media">
                <CareDots lang={locale} />
              </div>
            </div>
          </div>
        </section>

        <section className="argr-care-support">
          <div className="argr-care-wrap">
            <div className="argr-care-support__head">
              <span className="argr-care-eyebrow">
                {t.care.support.eyebrow}
              </span>
              <h2 className="argr-care-h2">{t.care.support.title}</h2>
              <p className="argr-care-lead">{t.care.support.lead}</p>
            </div>
            <div className="argr-care-support__grid">
              {t.care.support.cards.map((card, index) => (
                <div className="argr-care-card" key={index}>
                  <div className="argr-care-card__icon">
                    {index === 0 && (
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"></path>
                      </svg>
                    )}
                    {index === 1 && (
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
                      </svg>
                    )}
                    {index === 2 && (
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <rect
                          x="4"
                          y="2"
                          width="16"
                          height="20"
                          rx="2"
                          ry="2"
                        ></rect>
                        <path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"></path>
                      </svg>
                    )}
                  </div>
                  <h3 className="argr-care-card__title">{card.title}</h3>
                  <p className="argr-care-card__desc">{card.desc}</p>
                  <ul className="argr-care-card__list">
                    {card.items.map((item, itemIndex) => (
                      <li className="argr-care-card__check" key={itemIndex}>
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M20 6L9 17l-5-5"></path>
                        </svg>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="argr-care-addons">
          <div className="argr-care-wrap">
            <div className="argr-care-addons__head">
              <span className="argr-care-eyebrow">{t.care.addons.eyebrow}</span>
              <h2 className="argr-care-h2">
                {renderAccent(t.care.addons.title)}
              </h2>
              <p className="argr-care-lead">{t.care.addons.lead}</p>
            </div>
            <div className="argr-care-addons__grid">
              {t.care.addons.items.map((item, index) => (
                <div className="argr-care-addon" key={index}>
                  <h3 className="argr-care-addon__title">{item.title}</h3>
                  <p className="argr-care-addon__desc">{item.desc}</p>
                  {item.price && (
                    <span className="argr-care-addon__price">
                      {item.price}
                    </span>
                  )}
                  <div className="argr-care-addon__btn">
                    <a
                      className="argr-care-cta argr-care-cta--ghost"
                      href={
                        index === 0
                          ? "https://wa.me/6283126043763?text=Halo%20ARGR%2C%20saya%20ingin%20membeli%20paket%20Training%20Tambahan."
                          : index === 1
                            ? "https://wa.me/6283126043763?text=Halo%20ARGR%2C%20saya%20ingin%20mendaftar%20ARGR%20Pay."
                            : "https://wa.me/6283126043763?text=Halo%20ARGR%2C%20saya%20ingin%20konsultasi%20upgrade%20paket."
                      }
                    >
                      {item.cta}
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
              ))}
            </div>
          </div>
        </section>

        <section className="argr-care-faq">
          <div className="argr-care-wrap">
            <div className="argr-care-faq__head">
              <h2 className="argr-care-h2">{renderAccent(t.care.faq.title)}</h2>
              <p className="argr-care-lead">{t.care.faq.lead}</p>
            </div>
            <div className="argr-care-faq__list">
              {t.care.faq.items.map((item, index) => (
                <details className="argr-care-faq__item" key={index}>
                  <summary className="argr-care-faq__q">
                    {item.q}
                    <svg
                      className="argr-care-faq__icon"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M6 9l6 6 6-6"></path>
                    </svg>
                  </summary>
                  <div className="argr-care-faq__a">
                    <p>{item.a}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="argr-care-cta-final">
          <div className="argr-care-wrap">
            <div className="argr-care-cta-final__inner">
              <span className="argr-care-eyebrow">{t.care.final.eyebrow}</span>
              <h2 className="argr-care-h2">
                {renderAccent(t.care.final.title)}
              </h2>
              <p className="argr-care-lead">{t.care.final.lead}</p>
              <div className="argr-care-cta-final__actions">
                <a
                  className="argr-care-cta argr-care-cta--primary"
                  href="https://wa.me/6283126043763?text=Halo%20ARGR%2C%20saya%20ingin%20menjadwalkan%20demo."
                >
                  {t.care.final.cta}
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" strokeWidth="2"></path>
                  </svg>
                </a>
                <Link
                  className="argr-care-cta argr-care-cta--ghost"
                  href={`/${locale}/contact`}
                >
                  {t.care.final.contact}
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </PageLayout>
  );
}
