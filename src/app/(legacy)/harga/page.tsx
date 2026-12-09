import "../../../styles/routes/harga.css";
import PageLayout from "@/components/PageLayout";
import PricingContent from "@/components/PricingContent";

export const metadata = {
  title: "ARGR — Harga & Paket Sistem Bisnis",
};

export default function HargaPage() {
  return (
    <PageLayout
      lang="id"
      idHref="/harga"
      enHref="/harga-en"
      pricingHref="#pricing"
    >
      <main id="pricing">
        <PricingContent lang="id" />
      </main>
    </PageLayout>
  );
}
