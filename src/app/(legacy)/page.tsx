import "../../styles/routes/home.css";
import PageLayout from "@/components/PageLayout";
import ArgrIntegrationDiagram from "@/components/ArgrIntegrationDiagram";

export const metadata = {
  title: "ARGR — Solusi Bisnis & Sistem Operasional Premium",
};

export default function HomePage() {
  return (
    <PageLayout lang="id" idHref="/" enHref="/index-en">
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
            Sistem Bisnis Premium yang <br />
            <span className="serif-italic">Tumbuh</span> Bersama Anda.
          </h1>
          <p className="hero-description">
            ARGR menyediakan sistem kasir, solusi digital, dan integrasi yang
            disesuaikan dengan kebutuhan bisnis Anda, supaya operasional toko
            berjalan lebih rapi dan teratur.
          </p>
        </section>

        <section className="custom-solution-section">
          <div className="custom-solution-card">
            <div className="custom-info">
              <h2>Bisnis Anda Membutuhkan Lebih dari Kasir?</h2>
              <p>
                ARGR membangun sistem kustom yang terintegrasi dengan seluruh
                proses bisnis Anda, disesuaikan langsung dengan cara kerja
                perusahaan Anda sendiri, bukan sistem generik yang dipaksakan
                begitu saja.
              </p>
              <p
                style={{
                  fontSize: "0.8125rem",
                  color: "var(--text-muted)",
                  marginBottom: "var(--space-xl)",
                }}
              >
                *Biaya untuk sistem kustom disesuaikan dengan cakupan
                pengerjaan, tingkat integrasi data, dan kompleksitas sistem.
              </p>
              <a
                href="https://wa.me/6283126043763?text=Halo%20ARGR%2C%20saya%20ingin%20berkonsultasi%20mengenai%20kebutuhan%20sistem%20bisnis."
                className="btn-magnetic"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Konsultasikan Kebutuhan</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M5 12h14M12 5l7 7-7 7" strokeWidth="2"></path>
                </svg>
              </a>
            </div>

            <div className="custom-diagram-container">
              <ArgrIntegrationDiagram lang="id" />
            </div>
          </div>
        </section>
      </main>
    </PageLayout>
  );
}
