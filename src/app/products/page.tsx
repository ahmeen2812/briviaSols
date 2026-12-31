import type { Metadata } from "next";

import { Footer } from "@/components/footer";
import { ProductsPageClient } from "@/components/products/ProductsPageClient";
import { getProductsCatalogData } from "@/lib/productsLoader";
import { SITE_URL } from "@/lib/seoSchema";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Digital Products | Brivia Solutions",
  description:
    "Explore original software platforms, subscription products, productivity utilities, and digital toolkits crafted by Brivia Solutions.",
  alternates: {
    canonical: `${SITE_URL}/products`,
  },
  openGraph: {
    title: "Digital Products | Brivia Solutions",
    description:
      "Brivia Solutions designs and builds original SaaS platforms, subscription applications, digital tools, and downloadable software kits.",
    url: `${SITE_URL}/products`,
    type: "website",
  },
};

export default function ProductsPage() {
  const catalog = getProductsCatalogData();

  return (
    <>
      <ProductsPageClient catalog={catalog} />
      <Footer />
    </>
  );
}
