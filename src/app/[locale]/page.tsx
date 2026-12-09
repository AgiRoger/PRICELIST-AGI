import "../../styles/routes/home.css";
import { notFound } from "next/navigation";
import PageLayout from "@/components/PageLayout";
import ArgrIntegrationDiagram from "@/components/ArgrIntegrationDiagram";
import { isLocale, translations } from "@/lib/translations";
import { renderAccent } from "@/lib/accent";

interface HomePageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: HomePageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return {
    title: translations[locale].meta.homeTitle,
  };
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const t = translations[locale];

  return (
    <PageLayout lang={locale} locale={locale} idHref="/id" enHref="/en">
      <main>
        <section className="pricing-hero">
          <div className="hero-badge">
            <svg
              width="10"
              height="10"
              viewBox="0 0 10 10"
              fill="none"
              style={{ marginRight: "4px" }}
            >
              <circle cx="5" cy="5" r="3" fill="currentColor"></circle>
            </svg>
            {t.home.badge}
          </div>
          <h1 className="hero-title">
            {t.home.titleLine1} <br />
            {renderAccent(t.home.titleLine2)}
          </h1>
          <p className="hero-description">{t.home.description}</p>
        </section>

        <section className="custom-solution-section">
          <div className="custom-solution-card">
            <div className="custom-info">
              <h2>{t.home.customTitle}</h2>
              <p>{t.home.customParagraph}</p>
              <p
                style={{
                  fontSize: "0.8125rem",
                  color: "var(--text-muted)",
                  marginBottom: "var(--space-xl)",
                }}
              >
                {t.home.customNote}
              </p>
              <a
                href={t.home.customWaHref}
                className="btn-magnetic"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>{t.home.customCta}</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M5 12h14M12 5l7 7-7 7" strokeWidth="2"></path>
                </svg>
              </a>
            </div>

            <div className="custom-diagram-container">
              <ArgrIntegrationDiagram lang={locale} />
            </div>
          </div>
        </section>
      </main>
    </PageLayout>
  );
}
