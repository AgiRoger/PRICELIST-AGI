export type Locale = "id" | "en";

export const locales: Locale[] = ["id", "en"];

export function isLocale(value: string): value is Locale {
  return value === "id" || value === "en";
}

/**
 * Central copy for both languages. Keys must stay identical between id and en;
 * the Translations type enforces that. Accents are marked with *word* and
 * rendered by renderAccent() so no HTML lives inside these strings.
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
  },
};
