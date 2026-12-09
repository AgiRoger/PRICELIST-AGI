import "../../../styles/routes/harga.css";
import { notFound } from "next/navigation";
import PageLayout from "@/components/PageLayout";
import PricingContent from "@/components/PricingContent";
import { isLocale, translations } from "@/lib/translations";

interface HargaPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: HargaPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return {
    title:
      locale === "id"
        ? "ARGR — Harga & Paket Sistem Bisnis"
        : "ARGR — Pricing & Business System Packages",
  };
}

export default async function HargaPage({ params }: HargaPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <PageLayout
      lang={locale}
      locale={locale}
      idHref="/id/harga"
      enHref="/en/harga"
      pricingHref="#pricing"
    >
      <main id="pricing">
        <PricingContent lang={locale} />
      </main>
    </PageLayout>
  );
}
