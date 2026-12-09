import "../../../styles/routes/harga.css";
import PageLayout from "@/components/PageLayout";
import PricingContent from "@/components/PricingContent";

export const metadata = {
  title: "ARGR — Pricing & Business System Packages",
};

export default function HargaEnPage() {
  return (
    <PageLayout
      lang="en"
      idHref="/harga"
      enHref="/harga-en"
      pricingHref="#pricing"
    >
      <main>
        <PricingContent lang="en" />
      </main>
    </PageLayout>
  );
}
