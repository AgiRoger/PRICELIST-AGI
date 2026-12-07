import "../../styles/routes/care.css";
import Link from "next/link";
import PageLayout from "@/components/PageLayout";

export const metadata = {
  title: "ARGR Care — Layanan Pelanggan Responsif 24 Jam",
  description:
    "ARGR Care — layanan support dan bantuan teknis untuk operasional bisnis Anda. Hotline 24 jam, teknisi lapangan, dan layanan enterprise.",
};

export default function ArgrCarePage() {
  return (
    <PageLayout lang="id" idHref="/argr-care" enHref="/argr-care-en">
      <main className="argr-care-page">
        <h1 className="argr-care-sr-only">
          ARGR Care — Layanan Pelanggan Responsif 24 Jam
        </h1>

        <section className="argr-care-hero">
          <div className="argr-care-wrap">
            <div className="argr-care-hero__grid">
              <div className="argr-care-hero__copy">
                <span className="argr-care-eyebrow">Customer Support</span>
                <h2 className="argr-care-h1">
                  Layanan Pelanggan Responsif{" "}
                  <span className="serif-italic">24 Jam</span>
                </h2>
                <div className="argr-care-hero__actions">
                  <Link
                    className="argr-care-cta argr-care-cta--primary"
                    href="/contact"
                  >
                    Hubungi Kami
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
                <img src="" alt="" />
                <span className="argr-care-media__label">
                  ARGR / CUSTOMER SUPPORT
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="argr-care-support">
          <div className="argr-care-wrap">
            <div className="argr-care-support__head">
              <span className="argr-care-eyebrow">ARGR Care</span>
              <h2 className="argr-care-h2">Layanan Support Kami</h2>
              <p className="argr-care-lead">
                Dukungan yang dirancang untuk menjaga operasional bisnis Anda
                tetap optimal.
              </p>
            </div>
            <div className="argr-care-support__grid">
              <div className="argr-care-card">
                <div className="argr-care-card__icon">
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
                </div>
                <h3 className="argr-care-card__title">Support Hotline 24/7</h3>
                <p className="argr-care-card__desc">
                  Tim kami selalu siap membantu Anda kapan saja.
                </p>
                <ul className="argr-care-card__list">
                  <li className="argr-care-card__check">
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
                    <span>Konsultasi masalah teknis</span>
                  </li>
                  <li className="argr-care-card__check">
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
                    <span>Bantuan pengaturan sistem</span>
                  </li>
                  <li className="argr-care-card__check">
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
                    <span>Pelatihan penggunaan fitur</span>
                  </li>
                </ul>
              </div>

              <div className="argr-care-card">
                <div className="argr-care-card__icon">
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
                </div>
                <h3 className="argr-care-card__title">
                  Support Teknis Lapangan
                </h3>
                <p className="argr-care-card__desc">
                  Teknisi ahli siap datang ke lokasi Anda.
                </p>
                <ul className="argr-care-card__list">
                  <li className="argr-care-card__check">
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
                    <span>Instalasi perangkat keras</span>
                  </li>
                  <li className="argr-care-card__check">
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
                    <span>Perbaikan dan pemeliharaan</span>
                  </li>
                  <li className="argr-care-card__check">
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
                    <span>Optimasi jaringan lokal</span>
                  </li>
                </ul>
              </div>

              <div className="argr-care-card">
                <div className="argr-care-card__icon">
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
                </div>
                <h3 className="argr-care-card__title">Support Enterprise</h3>
                <p className="argr-care-card__desc">
                  Dukungan khusus untuk bisnis berskala besar.
                </p>
                <ul className="argr-care-card__list">
                  <li className="argr-care-card__check">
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
                    <span>Tim support dedicated</span>
                  </li>
                  <li className="argr-care-card__check">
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
                    <span>Channel komunikasi eksklusif</span>
                  </li>
                  <li className="argr-care-card__check">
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
                    <span>SLA prioritas tinggi</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="argr-care-addons">
          <div className="argr-care-wrap">
            <div className="argr-care-addons__head">
              <span className="argr-care-eyebrow">Layanan Tambahan</span>
              <h2 className="argr-care-h2">
                Operasional Lebih Efisien dengan{" "}
                <span className="serif-italic">Paket Tambahan</span>
              </h2>
              <p className="argr-care-lead">
                Dukungan ekstra untuk menjaga performa bisnis Anda tetap
                optimal.
              </p>
            </div>
            <div className="argr-care-addons__grid">
              <div className="argr-care-addon">
                <h3 className="argr-care-addon__title">Training Tambahan</h3>
                <p className="argr-care-addon__desc">
                  Pelatihan ekstra penggunaan sistem.
                </p>
                <span className="argr-care-addon__price">Rp 250.000</span>
                <div className="argr-care-addon__btn">
                  <a
                    className="argr-care-cta argr-care-cta--ghost"
                    href="https://wa.me/6283126043763?text=Halo%20ARGR%2C%20saya%20ingin%20membeli%20paket%20Training%20Tambahan."
                  >
                    Beli Sekarang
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

              <div className="argr-care-addon">
                <h3 className="argr-care-addon__title">ARGR Pay</h3>
                <p className="argr-care-addon__desc">
                  Pembayaran digital QRIS &amp; EDC terintegrasi.
                </p>
                <div className="argr-care-addon__btn">
                  <a
                    className="argr-care-cta argr-care-cta--ghost"
                    href="https://wa.me/6283126043763?text=Halo%20ARGR%2C%20saya%20ingin%20mendaftar%20ARGR%20Pay."
                  >
                    Daftar Sekarang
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

              <div className="argr-care-addon">
                <h3 className="argr-care-addon__title">Upgrade Paket</h3>
                <p className="argr-care-addon__desc">
                  Tingkatkan efisiensi dengan fitur automasi lengkap.
                </p>
                <div className="argr-care-addon__btn">
                  <a
                    className="argr-care-cta argr-care-cta--ghost"
                    href="https://wa.me/6283126043763?text=Halo%20ARGR%2C%20saya%20ingin%20konsultasi%20upgrade%20paket."
                  >
                    Konsultasi Sekarang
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
            </div>
          </div>
        </section>

        <section className="argr-care-faq">
          <div className="argr-care-wrap">
            <div className="argr-care-faq__head">
              <h2 className="argr-care-h2">
                Pertanyaan yang Sering{" "}
                <span className="serif-italic">Diajukan</span>
              </h2>
              <p className="argr-care-lead">
                Pelajari lebih jauh tentang ARGR Care.
              </p>
            </div>
            <div className="argr-care-faq__list">
              <details className="argr-care-faq__item">
                <summary className="argr-care-faq__q">
                  Apa itu ARGR Care?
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
                  <p>
                    ARGR Care adalah layanan support dan bantuan teknis yang
                    dirancang untuk memastikan sistem operasional bisnis Anda
                    berjalan optimal. Layanan ini mencakup bantuan daring,
                    teknisi lapangan, serta penanganan khusus untuk bisnis
                    berskala besar.
                  </p>
                </div>
              </details>
              <details className="argr-care-faq__item">
                <summary className="argr-care-faq__q">
                  Bagaimana ARGR Care membantu mengatur sistem operasional?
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
                  <p>
                    ARGR Care membantu melalui pendampingan pengaturan sistem,
                    pelatihan penggunaan fitur, serta pemeliharaan berkala agar
                    operasional bisnis tetap berjalan efisien dan tanpa hambatan
                    teknis yang mengganggu.
                  </p>
                </div>
              </details>
              <details className="argr-care-faq__item">
                <summary className="argr-care-faq__q">
                  Apakah ARGR Care mencakup bisnis di luar kota besar?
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
                  <p>
                    Ya. ARGR Care melayani bisnis di berbagai kota di Indonesia,
                    termasuk kota-kota di luar Jabodetabek. Tim teknisi kami
                    tersebar untuk menjangkau kebutuhan support di lokasi Anda.
                  </p>
                </div>
              </details>
              <details className="argr-care-faq__item">
                <summary className="argr-care-faq__q">
                  Siapa saja yang bisa menggunakan layanan khusus Enterprise?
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
                  <p>
                    Layanan Enterprise ditujukan untuk bisnis yang memiliki 5
                    outlet atau lebih. Layanan ini memberikan akses ke tim
                    khusus, channel komunikasi eksklusif, serta penanganan
                    prioritas yang disesuaikan dengan skala operasional.
                  </p>
                </div>
              </details>
            </div>
          </div>
        </section>

        <section className="argr-care-cta-final">
          <div className="argr-care-wrap">
            <div className="argr-care-cta-final__inner">
              <span className="argr-care-eyebrow">Siap Membantu</span>
              <h2 className="argr-care-h2">
                Punya Pertanyaan? Kami Siap Membantu{" "}
                <span className="serif-italic">24 Jam</span>
              </h2>
              <p className="argr-care-lead">
                Tim kami selalu siap menjawab pertanyaan Anda.
              </p>
              <div className="argr-care-cta-final__actions">
                <a
                  className="argr-care-cta argr-care-cta--primary"
                  href="https://wa.me/6283126043763?text=Halo%20ARGR%2C%20saya%20ingin%20menjadwalkan%20demo."
                >
                  Jadwalkan Demo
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
