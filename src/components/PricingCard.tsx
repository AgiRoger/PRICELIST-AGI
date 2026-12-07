import type { PricingCardData } from "@/data/pricing";

const CTA_CLASS =
  "w-full py-4 px-6 border border-solid border-neutral-700 hover:border-white hover:bg-white hover:text-black rounded-full text-center text-xs tracking-widest font-semibold uppercase text-white transition-all duration-300 block no-underline box-border cursor-pointer";

export default function PricingCard({ pkg }: { pkg: PricingCardData }) {
  // Paket Online punya badge cloud + blok langganan bulanan; Offline hanya harga sekali bayar
  if (pkg.setupFeeFormatted) {
    return (
      <div className="bg-[#121214] border border-solid border-neutral-800 rounded-2xl p-8 flex flex-col justify-between h-full relative overflow-hidden transition-all duration-300 hover:border-neutral-700 hover:-translate-y-1 card-spotlight">
        <div className="absolute top-6 right-6 flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 bg-[#e6c875] rounded-full animate-pulse"></span>
          <span className="text-[#e6c875] text-[9px] uppercase tracking-[0.2em] font-semibold">
            {pkg.deployment}
          </span>
        </div>
        <div>
          <div className="mb-6 mt-2">
            <h2 className="text-white text-2xl font-medium tracking-tight mb-2 m-0">
              {pkg.title}
            </h2>
            <p className="text-neutral-400 text-sm leading-relaxed m-0">
              {pkg.description}
            </p>
          </div>
          <div className="my-6">
            <span className="text-neutral-500 text-[10px] uppercase tracking-[0.2em] font-semibold mb-1 block m-0">
              {pkg.priceLabel}
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-[#e6c875] text-xl font-medium font-sans">
                Rp
              </span>
              <span className="text-[#e6c875] font-serif text-5xl font-normal leading-none">
                {pkg.setupFeeFormatted}
              </span>
            </div>
          </div>
          <div className="bg-[#1a1a1e] border border-solid border-neutral-800 rounded-xl p-4 my-6">
            <div className="flex items-baseline justify-between">
              <span className="text-[10px] uppercase tracking-wider text-neutral-400 font-bold m-0">
                {pkg.subscriptionLabel}
              </span>
              <span
                id="online-subscription-rate"
                className="text-[#e6c875] font-serif text-xl font-normal leading-none"
              >
                {pkg.subscriptionRateFormatted}
              </span>
            </div>
            <div className="text-[11px] text-[#e6c875] mt-2 font-medium italic m-0">
              {pkg.subnote}
            </div>
          </div>
          <ul className="pt-2 space-y-4 mb-8 flex-grow p-0 list-none">
            {pkg.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-3 text-neutral-400 text-sm m-0"
              >
                <span className="text-[#e6c875] font-medium select-none flex-shrink-0">
                  +
                </span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-auto pt-4">
          <a
            id="online-cta-link"
            href={pkg.ctaHref}
            className={CTA_CLASS}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>{pkg.ctaText}</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#0e0e10] border border-solid border-neutral-800/80 rounded-2xl p-8 flex flex-col justify-between h-full relative overflow-hidden transition-all duration-300 hover:border-neutral-700 hover:-translate-y-1 card-spotlight">
      <div>
        <div className="mb-6">
          <span className="text-neutral-500 text-[10px] uppercase tracking-[0.2em] font-semibold mb-2 block m-0">
            {pkg.deployment}
          </span>
          <h2 className="text-white text-2xl font-medium tracking-tight mb-2 m-0">
            {pkg.title}
          </h2>
          <p className="text-neutral-400 text-sm leading-relaxed m-0">
            {pkg.description}
          </p>
        </div>
        <div className="my-6">
          <span className="text-neutral-500 text-[10px] uppercase tracking-[0.2em] font-semibold mb-1 block m-0">
            {pkg.priceLabel}
          </span>
          <div className="flex items-baseline gap-1">
            <span className="text-[#e6c875] text-xl font-medium font-sans">
              Rp
            </span>
            <span className="text-[#e6c875] font-serif text-5xl font-normal leading-none">
              {pkg.priceFormatted}
            </span>
          </div>
          <span className="text-neutral-500 text-[11px] mt-2 block m-0">
            {pkg.subnote}
          </span>
        </div>
        <ul className="pt-6 space-y-4 mb-8 flex-grow p-0 list-none">
          {pkg.features.map((feature) => (
            <li
              key={feature}
              className="flex items-start gap-3 text-neutral-400 text-sm m-0"
            >
              <span className="text-[#e6c875] font-medium select-none flex-shrink-0">
                +
              </span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-auto pt-4">
        <a
          href={pkg.ctaHref}
          className={CTA_CLASS}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>{pkg.ctaText}</span>
        </a>
      </div>
    </div>
  );
}
