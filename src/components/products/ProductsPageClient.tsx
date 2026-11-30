"use client";

import { useEffect, useRef, useState } from "react";

import type { ProductRecord, ProductsCatalogPayload } from "@/types/products";
import { initSectionRevealMotion } from "./animations/productsAnimations";
import { ProductDetailModal } from "./ProductDetailModal";
import { ProductsCatalogue } from "./ProductsCatalogue";
import { ProductsClosingCta } from "./ProductsClosingCta";
import { ProductsHero } from "./ProductsHero";
import { ProductsPhilosophy } from "./ProductsPhilosophy";

interface ProductsPageClientProps {
  readonly catalog: ProductsCatalogPayload;
}

export function ProductsPageClient({ catalog }: ProductsPageClientProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inspectedProduct, setInspectedProduct] =
    useState<ProductRecord | null>(null);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;
    return initSectionRevealMotion(root);
  }, []);

  return (
    <div ref={containerRef} className="relative bg-[#FFFFFF] text-[#081B36]">
      <ProductsHero />

      <ProductsCatalogue
        products={catalog.products}
        onInspectProduct={setInspectedProduct}
      />

      <ProductsPhilosophy />

      <ProductsClosingCta />

      <ProductDetailModal
        product={inspectedProduct}
        onClose={() => setInspectedProduct(null)}
      />
    </div>
  );
}
