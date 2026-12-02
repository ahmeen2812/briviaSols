"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { WORK_PAGE_CONTENT } from "@/data/projects";
import { useIsomorphicLayoutEffect } from "@/components/shared/useIsomorphicLayoutEffect";
import { initWorkHeroAnimation } from "./animations/workAnimations";

export interface WorkHeroProps {
  readonly primaryImageSrc: string;
  readonly primaryImageAlt: string;
  readonly secondaryImageSrc: string;
  readonly secondaryImageAlt: string;
  readonly tertiaryImageSrc: string;
  readonly tertiaryImageAlt: string;
}

export const WorkHero: React.FC<WorkHeroProps> = ({
  primaryImageSrc,
  primaryImageAlt,
  secondaryImageSrc,
  secondaryImageAlt,
  tertiaryImageSrc,
  tertiaryImageAlt,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const eyebrowRef = useRef<HTMLDivElement | null>(null);
  const headlineLineRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const blueAccentMaskRef = useRef<HTMLSpanElement | null>(null);
  const descRef = useRef<HTMLParagraphElement | null>(null);
  const exploreLinkRef = useRef<HTMLAnchorElement | null>(null);
  const primaryMaskRef = useRef<HTMLDivElement | null>(null);
  const primaryImgRef = useRef<HTMLDivElement | null>(null);
  const secondaryCardRef = useRef<HTMLDivElement | null>(null);
  const secondaryImgRef = useRef<HTMLDivElement | null>(null);
  const tertiaryCardRef = useRef<HTMLDivElement | null>(null);
  const tertiaryImgRef = useRef<HTMLDivElement | null>(null);

  useIsomorphicLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const validLines = headlineLineRefs.current.filter(
      (el): el is HTMLSpanElement => Boolean(el)
    );
    const textSlideGroups = Array.from(
      root.querySelectorAll<SVGElement | HTMLElement>("[data-hero-text-slide]")
    );

    const ctx = initWorkHeroAnimation({
      section: root,
      eyebrow: eyebrowRef.current,
      headlineLines: validLines,
      blueAccentMask: blueAccentMaskRef.current,
      description: descRef.current,
      exploreLink: exploreLinkRef.current,
      primaryMask: primaryMaskRef.current,
      primaryImg: primaryImgRef.current,
      secondaryCard: secondaryCardRef.current,
      secondaryImg: secondaryImgRef.current,
      tertiaryCard: tertiaryCardRef.current,
      tertiaryImg: tertiaryImgRef.current,
      textSlideGroups,
    });

    return () => {
      ctx.revert();
    };
  }, []);

  const handleExploreClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.getElementById("work-disciplines");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="work-hero"
      ref={sectionRef}
      aria-labelledby="work-hero-heading"
      className="relative w-full min-h-[100svh] -mt-28 sm:-mt-32 pt-28 sm:pt-32 pb-10 sm:pb-14 flex items-center select-none"
    >
      {/*
        HERO BACKGROUND LAYER:
        Overflow stays vertically visible (overflow="visible") so lower diagonals extend
        uninterrupted across the Hero bottom into Selected Work and exit cleanly off-screen.
      */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        {/* DESKTOP & TABLET (>= 768px): 3 Distinct Diagonal Typographic Bands */}
        <svg
          viewBox="0 0 1440 820"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          overflow="visible"
          className="hidden md:block h-full w-full overflow-visible"
        >
          <defs>
            <linearGradient id="heroDiagCobalt" x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="rgba(10, 95, 215, 0.03)" />
              <stop offset="48%" stopColor="rgba(10, 95, 215, 0.14)" />
              <stop offset="100%" stopColor="rgba(10, 95, 215, 0.03)" />
            </linearGradient>
            <linearGradient id="heroDiagInk" x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="rgba(6, 22, 44, 0.025)" />
              <stop offset="50%" stopColor="rgba(6, 22, 44, 0.11)" />
              <stop offset="100%" stopColor="rgba(6, 22, 44, 0.025)" />
            </linearGradient>
          </defs>

          {/* 1. Upper Band (Top-Left -> Top-Right above headline & right cards) */}
          <path
            id="desk-hero-upper"
            d="M -240 202 L 1680 96"
            stroke="url(#heroDiagCobalt)"
            strokeWidth="1.15"
          />
          <g data-hero-text-slide="desk-upper" style={{ willChange: "transform" }}>
            <text
              className="font-mono text-[9.5px] uppercase tracking-[0.26em]"
              fill="rgba(10, 95, 215, 0.25)"
              dy="-7"
            >
              <textPath href="#desk-hero-upper" startOffset="12%">
                BRIVYA SOLUTIONS · DIGITAL PRODUCTS · CONNECTED SYSTEMS · SOFTWARE ARCHITECTURE ·
              </textPath>
            </text>
          </g>

          {/* 2. Lower-Left to Next-Section Right Band (Text on both Hero left and Selected Work right extension) */}
          <path
            id="desk-hero-lower"
            d="M -240 648 L 1780 888"
            stroke="url(#heroDiagInk)"
            strokeWidth="1.1"
          />
          <g data-hero-text-slide="desk-lower" style={{ willChange: "transform" }}>
            <text
              className="font-mono text-[9.5px] uppercase tracking-[0.26em]"
              fill="rgba(6, 22, 44, 0.23)"
              dy="-7"
            >
              <textPath href="#desk-hero-lower" startOffset="7%">
                DIGITAL EXPERIENCES · SOFTWARE ARCHITECTURE · AUTOMATION ·
              </textPath>
            </text>
            <text
              className="font-mono text-[9.5px] uppercase tracking-[0.26em]"
              fill="rgba(6, 22, 44, 0.21)"
              dy="-7"
            >
              <textPath href="#desk-hero-lower" startOffset="48%">
                BRIVYA SOLUTIONS · DIGITAL PRODUCTS ·
              </textPath>
            </text>
          </g>

          {/* 3. Full Cross-Boundary Rising Diagonal (Text along Selected Work left extension & Hero right flank) */}
          <path
            id="desk-hero-right"
            d="M -280 1105 L 1720 455"
            stroke="url(#heroDiagCobalt)"
            strokeWidth="1.05"
          />
          <g data-hero-text-slide="desk-right" style={{ willChange: "transform" }}>
            <text
              className="font-mono text-[9.5px] uppercase tracking-[0.26em]"
              fill="rgba(10, 95, 215, 0.21)"
              dy="-7"
            >
              <textPath href="#desk-hero-right" startOffset="12%">
                DIGITAL INNOVATION · CREATIVE ENGINEERING · CUSTOM SOFTWARE ·
              </textPath>
            </text>
            <text
              className="font-mono text-[9.5px] uppercase tracking-[0.26em]"
              fill="rgba(10, 95, 215, 0.23)"
              dy="-7"
            >
              <textPath href="#desk-hero-right" startOffset="58%">
                SELECTED WORK · CREATIVE SYSTEMS · BUILT TO WORK ·
              </textPath>
            </text>
          </g>
        </svg>

        {/* MOBILE (< 768px): 3 Distinct, Cleanly Spaced Typographic Lines */}
        <svg
          viewBox="0 0 390 844"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          overflow="visible"
          className="md:hidden h-full w-full overflow-visible"
        >
          <defs>
            <linearGradient id="mobDiagCobalt" x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="rgba(10, 95, 215, 0.04)" />
              <stop offset="50%" stopColor="rgba(10, 95, 215, 0.16)" />
              <stop offset="100%" stopColor="rgba(10, 95, 215, 0.04)" />
            </linearGradient>
            <linearGradient id="mobDiagInk" x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="rgba(6, 22, 44, 0.03)" />
              <stop offset="50%" stopColor="rgba(6, 22, 44, 0.12)" />
              <stop offset="100%" stopColor="rgba(6, 22, 44, 0.03)" />
            </linearGradient>
          </defs>

          {/* 1. Upper Sky Band (Above Eyebrow) */}
          <path
            id="mob-hero-top"
            d="M -110 170 L 500 120"
            stroke="url(#mobDiagCobalt)"
            strokeWidth="1"
          />
          <g data-hero-text-slide="mob-top" style={{ willChange: "transform" }}>
            <text
              className="font-mono text-[8.5px] uppercase tracking-[0.24em]"
              fill="rgba(10, 95, 215, 0.27)"
              dy="-6"
            >
              <textPath href="#mob-hero-top" startOffset="12%">
                BRIVYA SOLUTIONS · DIGITAL PRODUCTS · CONNECTED SYSTEMS ·
              </textPath>
            </text>
          </g>

          {/* 2. Mid Gap Band (Between Explore Link and Project Visual) */}
          <path
            id="mob-hero-mid"
            d="M -110 478 L 500 524"
            stroke="url(#mobDiagInk)"
            strokeWidth="1"
          />
          <g data-hero-text-slide="mob-mid" style={{ willChange: "transform" }}>
            <text
              className="font-mono text-[8.5px] uppercase tracking-[0.24em]"
              fill="rgba(6, 22, 44, 0.24)"
              dy="-6"
            >
              <textPath href="#mob-hero-mid" startOffset="14%">
                DIGITAL EXPERIENCES · SOFTWARE ARCHITECTURE · AUTOMATION ·
              </textPath>
            </text>
          </g>

          {/* 3. Bottom Open Margin (Below Project Visual) */}
          <path
            id="mob-hero-bot"
            d="M -110 792 L 500 742"
            stroke="url(#mobDiagCobalt)"
            strokeWidth="1"
          />
          <g data-hero-text-slide="mob-bot" style={{ willChange: "transform" }}>
            <text
              className="font-mono text-[8.5px] uppercase tracking-[0.24em]"
              fill="rgba(10, 95, 215, 0.26)"
              dy="-6"
            >
              <textPath href="#mob-hero-bot" startOffset="14%">
                SELECTED WORK · CREATIVE SYSTEMS · BUILT TO WORK ·
              </textPath>
            </text>
          </g>
        </svg>
      </div>

      {/* FOREGROUND HERO CONTENT */}
      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-4 sm:px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 xl:gap-12 items-center">
          {/* LEFT COLUMN: Editorial Introduction */}
          <div className="lg:col-span-5 flex flex-col items-start text-left">
            <div ref={eyebrowRef} className="will-change-transform">
              <span className="font-mono text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0A5FD7]">
                {WORK_PAGE_CONTENT.hero.eyebrow}
              </span>
            </div>

            <h1
              id="work-hero-heading"
              className="mt-4 sm:mt-5 font-sans text-[38px] sm:text-[48px] lg:text-[52px] xl:text-[58px] font-bold tracking-[-0.036em] leading-[1.06] text-[#06162C]"
            >
              <span className="block overflow-hidden pb-0.5">
                <span
                  ref={(el) => {
                    headlineLineRefs.current[0] = el;
                  }}
                  className="block will-change-transform"
                >
                  Where ideas
                </span>
              </span>
              <span className="block overflow-hidden pb-0.5">
                <span
                  ref={(el) => {
                    headlineLineRefs.current[1] = el;
                  }}
                  className="block will-change-transform"
                >
                  become
                </span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span
                  ref={blueAccentMaskRef}
                  className="block text-[#0A5FD7] will-change-transform"
                >
                  working systems.
                </span>
              </span>
            </h1>

            <p
              ref={descRef}
              className="mt-5 sm:mt-6 font-sans text-[15.5px] sm:text-[16.5px] leading-[1.72] text-[#475569] max-w-[490px] font-normal will-change-transform"
            >
              {WORK_PAGE_CONTENT.hero.description}
            </p>

            <a
              ref={exploreLinkRef}
              href="#work-disciplines"
              onClick={handleExploreClick}
              className="group/explore mt-7 sm:mt-8 inline-flex items-center gap-2.5 font-sans text-[14.5px] font-semibold text-[#06162C] hover:text-[#0A5FD7] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A5FD7] rounded-xs will-change-transform"
            >
              <span className="border-b border-[#06162C]/30 group-hover/explore:border-[#0A5FD7] pb-0.5 transition-colors">
                {WORK_PAGE_CONTENT.hero.ctaLinkLabel}
              </span>
              <svg
                aria-hidden="true"
                className="h-4 w-4 text-[#0A5FD7] transition-transform duration-300 group-hover/explore:translate-y-0.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 5v14m0 0l-5-5m5 5l5-5"
                />
              </svg>
            </a>
          </div>

          {/* RIGHT COLUMN: Layered 3-Visual Studio Composition */}
          <div className="lg:col-span-7 relative">
            <div className="relative pt-4 pb-6 sm:pt-10 sm:pb-12 sm:pl-9 sm:pr-7 lg:pl-11 lg:pr-8">
              {/* Primary Central-Right Dashboard Visual */}
              <div
                ref={primaryMaskRef}
                className="relative z-10 w-full aspect-[16/9] overflow-hidden rounded-xl border border-[#CEDBE9] bg-white shadow-[0_28px_68px_-26px_rgba(6,22,44,0.28)] will-change-transform"
              >
                <div ref={primaryImgRef} className="relative w-full h-full will-change-transform">
                  <Image
                    src={primaryImageSrc}
                    alt={primaryImageAlt}
                    fill
                    unoptimized
                    priority
                    sizes="(max-width: 1024px) 100vw, 720px"
                    className="object-cover object-top"
                  />
                </div>
              </div>

              {/* Upper-Right Layered SaaS Visual (Overlapping Top-Right Corner) */}
              <div
                ref={tertiaryCardRef}
                className="hidden sm:block absolute top-0 right-0 z-20 w-[36%] max-w-[255px] aspect-[16/9] overflow-hidden rounded-lg border border-[#CEDBE9] bg-white shadow-[0_20px_44px_-14px_rgba(6,22,44,0.24)] ring-1 ring-white/80 will-change-transform"
              >
                <div ref={tertiaryImgRef} className="relative w-full h-full will-change-transform">
                  <Image
                    src={tertiaryImageSrc}
                    alt={tertiaryImageAlt}
                    fill
                    unoptimized
                    priority
                    sizes="255px"
                    className="object-cover object-top"
                  />
                </div>
              </div>

              {/* Bottom-Left Supporting Preview (Overlapping Bottom-Left Corner) */}
              <div
                ref={secondaryCardRef}
                className="hidden sm:block absolute bottom-0 left-0 z-20 w-[43%] max-w-[305px] aspect-[16/9] overflow-hidden rounded-lg border border-[#CEDBE9] bg-white shadow-[0_22px_48px_-16px_rgba(6,22,44,0.3)] ring-1 ring-white/80 will-change-transform"
              >
                <div ref={secondaryImgRef} className="relative w-full h-full will-change-transform">
                  <Image
                    src={secondaryImageSrc}
                    alt={secondaryImageAlt}
                    fill
                    unoptimized
                    priority
                    sizes="305px"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
