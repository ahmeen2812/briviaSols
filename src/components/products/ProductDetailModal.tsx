"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowRight, ChevronLeft, ChevronRight, ExternalLink, Info, X } from "lucide-react";

import type { ProductRecord } from "@/types/products";
import styles from "./products.module.css";

interface ProductDetailModalProps {
  readonly product: ProductRecord | null;
  readonly onClose: () => void;
}

interface GalleryItem {
  readonly key: string;
  readonly shortLabel: string;
  readonly fullTitle: string;
  readonly src: string;
  readonly isMobile: boolean;
}

export function ProductDetailModal({
  product,
  onClose,
}: ProductDetailModalProps) {
  const galleryItems = useMemo<readonly GalleryItem[]>(() => {
    if (!product) return [];
    const customLabels = product.media.screenshotLabels ?? [];
    const items: GalleryItem[] = product.media.screenshots.map((src, idx) => {
      const fullTitle = customLabels[idx] ?? `Screen 0${idx + 1}`;
      return {
        key: `screen-${idx + 1}`,
        shortLabel: `0${idx + 1} · ${fullTitle}`,
        fullTitle,
        src,
        isMobile: false,
      };
    });

    if (product.media.cover && !items.some((item) => item.src === product.media.cover)) {
      items.push({
        key: "cover",
        shortLabel: "Studio Showcase",
        fullTitle: `${product.name} Editorial Showcase`,
        src: product.media.cover,
        isMobile: false,
      });
    }

    if (product.media.mobile) {
      items.push({
        key: "mobile",
        shortLabel: "Mobile",
        fullTitle: `${product.name} Mobile View`,
        src: product.media.mobile,
        isMobile: true,
      });
    }
    return items;
  }, [product]);

  const [selection, setSelection] = useState<{
    productId: string;
    key: string;
  }>({ productId: "", key: "screen-1" });

  const selectedKey =
    product && selection.productId === product.id ? selection.key : "screen-1";

  const activeIndex = Math.max(
    0,
    galleryItems.findIndex((item) => item.key === selectedKey)
  );
  const activeMedia = galleryItems[activeIndex] ?? galleryItems[0];

  useEffect(() => {
    if (!product) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowRight" && galleryItems.length > 1) {
        const nextIdx = (activeIndex + 1) % galleryItems.length;
        setSelection({ productId: product.id, key: galleryItems[nextIdx].key });
      } else if (event.key === "ArrowLeft" && galleryItems.length > 1) {
        const prevIdx =
          (activeIndex - 1 + galleryItems.length) % galleryItems.length;
        setSelection({ productId: product.id, key: galleryItems[prevIdx].key });
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [product, onClose, galleryItems, activeIndex]);

  if (!product || typeof document === "undefined") return null;

  const handleStep = (delta: number) => {
    if (galleryItems.length <= 1) return;
    const nextIdx =
      (activeIndex + delta + galleryItems.length) % galleryItems.length;
    setSelection({ productId: product.id, key: galleryItems[nextIdx].key });
  };

  const hasAnyExternalLink = Boolean(
    product.links.website || product.links.demo || product.links.purchase
  );

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#06152C]/70 p-3 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-[1140px] flex-col overflow-hidden rounded-2xl border border-[#C9D6EA] bg-white shadow-[0_40px_90px_-24px_rgba(6,21,44,0.48)]"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Top Modal Header Bar */}
        <div className="flex items-center justify-between gap-4 border-b border-[#DCE4EF] bg-[#F7F9FC] px-5 py-4 sm:px-7">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1265D8]">
              {product.categoryIndex} · {product.eyebrow}
            </span>
            {product.isDemo && (
              <span className="rounded-sm border border-[#C9D6EA] bg-[#EAF2FC] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#1265D8]">
                Demo Concept
              </span>
            )}
            {product.status === "coming-soon" && (
              <span className="rounded-sm border border-[#DCE4EF] bg-white px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#66758A]">
                Coming Soon
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close product detail preview"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#DCE4EF] bg-white text-[#081B36] transition-colors hover:border-[#1265D8] hover:text-[#1265D8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1265D8]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Inner Body */}
        <div className="grid gap-8 overflow-y-auto p-5 sm:p-7 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.8fr)]">
          {/* Interactive Multi-Screen Gallery */}
          <div>
            {activeMedia && (
              <div className="overflow-hidden rounded-xl border border-[#DCE4EF] bg-[#F4F7FC] p-2.5 sm:p-3.5">
                <div
                  className={`relative mx-auto w-full overflow-hidden rounded-lg bg-white ${
                    activeMedia.isMobile
                      ? "aspect-[9/16] max-h-[420px] max-w-[240px] border border-[#DCE4EF] shadow-xs"
                      : "aspect-[16/10]"
                  }`}
                >
                  <Image
                    src={activeMedia.src}
                    alt={`${product.name} — ${activeMedia.fullTitle}`}
                    fill
                    unoptimized
                    loading="eager"
                    sizes="(min-width: 1024px) 620px, 92vw"
                    className="object-contain"
                  />

                  {galleryItems.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() => handleStep(-1)}
                        aria-label="Previous product screen"
                        className="absolute left-2.5 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#DCE4EF] bg-white/95 text-[#081B36] shadow-sm transition-colors hover:border-[#1265D8] hover:text-[#1265D8]"
                      >
                        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleStep(1)}
                        aria-label="Next product screen"
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#DCE4EF] bg-white/95 text-[#081B36] shadow-sm transition-colors hover:border-[#1265D8] hover:text-[#1265D8]"
                      >
                        <ChevronRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </>
                  )}
                </div>

                {/* Caption & Index Bar */}
                <div className="mt-2.5 flex items-center justify-between gap-3 px-1">
                  <span className="font-sans text-xs font-semibold text-[#081B36]">
                    {activeMedia.fullTitle}
                  </span>
                  <span className="font-mono text-[11px] font-medium text-[#66758A]">
                    {String(activeIndex + 1).padStart(2, "0")} /{" "}
                    {String(galleryItems.length).padStart(2, "0")}
                  </span>
                </div>
              </div>
            )}

            {/* Screen Selector Tabs */}
            {galleryItems.length > 1 && (
              <div
                className="mt-4 flex flex-wrap items-center gap-2"
                role="tablist"
                aria-label="Product screens"
              >
                {galleryItems.map((item) => {
                  const active = item.key === activeMedia?.key;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() =>
                        setSelection({ productId: product.id, key: item.key })
                      }
                      className={`cursor-pointer rounded-md border px-2.5 py-1.5 font-mono text-[10.5px] font-semibold tracking-[0.06em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1265D8] ${
                        active
                          ? "border-[#1265D8] bg-[#EAF2FC] text-[#1265D8]"
                          : "border-[#DCE4EF] bg-white text-[#66758A] hover:border-[#081B36] hover:text-[#081B36]"
                      }`}
                    >
                      {item.shortLabel}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Structured Architecture & Specs */}
          <div className="flex flex-col justify-between gap-6">
            <div>
              <h2
                id="product-modal-title"
                className="text-2xl font-semibold tracking-[-0.025em] text-[#081B36] sm:text-[1.75rem]"
              >
                {product.name}
              </h2>

              <p
                className={`${styles.editorialSerif} mt-2.5 text-[1.24rem] italic leading-[1.35] text-[#223B5E]`}
              >
                {product.tagline}
              </p>

              <p className="mt-4 text-sm leading-[1.7] text-[#4C5D73]">
                {product.description}
              </p>

              <div className="mt-5 border-t border-[#DCE4EF] pt-4">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#66758A]">
                  Designed For
                </p>
                <p className="mt-1 text-sm font-medium text-[#081B36]">
                  {product.audience}
                </p>
              </div>

              {product.features.length > 0 && (
                <div className="mt-5 border-t border-[#DCE4EF] pt-4">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#66758A]">
                    Core Capabilities
                  </p>
                  <ul className="mt-2.5 space-y-2">
                    {product.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-sm text-[#081B36]"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1265D8]"
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {(product.pricing || product.pricingModel) && (
                <div className="mt-5 border-t border-[#DCE4EF] pt-4">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#66758A]">
                    Commercial Tier
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#081B36]">
                    {[product.pricing, product.pricingModel]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                </div>
              )}

              {product.techStack && (
                <div className="mt-5 border-t border-[#DCE4EF] pt-4">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#66758A]">
                    Technology Stack
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#4C5D73]">
                    {product.techStack}
                  </p>
                </div>
              )}
            </div>

            <div className="space-y-4">
              {product.isDemo && (
                <div className="flex items-start gap-2.5 rounded-xl border border-[#DCE4EF] bg-[#F7F9FC] p-3.5 text-xs leading-relaxed text-[#4C5D73]">
                  <Info
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#1265D8]"
                    aria-hidden="true"
                  />
                  <span>
                    Illustrative demonstration product entry prepared for the
                    Brivia Solutions digital collection.
                  </span>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3">
                {hasAnyExternalLink ? (
                  <>
                    {product.links.website && (
                      <a
                        href={product.links.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#081B36] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1265D8]"
                      >
                        <span>Visit Product Site</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                    {product.links.demo && (
                      <a
                        href={product.links.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-[#C9D6EA] bg-white px-5 py-2.5 text-sm font-medium text-[#081B36] transition-colors hover:border-[#1265D8] hover:text-[#1265D8]"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                    {product.links.purchase && (
                      <a
                        href={product.links.purchase}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-[#1265D8] bg-[#EAF2FC] px-5 py-2.5 text-sm font-medium text-[#1265D8] transition-colors hover:bg-[#1265D8] hover:text-white"
                      >
                        <span>Access Product</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </>
                ) : (
                  <Link
                    href="/start-project"
                    className="inline-flex items-center gap-2 rounded-full bg-[#081B36] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1265D8]"
                  >
                    <span>Request Access / Discuss Product</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
