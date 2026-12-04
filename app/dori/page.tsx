import type { Metadata } from "next";
import DoriHeader from "@/components/dori/DoriHeader";
import DoriHero from "@/components/dori/DoriHero";
import DoriVideo from "@/components/dori/DoriVideo";
import DoriPricing from "@/components/dori/DoriPricing";
import DoriFeatures from "@/components/dori/DoriFeatures";
import DoriCta from "@/components/dori/DoriCta";
import DoriFooter from "@/components/dori/DoriFooter";
import DoriFloatingCta from "@/components/dori/DoriFloatingCta";

const title =
  "Dori Fillet Termurah — Tangan Pertama dari Pabrik | Panca Prima Bahari";
const description =
  "Dori fillet termurah karena tangan pertama dari pabrik — PT Panca Prima Bahari. Glaze 50% Rp27.500/kg & Glaze 10% Rp52.500/kg. Gratis ongkir Jabodetabek, order via WhatsApp 0856-4880-0199.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/dori" },
  openGraph: {
    title,
    description,
    url: "/dori",
    siteName: "PT Panca Prima Bahari",
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: "/assset/dori/dori-fillet-hero.jpg",
        width: 1600,
        height: 1200,
        alt: "Fillet dori beku Panca Prima Bahari",
      },
    ],
  },
};

export default function DoriPage() {
  return (
    <>
      <DoriHeader />
      <main>
        <DoriHero />
        <DoriVideo />
        <DoriPricing />
        <DoriFeatures />
        <DoriCta />
      </main>
      <DoriFooter />
      <DoriFloatingCta />
    </>
  );
}
