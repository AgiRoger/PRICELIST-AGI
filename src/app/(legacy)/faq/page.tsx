import "../../../styles/routes/faq.css";
import Link from "next/link";
import PageLayout from "@/components/PageLayout";

export const metadata = {
  title: "FAQ ARGR — Pertanyaan yang Sering Diajukan",
  description:
    "Pertanyaan yang sering diajukan tentang layanan ARGR — sistem POS, ERP, dan solusi digital bisnis, beserta cara pemesanan, demo, dan dukungan.",
};

export default function FaqPage() {
  return (
    <PageLayout lang="id" idHref="/faq" enHref="/faq-en" faqHref="#daftar-faq">
      <main className="argr-faq-page">
        <h1 className="argr-faq-sr-only">
          FAQ ARGR — Pertanyaan yang Sering Diajukan
        </h1>

        <section className="argr-faq-hero">
          <div className="argr-faq-wrap argr-faq-hero__inner">
            <span className="argr-faq-eyebrow">Argr Support</span>
            <h2 className="argr-faq-h2">
              Pertanyaan yang Sering{" "}
              <span className="serif-italic">Diajukan</span>
            </h2>
            <p className="argr-faq-lead">
              Temukan jawaban seputar layanan, paket, dan cara bekerja sama
              dengan ARGR di bawah ini.
            </p>
          </div>
        </section>

        <section className="argr-faq-section" id="daftar-faq">
          <div className="argr-faq-wrap">
            <div className="argr-faq-list" data-argr-faq-list>
              <article className="argr-faq-item is-open">
                <h3 className="argr-faq-item__q">
                  <button
                    type="button"
                    className="argr-faq-item__btn"
                    aria-expanded="true"
                    aria-controls="faq-1-panel"
                    id="faq-1-btn"
                  >
                    <span>Apa itu ARGR Digital?</span>
                    <svg
                      className="argr-faq-item__icon"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M19 9l-7 7-7-7"></path>
                    </svg>
                  </button>
                </h3>
                <div
                  className="argr-faq-item__a"
                  id="faq-1-panel"
                  role="region"
                  aria-labelledby="faq-1-btn"
                >
                  <div className="argr-faq-item__text">
                    <p>
                      ARGR Digital adalah penyedia sistem POS (kasir), ERP, dan
                      solusi digital bisnis untuk toko ritel, F&amp;B, dan
                      perusahaan yang membutuhkan sistem operasional berskala
                      besar. Semua layanan didukung tim yang siap membantu 24
                      jam.
                    </p>
                  </div>
                </div>
              </article>
              <article className="argr-faq-item">
                <h3 className="argr-faq-item__q">
                  <button
                    type="button"
                    className="argr-faq-item__btn"
                    aria-expanded="false"
                    aria-controls="faq-2-panel"
                    id="faq-2-btn"
                  >
                    <span>Sistem apa saja yang disediakan ARGR?</span>
                    <svg
                      className="argr-faq-item__icon"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M19 9l-7 7-7-7"></path>
                    </svg>
                  </button>
                </h3>
                <div
                  className="argr-faq-item__a"
                  id="faq-2-panel"
                  role="region"
                  aria-labelledby="faq-2-btn"
                >
                  <div className="argr-faq-item__text">
                    <p>
                      ARGR menyediakan kasir (POS), ERP, website dan e-commerce,
                      serta integrasi antar sistem. Setiap solusi bisa
                      disesuaikan dengan kebutuhan operasional bisnis kamu.
                    </p>
                  </div>
                </div>
              </article>
              <article className="argr-faq-item">
                <h3 className="argr-faq-item__q">
                  <button
                    type="button"
                    className="argr-faq-item__btn"
                    aria-expanded="false"
                    aria-controls="faq-3-panel"
                    id="faq-3-btn"
                  >
                    <span>Paket apa saja yang tersedia?</span>
                    <svg
                      className="argr-faq-item__icon"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M19 9l-7 7-7-7"></path>
                    </svg>
                  </button>
                </h3>
                <div
                  className="argr-faq-item__a"
                  id="faq-3-panel"
                  role="region"
                  aria-labelledby="faq-3-btn"
                >
                  <div className="argr-faq-item__text">
                    <p>
                      Tersedia paket Offline, Online, dan Siap Pakai untuk
                      kebutuhan standar, serta Custom System untuk kebutuhan
                      khusus. Detail dan perbandingannya bisa kamu lihat di
                      halaman{" "}
                      <Link className="argr-faq-link" href="/harga">
                        Harga
                      </Link>
                      .
                    </p>
                  </div>
                </div>
              </article>
              <article className="argr-faq-item">
                <h3 className="argr-faq-item__q">
                  <button
                    type="button"
                    className="argr-faq-item__btn"
                    aria-expanded="false"
                    aria-controls="faq-4-panel"
                    id="faq-4-btn"
                  >
                    <span>Apakah ada biaya langganan bulanan?</span>
                    <svg
                      className="argr-faq-item__icon"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M19 9l-7 7-7-7"></path>
                    </svg>
                  </button>
                </h3>
                <div
                  className="argr-faq-item__a"
                  id="faq-4-panel"
                  role="region"
                  aria-labelledby="faq-4-btn"
                >
                  <div className="argr-faq-item__text">
                    <p>
                      Sebagian paket dikenakan biaya langganan bulanan untuk
                      layanan dan pembaruan. Rincian lengkap untuk tiap paket
                      tersedia di halaman{" "}
                      <Link className="argr-faq-link" href="/harga">
                        Harga
                      </Link>
                      .
                    </p>
                  </div>
                </div>
              </article>
              <article className="argr-faq-item">
                <h3 className="argr-faq-item__q">
                  <button
                    type="button"
                    className="argr-faq-item__btn"
                    aria-expanded="false"
                    aria-controls="faq-5-panel"
                    id="faq-5-btn"
                  >
                    <span>Bagaimana cara memesan atau menanyakan paket?</span>
                    <svg
                      className="argr-faq-item__icon"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M19 9l-7 7-7-7"></path>
                    </svg>
                  </button>
                </h3>
                <div
                  className="argr-faq-item__a"
                  id="faq-5-panel"
                  role="region"
                  aria-labelledby="faq-5-btn"
                >
                  <div className="argr-faq-item__text">
                    <p>
                      Kamu bisa menghubungi kami langsung melalui WhatsApp di{" "}
                      <a
                        className="argr-faq-link"
                        href="https://wa.me/6283126043763"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        +62 831-2604-3763
                      </a>{" "}
                      atau email ke{" "}
                      <a
                        className="argr-faq-link"
                        href="mailto:argr1821@gmail.com"
                      >
                        argr1821@gmail.com
                      </a>
                      .
                    </p>
                  </div>
                </div>
              </article>
              <article className="argr-faq-item">
                <h3 className="argr-faq-item__q">
                  <button
                    type="button"
                    className="argr-faq-item__btn"
                    aria-expanded="false"
                    aria-controls="faq-6-panel"
                    id="faq-6-btn"
                  >
                    <span>
                      Bisakah ARGR membuat sistem khusus untuk usaha saya?
                    </span>
                    <svg
                      className="argr-faq-item__icon"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M19 9l-7 7-7-7"></path>
                    </svg>
                  </button>
                </h3>
                <div
                  className="argr-faq-item__a"
                  id="faq-6-panel"
                  role="region"
                  aria-labelledby="faq-6-btn"
                >
                  <div className="argr-faq-item__text">
                    <p>
                      Bisa. Layanan Custom System dirancang untuk kebutuhan yang
                      tidak tercakup paket standar. Konsultasikan kebutuhanmu
                      dan tim kami akan menyusun solusinya.
                    </p>
                  </div>
                </div>
              </article>
              <article className="argr-faq-item">
                <h3 className="argr-faq-item__q">
                  <button
                    type="button"
                    className="argr-faq-item__btn"
                    aria-expanded="false"
                    aria-controls="faq-7-panel"
                    id="faq-7-btn"
                  >
                    <span>Apakah bisa menjadwalkan demo sistem?</span>
                    <svg
                      className="argr-faq-item__icon"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M19 9l-7 7-7-7"></path>
                    </svg>
                  </button>
                </h3>
                <div
                  className="argr-faq-item__a"
                  id="faq-7-panel"
                  role="region"
                  aria-labelledby="faq-7-btn"
                >
                  <div className="argr-faq-item__text">
                    <p>
                      Tentu. Kamu bisa menjadwalkan demo melalui halaman{" "}
                      <Link className="argr-faq-link" href="/contact">
                        Hubungi Kami
                      </Link>{" "}
                      atau langsung chat WhatsApp kami.
                    </p>
                  </div>
                </div>
              </article>
              <article className="argr-faq-item">
                <h3 className="argr-faq-item__q">
                  <button
                    type="button"
                    className="argr-faq-item__btn"
                    aria-expanded="false"
                    aria-controls="faq-8-panel"
                    id="faq-8-btn"
                  >
                    <span>
                      Bagaimana jika saya butuh bantuan setelah berlangganan?
                    </span>
                    <svg
                      className="argr-faq-item__icon"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M19 9l-7 7-7-7"></path>
                    </svg>
                  </button>
                </h3>
                <div
                  className="argr-faq-item__a"
                  id="faq-8-panel"
                  role="region"
                  aria-labelledby="faq-8-btn"
                >
                  <div className="argr-faq-item__text">
                    <p>
                      Tim dukungan ARGR siap membantu melalui WhatsApp, email,
                      maupun halaman{" "}
                      <Link className="argr-faq-link" href="/contact">
                        Hubungi Kami
                      </Link>
                      . Kami usahakan setiap pertanyaan dijawab dengan cepat,
                      termasuk layanan bantuan 24 jam.
                    </p>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="argr-faq-support">
          <div className="argr-faq-wrap">
            <div className="argr-faq-support__card">
              <span className="argr-faq-eyebrow">Masih Butuh Bantuan?</span>
              <h2 className="argr-faq-h2">Pertanyaanmu Belum Terjawab?</h2>
              <p className="argr-faq-lead">
                Tim kami siap membantu 24 jam. Hubungi kami langsung untuk
                konsultasi gratis.
              </p>
              <div className="argr-faq-support__actions">
                <a
                  className="argr-faq-cta argr-faq-cta--primary"
                  href="https://wa.me/6283126043763"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Chat WhatsApp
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
                  className="argr-faq-cta argr-faq-cta--ghost"
                  href="/contact"
                >
                  Hubungi Kami
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </PageLayout>
  );
}
