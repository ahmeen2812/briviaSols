"use client";

import React, { useRef } from "react";
import { useIsomorphicLayoutEffect } from "@/components/shared/useIsomorphicLayoutEffect";
import { initWorkCtaBackdropAnimation } from "@/components/work/animations/workAnimations";
import { SearchCta } from "@/components/services/google-ads/search/SearchCta";

const PRODUCTS_PAGE_CTA = {
  heading: "Have a digital product worth building together?",
  description:
    "Whether you want to adapt one of our platforms for your organisation or commission a purpose-built tool from scratch, our product engineering team can help.",
  primaryButtonText: "Start a Project",
  secondaryButtonText: "Schedule a Call",
} as const;

/**
 * Reuses the exact Brivia site architectural SearchCta banner & Calendly flow
 * used on Work and Service pages, seamlessly matching the global Footer band.
 */
export function ProductsClosingCta() {
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  useIsomorphicLayoutEffect(() => {
    const root = wrapperRef.current;
    if (!root) return;

    const textSlideGroups = Array.from(
      root.querySelectorAll<SVGElement | HTMLElement>("[data-cta-text-slide]")
    );

    const ctx = initWorkCtaBackdropAnimation({
      wrapper: root,
      textSlideGroups,
    });

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <div
      ref={wrapperRef}
      className="relative w-full flow-root overflow-hidden bg-[#F4F7FC] pb-4 pt-14 sm:pt-20"
    >
      {/* Minimal Architectural Lines & Smooth Collinear Scroll Typography matching WorkCtaBackdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
      >
        <div
          className="absolute h-[420px] w-[780px] rounded-full opacity-75"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(10, 95, 215, 0.055) 0%, rgba(10, 95, 215, 0.015) 55%, transparent 78%)",
          }}
        />

        <svg
          viewBox="0 0 1440 500"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full"
        >
          <defs>
            <linearGradient
              id="productsCtaCobalt"
              x1="0%"
              y1="50%"
              x2="100%"
              y2="50%"
            >
              <stop offset="0%" stopColor="rgba(10, 95, 215, 0.03)" />
              <stop offset="50%" stopColor="rgba(10, 95, 215, 0.14)" />
              <stop offset="100%" stopColor="rgba(10, 95, 215, 0.03)" />
            </linearGradient>
            <linearGradient
              id="productsCtaInk"
              x1="0%"
              y1="50%"
              x2="100%"
              y2="50%"
            >
              <stop offset="0%" stopColor="rgba(6, 22, 44, 0.02)" />
              <stop offset="50%" stopColor="rgba(6, 22, 44, 0.1)" />
              <stop offset="100%" stopColor="rgba(6, 22, 44, 0.02)" />
            </linearGradient>
          </defs>

          <path
            id="products-cta-minimal-top"
            d="M -220 128 L 1660 166"
            stroke="url(#productsCtaCobalt)"
            strokeWidth="1.1"
          />
          <g data-cta-text-slide="top" style={{ willChange: "transform" }}>
            <text
              className="font-mono text-[9.5px] uppercase tracking-[0.26em]"
              fill="rgba(6, 22, 44, 0.22)"
              dy="-7"
            >
              <textPath href="#products-cta-minimal-top" startOffset="12%">
                BRIVYA SOLUTIONS · DIGITAL PRODUCTS · BUILT TO LAST ·
              </textPath>
            </text>
          </g>

          <g className="hidden sm:block">
            <path
              id="products-cta-minimal-bottom"
              d="M -220 416 L 1660 368"
              stroke="url(#productsCtaInk)"
              strokeWidth="1.05"
            />
            <g data-cta-text-slide="bottom" style={{ willChange: "transform" }}>
              <text
                className="font-mono text-[9.5px] uppercase tracking-[0.26em]"
                fill="rgba(10, 95, 215, 0.22)"
                dy="-7"
              >
                <textPath href="#products-cta-minimal-bottom" startOffset="48%">
                  USEFUL SOFTWARE · CONSIDERED DESIGN · BRIVYA SOLUTIONS ·
                </textPath>
              </text>
            </g>
          </g>
        </svg>
      </div>

      {/* Exact Reused Universal Site CTA Component */}
      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-4 sm:px-6 md:px-8">
        <SearchCta ctaOverride={PRODUCTS_PAGE_CTA} />
      </div>
    </div>
  );
}
