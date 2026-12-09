export const CONTACT_INFO = {
  whatsappNumber: "6283126043763",
  whatsappDisplay: "+62 831-2604-3763",
  whatsappDisplayFormatted: "+62 831 2604 3763",
  email: "argr1821@gmail.com",
  instagramUrl:
    "https://www.instagram.com/argr_digital?stkn=MTFvbXZ2dG85NHJ2Yw==",
};

export type PricingCardData = {
  title: string;
  deployment: string;
  description: string;
  priceLabel?: string;
  priceFormatted?: string;
  subnote?: string;
  setupFeeFormatted?: string;
  subscriptionLabel?: string;
  subscriptionRateFormatted?: string;
  features: string[];
  ctaText: string;
  ctaHref: string;
};

export type ReadyPackageData = {
  introLabel: string;
  introText: string;
  badge: string;
  title: string;
  description: string;
  features: string[];
  priceLabel: string;
  priceFormatted: string;
  ctaText: string;
  ctaHref: string;
};

export const PRICING_TABS = {
  id: {
    pos: "POS",
    website: "Website",
    custom: "Custom",
    comingSoon: "Segera hadir",
  },
  en: {
    pos: "POS",
    website: "Website",
    custom: "Custom",
    comingSoon: "Coming soon",
  },
};

// Website tab data (from reference)
export const WEBSITE_TAB_DATA: Record<"id" | "en", WebsiteTabData> = {
  id: {
    foot: "*Alamat website (contoh: namausaha.com) dan biaya perpanjangannya dibayar terpisah.",
    plans: [
      {
        title: "Website Profil",
        type: "Sekali bayar",
        price: "1.500.000",
        note: "Cocok untuk portofolio, freelancer, fotografer, kontraktor, dan jasa lainnya.",
        features: [
          "Sampai 5 halaman (Beranda, Tentang, Karya, Kontak)",
          "Tampil rapi di HP dan komputer",
          "Tombol chat WhatsApp langsung",
          "Revisi 2 kali jika ada yang kurang pas",
          "Selesai dalam 5-7 hari kerja",
        ],
        cta: "Tanya paket",
      },
      {
        title: "Website Bisnis",
        type: "Sekali bayar",
        price: "2.500.000",
        note: "Cocok untuk homestay, kafe, salon, barbershop, laundry, bengkel, dan usaha sejenis.",
        features: [
          "Sampai 10 halaman dengan foto-foto usaha Anda",
          "Daftar menu, layanan, atau kamar lengkap dengan harga",
          "Pelanggan bisa pesan lewat WhatsApp dan lihat lokasi di peta",
          "Mudah ditemukan saat dicari di Google",
          "Revisi 3 kali, selesai dalam 7-10 hari kerja",
        ],
        cta: "Tanya paket",
      },
    ],
  },
  en: {
    foot: "*The website address (for example: namausaha.com) and its renewal fee are paid separately.",
    plans: [
      {
        title: "Profile Website",
        type: "One-time payment",
        price: "1.500.000",
        note: "Great for portfolios, freelancers, photographers, contractors, and other services.",
        features: [
          "Up to 5 pages (Home, About, Work, Contact)",
          "Looks neat on phones and computers",
          "Direct WhatsApp chat button",
          "2 revisions if something is not quite right",
          "Done in 5-7 working days",
        ],
        cta: "Ask about this plan",
      },
      {
        title: "Business Website",
        type: "One-time payment",
        price: "2.500.000",
        note: "Great for homestays, cafes, salons, barbershops, laundries, auto repair shops, and similar businesses.",
        features: [
          "Up to 10 pages with photos of your business",
          "A complete menu, service, or room list with prices",
          "Customers can order via WhatsApp and see your location on a map",
          "Easy to find when people search on Google",
          "3 revisions, done in 7-10 working days",
        ],
        cta: "Ask about this plan",
      },
    ],
  },
};

// Custom tab data (from reference)
export const CUSTOM_TAB_DATA: Record<"id" | "en", CustomTabData> = {
  id: {
    foot: "Biaya disesuaikan dengan cakupan pengerjaan, tingkat integrasi data, dan kompleksitas sistem.",
    plans: [
      {
        title: "Sistem Kustom",
        type: "Per proyek",
        price: "Harga kustom",
        note: "Dibangun sesuai cara kerja perusahaan Anda.",
        features: [
          "Alur kerja dirancang untuk bisnis Anda",
          "Integrasi data dengan alat yang sudah ada",
          "Pendampingan implementasi khusus",
        ],
        cta: "Konsultasikan kebutuhan",
      },
    ],
  },
  en: {
    foot: "Cost is adjusted to project scope, data integration level, and system complexity.",
    plans: [
      {
        title: "Custom System",
        type: "Per project",
        price: "Custom quote",
        note: "Built around how your company actually works.",
        features: [
          "Workflow designed for your business",
          "Data integration with your existing tools",
          "Dedicated implementation support",
        ],
        cta: "Discuss your needs",
      },
    ],
  },
};

