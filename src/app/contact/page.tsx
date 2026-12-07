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

        <section className="argr-contact-form-section" id="tanya-argr">
          <div className="argr-contact-wrap">
            <div className="argr-contact-form-section__head">
              <span className="argr-contact-eyebrow">Argr Contact</span>
              <h2 className="argr-contact-h2">Tanya ARGR</h2>
              <p className="argr-contact-lead">
                Isi form singkat di bawah jika kamu memiliki pertanyaan.
              </p>
            </div>

            <div className="argr-contact-form-layout">
              <form className="argr-contact-form" data-argr-contact-form>
                <div className="argr-contact-form__grid">
                  <div className="argr-contact-field argr-contact-field--full">
                    <label className="argr-contact-label" htmlFor="cf-topik">
                      Pilih Topik
                    </label>
                    <select
                      className="argr-contact-input argr-contact-select"
                      id="cf-topik"
                      name="topik"
                      required
                    >
                      <option value="" selected={true} disabled>
                        Pilih topik…
                      </option>
                      <option value="Informasi Layanan">
                        Informasi Layanan
                      </option>
                      <option value="Paket Offline">Paket Offline</option>
                      <option value="Paket Online">Paket Online</option>
                      <option value="Paket Siap Pakai">Paket Siap Pakai</option>
                      <option value="Custom System">Custom System</option>
                      <option value="ERP">ERP</option>
                      <option value="Website / E-Commerce">
                        Website / E-Commerce
                      </option>
                      <option value="Konsultasi Lainnya">
                        Konsultasi Lainnya
                      </option>
                    </select>
                  </div>

                  <div className="argr-contact-field">
                    <label className="argr-contact-label" htmlFor="cf-nama">
                      Nama
                    </label>
                    <input
                      className="argr-contact-input"
                      id="cf-nama"
                      name="nama"
                      type="text"
                      placeholder="Nama kamu"
                      autoComplete="name"
                      required
                    />
                  </div>

                  <div className="argr-contact-field">
                    <label className="argr-contact-label" htmlFor="cf-email">
                      Email
                    </label>
                    <input
                      className="argr-contact-input"
                      id="cf-email"
                      name="email"
                      type="email"
                      placeholder="nama@email.com"
                      autoComplete="email"
                      required
                    />
                  </div>

                  <div className="argr-contact-field">
                    <label className="argr-contact-label" htmlFor="cf-telepon">
                      Nomor Telepon
                    </label>
                    <input
                      className="argr-contact-input"
                      id="cf-telepon"
                      name="telepon"
                      type="tel"
                      placeholder="+62 812-3456-7890"
                      autoComplete="tel"
                      required
                    />
                  </div>

                  <div className="argr-contact-field">
                    <label className="argr-contact-label" htmlFor="cf-usaha">
                      Nama Usaha
                    </label>
                    <input
                      className="argr-contact-input"
                      id="cf-usaha"
                      name="usaha"
                      type="text"
                      placeholder="Nama toko / usaha kamu"
                    />
                  </div>

                  <div className="argr-contact-field">
                    <label
                      className="argr-contact-label"
                      htmlFor="cf-jenis-usaha"
                    >
                      Jenis Usaha
                    </label>
                    <select
                      className="argr-contact-input argr-contact-select"
                      id="cf-jenis-usaha"
                      name="jenis_usaha"
                      required
                    >
                      <option value="" selected={true} disabled>
                        Pilih jenis usaha…
                      </option>
                      <option value="Retail">Retail</option>
                      <option value="Bakery">Bakery</option>
                      <option value="Boutique">Boutique</option>
                      <option value="Pet Shop">Pet Shop</option>
                      <option value="Minimarket">Minimarket</option>
                      <option value="Cafe">Cafe</option>
                      <option value="Toko Bangunan">Toko Bangunan</option>
                      <option value="Lainnya">Lainnya</option>
                    </select>
                  </div>

                  <div className="argr-contact-field">
                    <label
                      className="argr-contact-label"
                      htmlFor="cf-lama-usaha"
                    >
                      Lama Usaha
                    </label>
                    <select
                      className="argr-contact-input argr-contact-select"
                      id="cf-lama-usaha"
                      name="lama_usaha"
                      required
                    >
                      <option value="" selected={true} disabled>
                        Pilih lama usaha…
                      </option>
                      <option value="Baru memulai">Baru memulai</option>
                      <option value="< 1 tahun">&lt; 1 tahun</option>
                      <option value="1-3 tahun">1–3 tahun</option>
                      <option value="3-5 tahun">3–5 tahun</option>
                      <option value="> 5 tahun">&gt; 5 tahun</option>
                    </select>
                  </div>

                  <div className="argr-contact-field">
                    <label className="argr-contact-label" htmlFor="cf-provinsi">
                      Provinsi
                    </label>
                    <select
                      className="argr-contact-input argr-contact-select"
                      id="cf-provinsi"
                      name="provinsi"
                      required
                    >
                      <option value="" selected={true} disabled>
                        Pilih provinsi…
                      </option>
                      <option value="DKI Jakarta">DKI Jakarta</option>
                      <option value="Jawa Barat">Jawa Barat</option>
                      <option value="Jawa Tengah">Jawa Tengah</option>
                      <option value="DI Yogyakarta">DI Yogyakarta</option>
                      <option value="Jawa Timur">Jawa Timur</option>
                      <option value="Banten">Banten</option>
                      <option value="Bali">Bali</option>
                      <option value="Sumatera Utara">Sumatera Utara</option>
                      <option value="Sulawesi Selatan">Sulawesi Selatan</option>
                      <option value="Kalimantan Timur">Kalimantan Timur</option>
                    </select>
                  </div>

                  <div className="argr-contact-field">
                    <label className="argr-contact-label" htmlFor="cf-kota">
                      Kota
                    </label>

                    <select
                      className="argr-contact-input argr-contact-select"
                      id="cf-kota"
                      name="kota"
                      required
                    >
                      <option value="" selected={true} disabled>
                        Pilih kota…
                      </option>
                      <option value="Jakarta">Jakarta</option>
                      <option value="Bekasi">Bekasi</option>
                      <option value="Bogor">Bogor</option>
                      <option value="Depok">Depok</option>
                      <option value="Bandung">Bandung</option>
                      <option value="Semarang">Semarang</option>
                      <option value="Yogyakarta">Yogyakarta</option>
                      <option value="Surabaya">Surabaya</option>
                      <option value="Medan">Medan</option>
                      <option value="Makassar">Makassar</option>
                      <option value="Samarinda">Samarinda</option>
                    </select>
                  </div>

                  <div className="argr-contact-field argr-contact-field--full">
                    <label className="argr-contact-label" htmlFor="cf-pesan">
                      Pesan
                    </label>
                    <textarea
                      className="argr-contact-input argr-contact-textarea"
                      id="cf-pesan"
                      name="pesan"
                      rows={5}
                      placeholder="Tulis pesanmu di sini..."
                      required
                    ></textarea>
                  </div>

                  <div className="argr-contact-field argr-contact-field--full">
                    <button
                      type="submit"
                      className="argr-contact-cta argr-contact-cta--primary argr-contact-submit"
                    >
                      Kirim Pesan
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M5 12h14M12 5l7 7-7 7" strokeWidth="2"></path>
                      </svg>
                    </button>
                    <p className="argr-contact-form-note">
                      Kami biasanya membalas dalam 1×24 jam kerja. Butuh jawaban
                      cepat? Hubungi kami langsung melalui WhatsApp.
                    </p>
                  </div>
                </div>
              </form>

              <div className="argr-contact-media argr-contact-media--person">
                <img
                  src="/assets/contact/contact-person.png"
                  alt="Perwakilan dukungan ARGR"
                  loading="lazy"
                />
                <span className="argr-contact-media__label">
                  ARGR SUPPORT / CONSULTANT
                </span>
              </div>

              <div
                className="argr-contact-form-success"
                data-argr-contact-success
                role="status"
                aria-live="polite"
              >
                <span className="argr-contact-form-success__check">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M20 6L9 17l-5-5" strokeWidth="2"></path>
                  </svg>
                </span>
                <strong>Pesan Terkirim</strong>
                <p>
                  Terima kasih, pesan kamu sudah sampai di tim ARGR dan akan
                  segera kami balas. Untuk respon tercepat, kirim langsung ke
                  WhatsApp.
                </p>
                <a
                  className="argr-contact-cta argr-contact-cta--primary"
                  href="https://wa.me/6283126043763"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Chat WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="argr-contact-location" id="temukan-lokasi">
          <div className="argr-contact-wrap">
            <div className="argr-contact-location__head">
              <span className="argr-contact-eyebrow">Kehadiran ARGR</span>
              <h2 className="argr-contact-h2">Temukan Lokasi Kami</h2>
              <p className="argr-contact-lead">
                Temui ARGR di kota terdekatmu.
              </p>
            </div>

            <div
              className="argr-contact-map"
              role="img"
              aria-label="Peta lokasi ARGR (placeholder)"
            >
              <span className="argr-contact-map__label">PETA ARGR</span>
            </div>

            <div className="argr-contact-tabs" data-argr-contact-tabs>
              <div
                className="argr-contact-tabs__list"
                role="tablist"
                aria-label="Wilayah lokasi ARGR"
              >
                <button
                  className="argr-contact-tabs__tab is-active"
                  role="tab"
                  id="argr-tab-jabodetabek"
                  aria-selected="true"
                  aria-controls="argr-panel-jabodetabek"
                  type="button"
                >
                  Jabodetabek
                </button>
                <button
                  className="argr-contact-tabs__tab"
                  role="tab"
                  id="argr-tab-jawa"
                  aria-selected="false"
                  aria-controls="argr-panel-jawa"
                  tabIndex={-1}
                  type="button"
                >
                  Jawa
                </button>
                <button
                  className="argr-contact-tabs__tab"
                  role="tab"
                  id="argr-tab-sumatra"
                  aria-selected="false"
                  aria-controls="argr-panel-sumatra"
                  tabIndex={-1}
                  type="button"
                >
                  Sumatra
                </button>
                <button
                  className="argr-contact-tabs__tab"
                  role="tab"
                  id="argr-tab-kalimantan"
                  aria-selected="false"
                  aria-controls="argr-panel-kalimantan"
                  tabIndex={-1}
                  type="button"
                >
                  Kalimantan
                </button>
                <button
                  className="argr-contact-tabs__tab"
                  role="tab"
                  id="argr-tab-sulawesi"
                  aria-selected="false"
                  aria-controls="argr-panel-sulawesi"
                  tabIndex={-1}
                  type="button"
                >
                  Sulawesi
                </button>
              </div>

              <div
                className="argr-contact-tabs__panel is-active"
                role="tabpanel"
                id="argr-panel-jabodetabek"
                aria-labelledby="argr-tab-jabodetabek"
              >
                <p className="argr-contact-citynote">
                  Contoh lokasi — struktur kota siap dikembangkan. ARGR tidak
                  memiliki kantor/cabang di kota-kota ini saat ini.
                </p>

                <div className="argr-contact-cities">
                  <article className="argr-contact-city">
                    <h3 className="argr-contact-city__name">Bekasi</h3>
                    <div className="argr-contact-city__actions">
                      <a
                        className="argr-contact-cta argr-contact-cta--ghost argr-contact-cta--sm"
                        href="https://wa.me/6283126043763"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Hubungi
                      </a>
                      <a
                        className="argr-contact-cta argr-contact-cta--primary argr-contact-cta--sm"
                        href="https://wa.me/6283126043763?text=Halo%20ARGR%2C%20saya%20ingin%20menjadwalkan%20demo%20di%20Bekasi."
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Jadwalkan Demo
                      </a>
                    </div>
                  </article>

                  <article className="argr-contact-city">
                    <h3 className="argr-contact-city__name">Bogor</h3>
                    <div className="argr-contact-city__actions">
                      <a
                        className="argr-contact-cta argr-contact-cta--ghost argr-contact-cta--sm"
                        href="https://wa.me/6283126043763"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Hubungi
                      </a>
                      <a
                        className="argr-contact-cta argr-contact-cta--primary argr-contact-cta--sm"
                        href="https://wa.me/6283126043763?text=Halo%20ARGR%2C%20saya%20ingin%20menjadwalkan%20demo%20di%20Bogor."
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Jadwalkan Demo
                      </a>
                    </div>
                  </article>

                  <article className="argr-contact-city">
                    <h3 className="argr-contact-city__name">Depok</h3>
                    <div className="argr-contact-city__actions">
                      <a
                        className="argr-contact-cta argr-contact-cta--ghost argr-contact-cta--sm"
                        href="https://wa.me/6283126043763"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Hubungi
                      </a>
                      <a
                        className="argr-contact-cta argr-contact-cta--primary argr-contact-cta--sm"
                        href="https://wa.me/6283126043763?text=Halo%20ARGR%2C%20saya%20ingin%20menjadwalkan%20demo%20di%20Depok."
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Jadwalkan Demo
                      </a>
                    </div>
                  </article>

                  <article className="argr-contact-city">
                    <h3 className="argr-contact-city__name">Jakarta</h3>
                    <div className="argr-contact-city__actions">
                      <a
                        className="argr-contact-cta argr-contact-cta--ghost argr-contact-cta--sm"
                        href="https://wa.me/6283126043763"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Hubungi
                      </a>
                      <a
                        className="argr-contact-cta argr-contact-cta--primary argr-contact-cta--sm"
                        href="https://wa.me/6283126043763?text=Halo%20ARGR%2C%20saya%20ingin%20menjadwalkan%20demo%20di%20Jakarta."
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Jadwalkan Demo
                      </a>
                    </div>
                  </article>
                </div>
              </div>

              <div
                className="argr-contact-tabs__panel"
                role="tabpanel"
                id="argr-panel-jawa"
                aria-labelledby="argr-tab-jawa"
              >
                <p className="argr-contact-tabs__empty">
                  Daftar kota Jawa akan ditambahkan.
                </p>
              </div>

              <div
                className="argr-contact-tabs__panel"
                role="tabpanel"
                id="argr-panel-sumatra"
                aria-labelledby="argr-tab-sumatra"
              >
                <p className="argr-contact-tabs__empty">
                  Daftar kota Sumatra akan ditambahkan.
                </p>
              </div>

              <div
                className="argr-contact-tabs__panel"
                role="tabpanel"
                id="argr-panel-kalimantan"
                aria-labelledby="argr-tab-kalimantan"
              >
                <p className="argr-contact-tabs__empty">
                  Daftar kota Kalimantan akan ditambahkan.
                </p>
              </div>

              <div
                className="argr-contact-tabs__panel"
                role="tabpanel"
                id="argr-panel-sulawesi"
                aria-labelledby="argr-tab-sulawesi"
              >
                <p className="argr-contact-tabs__empty">
                  Daftar kota Sulawesi akan ditambahkan.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="argr-contact-hero">
          <div className="argr-contact-wrap">
            <div className="argr-contact-hero__grid">
              <div className="argr-contact-media argr-contact-media--hero">
                <img
                  src="/assets/contact/contact-hero.png"
                  alt="Tim ARGR siap membantu"
                  loading="lazy"
                />
                <span className="argr-contact-media__label">
                  ARGR / CUSTOMER SUPPORT
                </span>
              </div>

              <div className="argr-contact-hero__copy">
                <span className="argr-contact-eyebrow">
                  Layanan Sales &amp; Support
                </span>
                <h2 className="argr-contact-h2">
                  Punya Pertanyaan? Kami Siap Membantu{" "}
                  <span className="serif-italic">24 Jam</span>
                </h2>
                <p className="argr-contact-lead">
                  Dapatkan informasi lebih lengkap tentang layanan ARGR.
                </p>

                <div className="argr-contact-hero__ctas">
                  <a
                    className="argr-contact-cta argr-contact-cta--primary"
                    href="https://wa.me/6283126043763?text=Halo%20ARGR%2C%20saya%20ingin%20menjadwalkan%20demo."
                    target="_blank"
                    rel="noopener noreferrer"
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
                  <a
                    className="argr-contact-cta argr-contact-cta--ghost"
                    href="https://wa.me/6283126043763"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Hubungi Kami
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
