export type Locale = "id" | "en";

export const locales: Locale[] = ["id", "en"];

export function isLocale(value: string): value is Locale {
  return value === "id" || value === "en";
}

type FaqItem = { q: string; a: string };

/**
 * Central copy for both languages. Keys must stay identical between id and en;
 * the Translations type enforces that. Accents are marked with *word* and
 * rendered by renderAccent() so no HTML lives inside these strings. Inline
 * links are marked with [label](href) and rendered by the page that owns them.
 */
export type Translations = {
  meta: {
    homeTitle: string;
  };
  nav: {
    homeAria: string;
    mainNavAria: string;
    pricing: string;
    support: string;
    care: string;
    faq: string;
    contact: string;
    langGroupAria: string;
    openMenu: string;
    themeToggle: string;
  };
  footer: {
    brandDesc: string;
    contactTitle: string;
    socialTitle: string;
    copyright: string;
    crafted: string;
  };
  home: {
    badge: string;
    titleLine1: string;
    titleLine2: string;
    description: string;
    customTitle: string;
    customParagraph: string;
    customNote: string;
    customCta: string;
    customWaHref: string;
  };
  faq: {
    metaTitle: string;
    metaDescription: string;
    srTitle: string;
    eyebrow: string;
    heading: string;
    lead: string;
    items: FaqItem[];
    support: {
      eyebrow: string;
      title: string;
      lead: string;
      whatsapp: string;
      contact: string;
    };
  };
  contact: {
    metaTitle: string;
    metaDescription: string;
    srTitle: string;
    tag: string;
    heading: string;
    lead: string;
    phoneKicker: string;
    emailKicker: string;
    socialAria: string;
    instagramAria: string;
    whatsappAria: string;
    emailAria: string;
  };
  care: {
    metaTitle: string;
    metaDescription: string;
    heroEyebrow: string;
    heroTitle: string;
    heroCta: string;
    support: {
      eyebrow: string;
      title: string;
      lead: string;
      cards: { title: string; desc: string; items: string[] }[];
    };
    addons: {
      eyebrow: string;
      title: string;
      lead: string;
      items: { title: string; desc: string; price?: string; cta: string }[];
    };
    faq: {
      title: string;
      lead: string;
      items: FaqItem[];
    };
    final: {
      eyebrow: string;
      title: string;
      lead: string;
      cta: string;
      contact: string;
    };
  };
};

