import OnlineCalculator from "@/components/OnlineCalculator";
import CardGlow from "@/components/CardGlow";
import PricingCard from "@/components/PricingCard";
import PricingTabs, { WebsiteTab, CustomTab } from "@/components/PricingTabs";
import { PRICING, PRICING_TABS } from "@/data/pricing";

export default function PricingContent({ lang }: { lang: "id" | "en" }) {
  const p = PRICING[lang];
  const ready = p.ready;
  const tabLabels = PRICING_TABS[lang];

  const posContent = (
    <>
      <div className="pricing-tier-head" style={{ marginTop: "3.5rem" }}>
        <span className="pricing-tier-label">{p.tierSoftwareLabel}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
        <PricingCard pkg={p.offline} />
        <PricingCard pkg={p.online} />
      </div>

      <div className="supreme-intro">
        <span className="pricing-tier-label">{ready.introLabel}</span>
        <p className="supreme-intro__text">{ready.introText}</p>
      </div>

      <div className="supreme-banner glow-card">
        <div className="supreme-banner__inner">
          <div className="supreme-banner__copy">
            <span className="supreme-banner__badge">
              <span className="w-1.5 h-1.5 bg-[#e6c875] rounded-full animate-pulse"></span>
              <span className="text-[#e6c875] text-[9px] uppercase tracking-[0.2em] font-semibold">
                {ready.badge}
              </span>
            </span>
            <h2 className="supreme-banner__title">{ready.title}</h2>
            <p className="supreme-banner__desc">{ready.description}</p>
            <ul className="supreme-banner__features">
              {ready.features.map((feature) => (
                <li key={feature} className="supreme-banner__feature">
                  <span className="supreme-banner__check">+</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="supreme-banner__buy">
            <span className="supreme-banner__price-label">
              {ready.priceLabel}
            </span>
            <span className="supreme-banner__price">
              <span className="text-[#e6c875] text-xl font-medium font-sans">
                Rp
              </span>
              <span className="text-[#e6c875] font-serif text-5xl font-normal leading-none">
                {ready.priceFormatted}
              </span>
            </span>
            <a
              id="supreme-cta-link"
              href={ready.ctaHref}
              className="py-4 px-10 border border-solid border-neutral-700 hover:border-white hover:bg-white hover:text-black rounded-full text-center text-xs tracking-widest font-semibold uppercase text-white transition-all duration-300 block no-underline box-border cursor-pointer"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>{ready.ctaText}</span>
            </a>
          </div>
        </div>
      </div>

      <OnlineCalculator lang={lang} />
    </>
  );

  const tabs = [
    { key: "pos" as const, label: tabLabels.pos, content: posContent },
    { key: "website" as const, label: tabLabels.website, content: <WebsiteTab lang={lang} /> },
    { key: "custom" as const, label: tabLabels.custom, content: <CustomTab lang={lang} /> },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 md:px-8 py-12" id="pricing">
      <CardGlow />
      <PricingTabs lang={lang} tabs={tabs} />
    </section>
  );
}