export type WebsiteTabData = {
  foot: string;
  plans: WebsitePlan[];
};

export type WebsitePlan = {
  title: string;
  type: string;
  price: string;
  note: string;
  features: string[];
  cta: string;
};

export type CustomTabData = {
  foot: string;
  plans: CustomPlan[];
};

export type CustomPlan = {
  title: string;
  type: string;
  price: string;
  note: string;
  features: string[];
  cta: string;
};

export const PRICING: Record<
  "id" | "en",
  {
    tierSoftwareLabel: string;
    offline: PricingCardData;
    online: PricingCardData;
    ready: ReadyPackageData;
  }
> = {
  id: {
    tierSoftwareLabel: "Paket Perangkat Lunak",
    offline: {
      title: "Offline",
      deployment: "Deployment Lokal",
      description:
        "Sistem operasional berkinerja tinggi yang terpasang dan dikonfigurasi langsung di perangkat lokal Anda.",
      priceLabel: "Sekali Implementasi",
      priceFormatted: "2.000.000",
      subnote: "Untuk bisnis dengan komputer/laptop sendiri.",
      features: [
        "Sistem ARGR Standar Enterprise (Lokal)",
        "Instalasi On-Site / Remote Komplet",
        "Setup Awal & Kalibrasi Basis Data",
      ],
      ctaText: "TANYA PAKET",
      ctaHref:
        "https://wa.me/6283126043763?text=Halo%20ARGR%2C%20saya%20tertarik%20dengan%20Paket%20Offline%20dan%20ingin%20mengetahui%20detailnya.",
    },
    online: {
      title: "Online",
      deployment: "CLOUD CONNECTED",
      description:
        "Kelengkapan fungsionalitas yang sama dengan sistem offline, berjalan sepenuhnya di jaringan cloud global.",
      setupFeeFormatted: "3.000.000",
      priceLabel: "Setup Awal",
      subscriptionLabel: "Langganan Bulanan",
      subscriptionRateFormatted: "Rp 500.000 / bln",
      subnote: "*Bulan pertama gratis",
      features: [
        "Akses Multi-Device (PC, Tablet, Smartphone)",
        "Hosting Premium & Domain Kustom",
        "Sistem Online Backup & Enkripsi Data",
      ],
      ctaText: "TANYA PAKET",
      ctaHref:
        "https://wa.me/6283126043763?text=Halo%20ARGR%2C%20saya%20tertarik%20dengan%20Paket%20Online%20dan%20ingin%20mengetahui%20detailnya.",
    },
    ready: {
      introLabel: "Setup Komplet",
      introText:
        "Butuh infrastruktur komplet siap jalan? Kami sediakan paket lengkap.",
      badge: "CLOUD CONNECTED",
      title: "Siap Pakai",
      description:
        "Mulai dari nol tanpa hambatan. Seluruh infrastruktur digital, data operasional, dan perangkat siap digunakan hari ini.",
      features: [
        "Lisensi Penuh Sistem Operasional ARGR",
        "Bundling Perangkat Keras Standar Bisnis",
        "Setup Fisik, Kalibrasi & Konfigurasi On-site",
        "Migrasi Data Massal & Impor Dokumen Excel",
      ],
      priceLabel: "INFRASTRUKTUR KOMPLET",
      priceFormatted: "15.000.000",
      ctaText: "TANYA PAKET",
      ctaHref:
        "https://wa.me/6283126043763?text=Halo%20ARGR%2C%20saya%20tertarik%20dengan%20Paket%20Siap%20Pakai%20Rp15.000.000%20dan%20ingin%20mengetahui%20detailnya.",
    },
  },
  en: {
    tierSoftwareLabel: "Software Packages",
    offline: {
      title: "Offline",
      deployment: "Local Deployment",
      description:
        "A high-performance operational system installed and configured directly on your local devices.",
      priceLabel: "One-Time Implementation",
      priceFormatted: "2.000.000",
      subnote: "For businesses with their own computer/laptop.",
      features: [
        "ARGR Standard Enterprise System (Local)",
        "Complete On-Site / Remote Installation",
        "Initial Setup & Database Calibration",
      ],
      ctaText: "ASK PACKAGE",
      ctaHref:
        "https://wa.me/6283126043763?text=Hello%20ARGR%2C%20I%20am%20interested%20in%20the%20Offline%20Package%20and%20would%20like%20to%20know%20the%20details.",
    },
    online: {
      title: "Online",
      deployment: "CLOUD CONNECTED",
      description:
        "The same full functionality as the offline system, running entirely on the global cloud network.",
      setupFeeFormatted: "3.000.000",
      priceLabel: "Initial Setup",
      subscriptionLabel: "Monthly Subscription",
      subscriptionRateFormatted: "Rp 500.000 / mo",
      subnote: "*First month free",
      features: [
        "Multi-Device Access (PC, Tablet, Smartphone)",
        "Premium Hosting & Custom Domain",
        "Online Backup & Data Encryption System",
      ],
      ctaText: "ASK PACKAGE",
      ctaHref:
        "https://wa.me/6283126043763?text=Hello%20ARGR%2C%20I%20am%20interested%20in%20the%20Online%20Package%20and%20would%20like%20to%20know%20the%20details.",
    },
    ready: {
      introLabel: "Complete Setup",
      introText:
        "Need a complete infrastructure ready to run? We provide the full package.",
      badge: "CLOUD CONNECTED",
      title: "Ready to Use",
      description:
        "Start from zero without obstacles. Your entire digital infrastructure, operational data, and devices are ready to be used today.",
      features: [
        "Full License for the ARGR Operational System",
        "Standard Business Hardware Bundling",
        "On-site Physical Setup, Calibration & Configuration",
        "Bulk Data Migration & Excel Document Import",
      ],
      priceLabel: "COMPLETE INFRASTRUCTURE",
      priceFormatted: "15.000.000",
      ctaText: "ASK PACKAGE",
      ctaHref:
        "https://wa.me/6283126043763?text=Hello%20ARGR%2C%20I%20am%20interested%20in%20the%20Ready-to-Use%20Package%20%28Rp15%2C000%2C000%29%20and%20would%20like%20to%20know%20the%20details.",
    },
  },
};

