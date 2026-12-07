import "../../styles/routes/contact.css";
import PageLayout from "@/components/PageLayout";

export const metadata = {
  title: "Hubungi ARGR — Konsultasi & Informasi Layanan",
  description:
    "Hubungi ARGR untuk konsultasi sistem POS, ERP, dan solusi digital bisnis. Jadwalkan demo, tanya paket, atau kirim pesan — tim kami siap membantu 24 jam.",
};

export default function ContactPage() {
  return (
    <PageLayout
      lang="id"
      idHref="/contact"
      enHref="/contact-en"
      contactHref="#"
    >
      <main className="argr-contact-page">
        <h1 className="argr-contact-sr-only">
          Hubungi ARGR — Konsultasi &amp; Informasi Layanan
        </h1>

        <section className="argr-contact-direct" id="kontak-langsung">
          <div className="argr-contact-wrap">
            <div className="argr-contact-card">
              <div className="argr-contact-media argr-contact-media--team">
                <img
                  src="/assets/contact/contact-team.png"
                  alt="ARGR"
                  loading="lazy"
                />
                <span className="argr-contact-media__label">ARGR / TEAM</span>
              </div>

              <div className="argr-contact-card__body">
                <span className="argr-contact-card__tag">
                  Sales · Support · Konsultasi
                </span>
                <h2 className="argr-contact-h2">Hubungi Kami</h2>
                <p className="argr-contact-lead">
                  Dapatkan jawaban dari setiap pertanyaanmu terkait layanan
                  ARGR.
                </p>

                <div className="argr-contact-card__rows">
                  <div className="argr-contact-card__row">
                    <span className="argr-contact-card__kicker">
                      WhatsApp / Telepon
                    </span>
                    <a
                      className="argr-contact-card__value"
                      href="https://wa.me/6283126043763"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      +62 831-2604-3763
                    </a>
                  </div>
                  <div className="argr-contact-card__row">
                    <span className="argr-contact-card__kicker">Email</span>
                    <a
                      className="argr-contact-card__value"
                      href="mailto:argr1821@gmail.com"
                    >
                      argr1821@gmail.com
                    </a>
                  </div>
                </div>

                <div
                  className="argr-contact-social"
                  aria-label="Sosial media ARGR"
                >
                  <a
                    className="argr-contact-social__link"
                    href="https://www.instagram.com/argr_digital?stkn=MTFvbXZ2dG85NHJ2Yw=="
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram ARGR"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect
                        x="2"
                        y="2"
                        width="20"
                        height="20"
                        rx="5"
                        ry="5"
                      ></rect>
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                    </svg>
                  </a>
                  <a
                    className="argr-contact-social__link"
                    href="https://wa.me/6283126043763"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp ARGR"
                  >
                    <svg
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
                  </a>
                  <a
                    className="argr-contact-social__link"
                    href="mailto:argr1821@gmail.com"
                    aria-label="Email ARGR"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                      <polyline points="22,6 12,13 2,6"></polyline>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </PageLayout>
  );
}
