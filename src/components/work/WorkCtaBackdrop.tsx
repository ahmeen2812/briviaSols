"use client";

import React, { useRef } from "react";
import { WORK_PAGE_CONTENT } from "@/data/projects";
import { useIsomorphicLayoutEffect } from "@/components/shared/useIsomorphicLayoutEffect";
import { initWorkCtaBackdropAnimation } from "./animations/workAnimations";
import { SearchCta } from "@/components/services/google-ads/search/SearchCta";

/**
 * Minimal, lag-free scroll-driven editorial CTA backdrop:
 * Static hairline lines paired with collinearly sliding `<g data-cta-text-slide>`
 * typography moving smoothly in opposing directions on scroll.
 */
export const WorkCtaBackdrop: React.FC = () => {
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
      className="relative w-full flow-root bg-[#F4F7FC] pt-14 sm:pt-20 pb-4 overflow-hidden"
    >
      {/* Minimal Architectural Lines & Smooth Collinear Scroll Typography */}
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
            <linearGradient id="ctaMinimalCobalt" x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="rgba(10, 95, 215, 0.03)" />
              <stop offset="50%" stopColor="rgba(10, 95, 215, 0.14)" />
              <stop offset="100%" stopColor="rgba(10, 95, 215, 0.03)" />
            </linearGradient>
            <linearGradient id="ctaMinimalInk" x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="rgba(6, 22, 44, 0.02)" />
              <stop offset="50%" stopColor="rgba(6, 22, 44, 0.1)" />
              <stop offset="100%" stopColor="rgba(6, 22, 44, 0.02)" />
            </linearGradient>
          </defs>

          {/* Upper Line + Collinearly Sliding Typography */}
          <path
            id="cta-minimal-top"
            d="M -220 128 L 1660 166"
            stroke="url(#ctaMinimalCobalt)"
            strokeWidth="1.1"
          />
          <g data-cta-text-slide="top" style={{ willChange: "transform" }}>
            <text
              className="font-mono text-[9.5px] uppercase tracking-[0.26em]"
              fill="rgba(6, 22, 44, 0.22)"
              dy="-7"
            >
              <textPath href="#cta-minimal-top" startOffset="12%">
                LET&apos;S BUILD SOMETHING MEANINGFUL · NEXT PROJECT · NEW POSSIBILITIES ·
              </textPath>
            </text>
          </g>

          {/* Lower Opposing Line + Collinearly Sliding Typography (Desktop/Tablet) */}
          <g className="hidden sm:block">
            <path
              id="cta-minimal-bottom"
              d="M -220 416 L 1660 368"
              stroke="url(#ctaMinimalInk)"
              strokeWidth="1.05"
            />
            <g data-cta-text-slide="bottom" style={{ willChange: "transform" }}>
              <text
                className="font-mono text-[9.5px] uppercase tracking-[0.26em]"
                fill="rgba(10, 95, 215, 0.22)"
                dy="-7"
              >
                <textPath href="#cta-minimal-bottom" startOffset="48%">
                  DESIGNED TO WORK · BUILT TO SCALE · BRIVYA SOLUTIONS ·
                </textPath>
              </text>
            </g>
          </g>
        </svg>
      </div>

      {/* Reused Universal SearchCta (Text, Buttons, Links & Behavior Unchanged) */}
      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-4 sm:px-6 md:px-8">
        <SearchCta ctaOverride={WORK_PAGE_CONTENT.cta} useScrubStagger />
      </div>
    </div>
  );
};
