"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";

import type { ProductRecord } from "@/types/products";
import styles from "./products.module.css";

interface ProductsCatalogueProps {
  readonly products: readonly ProductRecord[];
  readonly onInspectProduct: (product: ProductRecord) => void;
}

export function ProductsCatalogue({
  products,
  onInspectProduct,
}: ProductsCatalogueProps) {
  return (
    <section
      id="product-collection"
      className="scroll-mt-24 border-b border-[#DCE4EF] bg-[#F7F9FC] py-20 sm:py-24 lg:py-28"
      aria-labelledby="closer-look-heading"
    >
      <div className="mx-auto max-w-[1340px] px-5 sm:px-8 lg:px-12">
        {/* Section Header Matching User Reference Screenshot Exactly */}
        <div
          data-products-reveal
          className="flex flex-col justify-between gap-5 pb-12 lg:flex-row lg:items-end"
        >
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#1265D8]">
              OUR PRODUCTS
            </p>
            <h2
              id="closer-look-heading"
              className={`${styles.editorialSerif} mt-2.5 text-[2.2rem] font-medium leading-[1.1] tracking-[-0.02em] text-[#081B36] sm:text-[2.85rem]`}
            >
              A closer look at the collection.
            </h2>
          </div>

          <p className="max-w-[420px] text-sm leading-[1.68] text-[#66758A] sm:text-[0.95rem]">
            A growing suite of six digital products across distinct fields, each
            built with a clear purpose and a focus on dependable real-world
            utility.
          </p>
        </div>

        {/* 6 Products — Clean 3 Rows × 2 Columns Collection Cards */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-7">
          {products.map((product) => (
            <article
              key={product.id}
              data-product-card
              onClick={() => onInspectProduct(product)}
              className="group grid cursor-pointer grid-cols-1 overflow-hidden rounded-2xl border border-[#DCE4EF] bg-white transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:border-[#1265D8]/45 hover:shadow-[0_24px_54px_-26px_rgba(8,27,54,0.16)] sm:grid-cols-[minmax(0,1fr)_minmax(0,1.06fr)] will-change-transform"
            >
              <div className="flex flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#1265D8]">
                      {product.eyebrow}
                    </p>
                    {product.isDemo && (
                      <span className="rounded-sm bg-[#EAF2FC] px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-[#1265D8]">
                        Demo
                      </span>
                    )}
                  </div>

                  <h3
                    className={`${styles.editorialSerif} mt-2.5 text-[1.7rem] font-medium leading-[1.14] text-[#081B36] transition-colors group-hover:text-[#1265D8]`}
                  >
                    {product.name}
                  </h3>

                  <p className="mt-2.5 text-sm leading-[1.64] text-[#4C5D73]">
                    {product.tagline}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    onInspectProduct(product);
                  }}
                  className="mt-6 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-[#081B36] transition-colors group-hover:text-[#1265D8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1265D8]"
                >
                  <span>Explore Product</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>

              <div className="relative flex items-center bg-[#F4F6FA] p-3.5 sm:p-4">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#DCE4EF]/75 bg-white">
                  <Image
                    src={product.media.cover}
                    alt={`${product.name} architectural product showcase`}
                    fill
                    unoptimized
                    loading="eager"
                    sizes="(min-width: 1024px) 340px, 90vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
