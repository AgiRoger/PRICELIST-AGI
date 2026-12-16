import OnlineCalculator from "@/components/OnlineCalculator";
import CardGlow from "@/components/CardGlow";
import PricingCard from "@/components/PricingCard";
import PricingTabs, { WebsiteTab, CustomTab } from "@/components/PricingTabs";
import { PRICING, PRICING_TABS } from "@/data/pricing";

export default function PricingContent({ lang }: { lang: "id" | "en" }) {
  const p = PRICING[lang];
  const tabLabels = PRICING_TABS[lang];

  const posContent = (
    <>
      <div className="pricing-tier-head" style={{ marginTop: "3.5rem" }}>
        <span className="pricing-tier-label">{p.tierSoftwareLabel}</span>
      </div>

      <div className="pricing-pos-grid">
        <PricingCard pkg={p.offline} />
        <OnlineCalculator lang={lang} />
      </div>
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
      <PricingTabs tabs={tabs} />
    </section>
  );
}