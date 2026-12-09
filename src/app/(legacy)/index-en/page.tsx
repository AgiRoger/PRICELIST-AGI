import "../../../styles/routes/home.css";
import PageLayout from "@/components/PageLayout";
import ArgrIntegrationDiagram from "@/components/ArgrIntegrationDiagram";

export const metadata = {
  title: "ARGR — Premium Business Systems & Operational Solutions",
};

export default function IndexEnPage() {
  return (
    <PageLayout lang="en" idHref="/" enHref="/index-en">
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
            ARGR Implementation Framework
          </div>
          <h1 className="hero-title">
            Premium Business Systems that <br />
            <span className="serif-italic">Grow</span> With You.
          </h1>
          <p className="hero-description">
            ARGR provides POS systems, digital solutions, and integrations
            tailored to your business needs, so your store operations run more
            neatly and orderly.
          </p>
        </section>

        <section className="custom-solution-section">
          <div className="custom-solution-card">
            <div className="custom-info">
              <h2>Does Your Business Need More Than a POS?</h2>
              <p>
                ARGR builds custom, fully integrated systems around your entire
                business process, tailored directly to how your own company
                operates — not a generic system forced to fit.
              </p>
              <p
                style={{
                  fontSize: "0.8125rem",
                  color: "var(--text-muted)",
                  marginBottom: "var(--space-xl)",
                }}
              >
                *Costs for a custom system are based on the scope of work, data
                integration level, and system complexity.
              </p>
              <a
                href="https://wa.me/6283126043763?text=Hello%20ARGR%2C%20I%20would%20like%20to%20consult%20about%20my%20business%20system%20needs."
                className="btn-magnetic"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Consult Your Needs</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M5 12h14M12 5l7 7-7 7" strokeWidth="2"></path>
                </svg>
              </a>
            </div>

            <div className="custom-diagram-container">
              <ArgrIntegrationDiagram lang="en" />
            </div>
          </div>
        </section>
      </main>
    </PageLayout>
  );
}