export const CALCULATOR_CONFIG = {
  basePrice: 500000,
  setupFee: 3000000,
  minUsers: 1,
  maxUsers: 100000,
  getMultiplier: (users: number) => {
    if (users <= 1) return 1.0;
    if (users <= 5) return 0.85;
    if (users <= 10) return 0.8;
    return 0.75;
  },
};

export const CALCULATOR_COPY: Record<
  "id" | "en",
  {
    eyebrow: string;
    titleBefore: string;
    titleEmphasis: string;
    titleAfter: string;
    subhead: string;
    usersLabel: string;
    minusLabel: string;
    plusLabel: string;
    hint: string;
    note: string;
    resultLabel: string;
    normalLabel: string;
    yourLabel: string;
    suffix: string;
    saved: string;
    setupNote: string;
    ctaText: string;
    waIntro: string;
    waOutro: string;
    waMonth: string;
  }
> = {
  id: {
    eyebrow: "PAKET ONLINE",
    titleBefore: "Hitung Biaya Online",
    titleEmphasis: "Sesuai",
    titleAfter: "Jumlah User",
    subhead:
      "Mulai Rp500.000 per user per bulan. Untuk kebutuhan lebih besar, total langganan Anda menjadi lebih hemat.",
    usersLabel: "Jumlah User",
    minusLabel: "Kurangi user",
    plusLabel: "Tambah user",
    hint: "Masukkan jumlah user untuk melihat estimasi langganan Anda per bulan.",
    note: "User adalah akun untuk pihak yang membutuhkan akses mengelola atau memantau bisnis, seperti Owner, Manager, Supervisor, atau pihak manajemen lainnya.",
    resultLabel: "User",
    normalLabel: "Harga normal",
    yourLabel: "Harga Anda",
    suffix: "/ bulan",
    saved: "Lebih Hemat!",
    setupNote:
      "Paket Online: setup awal Rp3.000.000 (sekali bayar), lalu subscription bulanan di atas.",
    ctaText: "Tanya Paket Online",
    waIntro: "Halo ARGR, saya tertarik dengan paket Online untuk ",
    waOutro: " user. Estimasi langganannya ",
    waMonth: "/bulan.",
  },
  en: {
    eyebrow: "ONLINE PACKAGE",
    titleBefore: "Calculate Your Online Cost",
    titleEmphasis: "With",
    titleAfter: "Your Number of Users",
    subhead:
      "Starting at Rp500.000 per user per month. For larger needs, your total subscription becomes more affordable.",
    usersLabel: "Number of Users",
    minusLabel: "Decrease users",
    plusLabel: "Add users",
    hint: "Enter the number of users to see your estimated monthly subscription.",
    note: "A user is an account for anyone who needs access to manage or monitor the business, such as Owner, Manager, Supervisor, or other management personnel.",
    resultLabel: "Users",
    normalLabel: "Normal Price",
    yourLabel: "Your Price",
    suffix: "/ month",
    saved: "More Savings!",
    setupNote:
      "Online Package: initial setup Rp3.000.000 (one-time), then the monthly subscription above.",
    ctaText: "Ask About Online Package",
    waIntro: "Hello ARGR, I am interested in the Online Package for ",
    waOutro: " user(s). Estimated subscription is ",
    waMonth: "/month.",
  },
};