export const translations: Record<Locale, Translations> = {
  id: {
    meta: {
      homeTitle: "ARGR — Solusi Bisnis & Sistem Operasional Premium",
    },
    nav: {
      homeAria: "ARGR Beranda",
      mainNavAria: "Navigasi utama",
      pricing: "Harga",
      support: "Support",
      care: "ARGR Care",
      faq: "FAQ",
      contact: "Hubungi Kami",
      langGroupAria: "Pilih bahasa website / Choose website language",
      openMenu: "Buka menu navigasi",
      themeToggle: "Toggle Theme",
    },
    footer: {
      brandDesc:
        "ARGR menyediakan sistem kasir, ERP, dan integrasi bisnis untuk perusahaan yang membutuhkan sistem operasional berskala besar.",
      contactTitle: "Hubungi Kami",
      socialTitle: "Sosial Media",
      copyright: "© 2026 ARGR Digital Agency. All rights reserved.",
      crafted: "Crafted for high-performance operations.",
    },
    home: {
      badge: "ARGR Implementation Framework",
      titleLine1: "Sistem Bisnis Premium yang",
      titleLine2: "*Tumbuh* Bersama Anda.",
      description:
        "ARGR menyediakan sistem kasir, solusi digital, dan integrasi yang disesuaikan dengan kebutuhan bisnis Anda, supaya operasional toko berjalan lebih rapi dan teratur.",
      customTitle: "Bisnis Anda Membutuhkan Lebih dari Kasir?",
      customParagraph:
        "ARGR membangun sistem kustom yang terintegrasi dengan seluruh proses bisnis Anda, disesuaikan langsung dengan cara kerja perusahaan Anda sendiri, bukan sistem generik yang dipaksakan begitu saja.",
      customNote:
        "*Biaya untuk sistem kustom disesuaikan dengan cakupan pengerjaan, tingkat integrasi data, dan kompleksitas sistem.",
      customCta: "Konsultasikan Kebutuhan",
      customWaHref:
        "https://wa.me/6283126043763?text=Halo%20ARGR%2C%20saya%20ingin%20berkonsultasi%20mengenai%20kebutuhan%20sistem%20bisnis.",
    },
    faq: {
      metaTitle: "FAQ ARGR — Pertanyaan yang Sering Diajukan",
      metaDescription:
        "Pertanyaan yang sering diajukan tentang layanan ARGR — sistem POS, ERP, dan solusi digital bisnis, beserta cara pemesanan, demo, dan dukungan.",
      srTitle: "FAQ ARGR — Pertanyaan yang Sering Diajukan",
      eyebrow: "Argr Support",
      heading: "Pertanyaan yang Sering *Diajukan*",
      lead: "Temukan jawaban seputar layanan, paket, dan cara bekerja sama dengan ARGR di bawah ini.",
      items: [
        {
          q: "Apa itu ARGR Digital?",
          a: "ARGR Digital adalah penyedia sistem POS (kasir), ERP, dan solusi digital bisnis untuk toko ritel, F&B, dan perusahaan yang membutuhkan sistem operasional berskala besar. Semua layanan didukung tim yang siap membantu 24 jam.",
        },
        {
          q: "Sistem apa saja yang disediakan ARGR?",
          a: "ARGR menyediakan kasir (POS), ERP, website dan e-commerce, serta integrasi antar sistem. Setiap solusi bisa disesuaikan dengan kebutuhan operasional bisnis kamu.",
        },
        {
          q: "Paket apa saja yang tersedia?",
          a: "Tersedia paket Offline, Online, dan Siap Pakai untuk kebutuhan standar, serta Custom System untuk kebutuhan khusus. Detail dan perbandingannya bisa kamu lihat di halaman [Harga](/harga).",
        },
        {
          q: "Apakah ada biaya langganan bulanan?",
          a: "Sebagian paket dikenakan biaya langganan bulanan untuk layanan dan pembaruan. Rincian lengkap untuk tiap paket tersedia di halaman [Harga](/harga).",
        },
        {
          q: "Bagaimana cara memesan atau menanyakan paket?",
          a: "Kamu bisa menghubungi kami langsung melalui WhatsApp di [+62 831-2604-3763](https://wa.me/6283126043763) atau email ke [argr1821@gmail.com](mailto:argr1821@gmail.com).",
        },
        {
          q: "Bisakah ARGR membuat sistem khusus untuk usaha saya?",
          a: "Bisa. Layanan Custom System dirancang untuk kebutuhan yang tidak tercakup paket standar. Konsultasikan kebutuhanmu dan tim kami akan menyusun solusinya.",
        },
        {
          q: "Apakah bisa menjadwalkan demo sistem?",
          a: "Tentu. Kamu bisa menjadwalkan demo melalui halaman [Hubungi Kami](/contact) atau langsung chat WhatsApp kami.",
        },
        {
          q: "Bagaimana jika saya butuh bantuan setelah berlangganan?",
          a: "Tim dukungan ARGR siap membantu melalui WhatsApp, email, maupun halaman [Hubungi Kami](/contact). Kami usahakan setiap pertanyaan dijawab dengan cepat, termasuk layanan bantuan 24 jam.",
        },
      ],
      support: {
        eyebrow: "Masih Butuh Bantuan?",
        title: "Pertanyaanmu Belum Terjawab?",
        lead: "Tim kami siap membantu 24 jam. Hubungi kami langsung untuk konsultasi gratis.",
        whatsapp: "Chat WhatsApp",
        contact: "Hubungi Kami",
      },
    },
    contact: {
      metaTitle: "Hubungi ARGR — Konsultasi & Informasi Layanan",
      metaDescription:
        "Hubungi ARGR untuk konsultasi sistem POS, ERP, dan solusi digital bisnis. Jadwalkan demo, tanya paket, atau kirim pesan — tim kami siap membantu 24 jam.",
      srTitle: "Hubungi ARGR — Konsultasi & Informasi Layanan",
      tag: "Sales · Support · Konsultasi",
      heading: "Hubungi Kami",
      lead: "Dapatkan jawaban dari setiap pertanyaanmu terkait layanan ARGR.",
      phoneKicker: "WhatsApp / Telepon",
      emailKicker: "Email",
      socialAria: "Sosial media ARGR",
      instagramAria: "Instagram ARGR",
      whatsappAria: "WhatsApp ARGR",
      emailAria: "Email ARGR",
    },
    care: {
      metaTitle: "ARGR Care — Layanan Pelanggan Responsif 24 Jam",
      metaDescription:
        "ARGR Care — layanan support dan bantuan teknis untuk operasional bisnis Anda. Hotline 24 jam, teknisi lapangan, dan layanan enterprise.",
      heroEyebrow: "Customer Support",
      heroTitle: "Layanan Pelanggan Responsif *24 Jam*",
      heroCta: "Hubungi Kami",
      support: {
        eyebrow: "ARGR Care",
        title: "Layanan Support Kami",
        lead: "Dukungan yang dirancang untuk menjaga operasional bisnis Anda tetap optimal.",
        cards: [
          {
            title: "Support Hotline 24/7",
            desc: "Tim kami selalu siap membantu Anda kapan saja.",
            items: [
              "Konsultasi masalah teknis",
              "Bantuan pengaturan sistem",
              "Pelatihan penggunaan fitur",
            ],
          },
          {
            title: "Support Teknis Lapangan",
            desc: "Teknisi ahli siap datang ke lokasi Anda.",
            items: [
              "Instalasi perangkat keras",
              "Perbaikan dan pemeliharaan",
              "Optimasi jaringan lokal",
            ],
          },
          {
            title: "Support Enterprise",
            desc: "Dukungan khusus untuk bisnis berskala besar.",
            items: [
              "Tim support dedicated",
              "Channel komunikasi eksklusif",
              "SLA prioritas tinggi",
            ],
          },
        ],
      },
      addons: {
        eyebrow: "Layanan Tambahan",
        title: "Operasional Lebih Efisien dengan *Paket Tambahan*",
        lead: "Dukungan ekstra untuk menjaga performa bisnis Anda tetap optimal.",
        items: [
          {
            title: "Training Tambahan",
            desc: "Pelatihan ekstra penggunaan sistem.",
            price: "Rp 250.000",
            cta: "Beli Sekarang",
          },
          {
            title: "ARGR Pay",
            desc: "Pembayaran digital QRIS & EDC terintegrasi.",
            cta: "Daftar Sekarang",
          },
          {
            title: "Upgrade Paket",
            desc: "Tingkatkan efisiensi dengan fitur automasi lengkap.",
            cta: "Konsultasi Sekarang",
          },
        ],
      },
      faq: {
        title: "Pertanyaan yang Sering *Diajukan*",
        lead: "Pelajari lebih jauh tentang ARGR Care.",
        items: [
          {
            q: "Apa itu ARGR Care?",
            a: "ARGR Care adalah layanan support dan bantuan teknis yang dirancang untuk memastikan sistem operasional bisnis Anda berjalan optimal. Layanan ini mencakup bantuan daring, teknisi lapangan, serta penanganan khusus untuk bisnis berskala besar.",
          },
          {
            q: "Bagaimana ARGR Care membantu mengatur sistem operasional?",
            a: "ARGR Care membantu melalui pendampingan pengaturan sistem, pelatihan penggunaan fitur, serta pemeliharaan berkala agar operasional bisnis tetap berjalan efisien dan tanpa hambatan teknis yang mengganggu.",
          },
          {
            q: "Apakah ARGR Care mencakup bisnis di luar kota besar?",
            a: "Ya. ARGR Care melayani bisnis di berbagai kota di Indonesia, termasuk kota-kota di luar Jabodetabek. Tim teknisi kami tersebar untuk menjangkau kebutuhan support di lokasi Anda.",
          },
          {
            q: "Siapa saja yang bisa menggunakan layanan khusus Enterprise?",
            a: "Layanan Enterprise ditujukan untuk bisnis yang memiliki 5 outlet atau lebih. Layanan ini memberikan akses ke tim khusus, channel komunikasi eksklusif, serta penanganan prioritas yang disesuaikan dengan skala operasional.",
          },
        ],
      },
      final: {
        eyebrow: "Siap Membantu",
        title: "Punya Pertanyaan? Kami Siap Membantu *24 Jam*",
        lead: "Tim kami selalu siap menjawab pertanyaan Anda.",
        cta: "Jadwalkan Demo",
        contact: "Hubungi Kami",
      },
    },
  },
  en: {
    meta: {
      homeTitle: "ARGR — Premium Business Systems & Operational Solutions",
    },
    nav: {
      homeAria: "ARGR Home",
      mainNavAria: "Main navigation",
      pricing: "Pricing",
      support: "Support",
      care: "ARGR Care",
      faq: "FAQ",
      contact: "Contact Us",
      langGroupAria: "Pilih bahasa website / Choose website language",
      openMenu: "Open navigation menu",
      themeToggle: "Toggle Theme",
    },
    footer: {
      brandDesc:
        "ARGR provides POS systems, ERP, and business integrations for companies that need large-scale operational systems.",
      contactTitle: "Contact Us",
      socialTitle: "Social Media",
      copyright: "© 2026 ARGR Digital Agency. All rights reserved.",
      crafted: "Crafted for high-performance operations.",
    },
    home: {
      badge: "ARGR Implementation Framework",
      titleLine1: "Premium Business Systems that",
      titleLine2: "*Grow* With You.",
      description:
        "ARGR provides POS systems, digital solutions, and integrations tailored to your business needs, so your store operations run more neatly and orderly.",
      customTitle: "Does Your Business Need More Than a POS?",
      customParagraph:
        "ARGR builds custom, fully integrated systems around your entire business process, tailored directly to how your own company operates — not a generic system forced to fit.",
      customNote:
        "*Costs for a custom system are based on the scope of work, data integration level, and system complexity.",
      customCta: "Consult Your Needs",
      customWaHref:
        "https://wa.me/6283126043763?text=Hello%20ARGR%2C%20I%20would%20like%20to%20consult%20about%20my%20business%20system%20needs.",
    },
    faq: {
      metaTitle: "ARGR FAQ — Frequently Asked Questions",
      metaDescription:
        "Frequently asked questions about ARGR services — POS systems, ERP, and digital business solutions, including ordering, demos, and support.",
      srTitle: "ARGR FAQ — Frequently Asked Questions",
      eyebrow: "Argr Support",
      heading: "Frequently Asked *Questions*",
      lead: "Find answers about services, packages, and how to work with ARGR below.",
      items: [
        {
          q: "What is ARGR Digital?",
          a: "ARGR Digital is a provider of POS (cashier) systems, ERP, and digital business solutions for retail stores, F&B, and companies that need large-scale operational systems. All services are backed by a team ready to help 24/7.",
        },
        {
          q: "What systems does ARGR provide?",
          a: "ARGR provides POS (cashier), ERP, website and e-commerce, as well as system integrations. Each solution can be customized to your business operational needs.",
        },
        {
          q: "What packages are available?",
          a: "Available packages include Offline, Online, and Ready-to-Use for standard needs, plus Custom System for special requirements. Details and comparisons are on the [Pricing](/harga) page.",
        },
        {
          q: "Are there monthly subscription fees?",
          a: "Some packages have monthly subscription fees for services and updates. Full details for each package are available on the [Pricing](/harga) page.",
        },
        {
          q: "How do I order or ask about a package?",
          a: "You can contact us directly via WhatsApp at [+62 831-2604-3763](https://wa.me/6283126043763) or email [argr1821@gmail.com](mailto:argr1821@gmail.com).",
        },
        {
          q: "Can ARGR build a custom system for my business?",
          a: "Yes. The Custom System service is designed for needs not covered by standard packages. Discuss your requirements and our team will design the solution.",
        },
        {
          q: "Can I schedule a system demo?",
          a: "Absolutely. You can schedule a demo through the [Contact Us](/contact) page or directly chat with us on WhatsApp.",
        },
        {
          q: "What if I need help after subscribing?",
          a: "ARGR support team is ready to help via WhatsApp, email, or the [Contact Us](/contact) page. We aim to answer every question quickly, including 24-hour support.",
        },
      ],
      support: {
        eyebrow: "Still Need Help?",
        title: "Question Not Answered?",
        lead: "Our team is ready to help 24/7. Contact us directly for a free consultation.",
        whatsapp: "Chat WhatsApp",
        contact: "Contact Us",
      },
    },
    contact: {
      metaTitle: "Contact ARGR — Consultation & Service Information",
      metaDescription:
        "Contact ARGR for consultation on POS systems, ERP, and digital business solutions. Schedule a demo, ask about packages, or send a message — our team is ready to help 24/7.",
      srTitle: "Contact ARGR — Consultation & Service Information",
      tag: "Sales · Support · Consultation",
      heading: "Contact Us",
      lead: "Get answers to every question about ARGR services.",
      phoneKicker: "WhatsApp / Phone",
      emailKicker: "Email",
      socialAria: "ARGR social media",
      instagramAria: "ARGR Instagram",
      whatsappAria: "ARGR WhatsApp",
      emailAria: "ARGR Email",
    },
    care: {
      metaTitle: "ARGR Care — Responsive 24-Hour Customer Service",
      metaDescription:
        "ARGR Care — support and technical assistance services for your business operations. 24-hour hotline, on-site technicians, and enterprise services.",
      heroEyebrow: "Customer Support",
      heroTitle: "Responsive *24-Hour* Customer Service",
      heroCta: "Contact Us",
      support: {
        eyebrow: "ARGR Care",
        title: "Our Support Services",
        lead: "Support designed to keep your business operations running optimally.",
        cards: [
          {
            title: "24/7 Support Hotline",
            desc: "Our team is always ready to help you anytime.",
            items: [
              "Technical issue consultation",
              "System setup assistance",
              "Feature usage training",
            ],
          },
          {
            title: "On-Site Technical Support",
            desc: "Expert technicians ready to come to your location.",
            items: [
              "Hardware installation",
              "Repair and maintenance",
              "Local network optimization",
            ],
          },
          {
            title: "Enterprise Support",
            desc: "Dedicated support for large-scale businesses.",
            items: [
              "Dedicated support team",
              "Exclusive communication channel",
              "High-priority SLA",
            ],
          },
        ],
      },
      addons: {
        eyebrow: "Add-On Services",
        title: "More Efficient Operations with *Add-On Packages*",
        lead: "Extra support to keep your business performance optimal.",
        items: [
          {
            title: "Additional Training",
            desc: "Extra training on system usage.",
            price: "Rp 250.000",
            cta: "Buy Now",
          },
          {
            title: "ARGR Pay",
            desc: "Integrated QRIS & EDC digital payments.",
            cta: "Register Now",
          },
          {
            title: "Package Upgrade",
            desc: "Boost efficiency with complete automation features.",
            cta: "Consult Now",
          },
        ],
      },
      faq: {
        title: "Frequently Asked *Questions*",
        lead: "Learn more about ARGR Care.",
        items: [
          {
            q: "What is ARGR Care?",
            a: "ARGR Care is a support and technical assistance service designed to ensure your business operational system runs optimally. This service includes online assistance, on-site technicians, and special handling for large-scale businesses.",
          },
          {
            q: "How does ARGR Care help manage operational systems?",
            a: "ARGR Care helps through system setup assistance, feature usage training, and regular maintenance so business operations keep running efficiently without disruptive technical issues.",
          },
          {
            q: "Does ARGR Care cover businesses outside major cities?",
            a: "Yes. ARGR Care serves businesses in various cities in Indonesia, including cities outside Jabodetabek. Our technicians are distributed to reach support needs at your location.",
          },
          {
            q: "Who can use the special Enterprise service?",
            a: "The Enterprise service is intended for businesses with 5 outlets or more. This service provides access to a dedicated team, exclusive communication channels, and priority handling tailored to your operational scale.",
          },
        ],
      },
      final: {
        eyebrow: "Ready to Help",
        title: "Have Questions? We're Ready to Help *24 Hours*",
        lead: "Our team is always ready to answer your questions.",
        cta: "Schedule a Demo",
        contact: "Contact Us",
      },
    },
  },
};
