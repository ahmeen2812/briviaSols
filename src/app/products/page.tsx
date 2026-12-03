import type { Metadata } from "next";

import { Footer } from "@/components/footer";
import { ProductsPageClient } from "@/components/products/ProductsPageClient";
import { getProductsCatalogData } from "@/lib/productsLoader";
import { buildProductsPageJsonLd, SITE_URL } from "@/lib/seoSchema";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Digital Products | Brivya Solutions",
  description:
    "Explore original software platforms, subscription products, productivity utilities, and digital toolkits crafted by Brivya Solutions.",
  alternates: {
    canonical: "/products",
  },
  openGraph: {
    title: "Digital Products | Brivya Solutions",
    description:
      "Brivya Solutions designs and builds original SaaS platforms, subscription applications, digital tools, and downloadable software kits.",
    url: `${SITE_URL}/products`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    site: "@brivyasolutions",
    title: "Digital Products | Brivya Solutions",
    description:
      "Original SaaS platforms, productivity utilities, and software toolkits engineered by Brivya Solutions.",
  },
};

export default function ProductsPage() {
  const catalog = getProductsCatalogData();
  const productsJsonLd = buildProductsPageJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productsJsonLd) }}
      />
      <ProductsPageClient catalog={catalog} />
      <Footer />
    </>
  );
}
