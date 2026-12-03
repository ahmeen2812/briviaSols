"use client";

import Link from "next/link";
import React, { useEffect, useRef } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";

import { initProductsHeroAnimation } from "./animations/productsAnimations";
import styles from "./products.module.css";

const WATERMARK_LINES = [
  "Built with Intent",
  "Digital Products",
  "Everyday Clarity",
] as const;

export function ProductsHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const kickerRef = useRef<HTMLParagraphElement>(null);
  const watermarkRefs = useRef<(HTMLDivElement | null)[]>([]);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const underlineRef = useRef<HTMLSpanElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const ctaRowRef = useRef<HTMLDivElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);
  const ringRefs = useRef<(SVGGElement | null)[]>([]);
  const textSlideRefs = useRef<(SVGGElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    return initProductsHeroAnimation({
      section,
      kicker: kickerRef.current,
      watermarks: watermarkRefs.current.filter((el): el is HTMLDivElement =>
        Boolean(el)
      ),
      words: wordRefs.current.filter((el): el is HTMLSpanElement =>
        Boolean(el)
      ),
      underline: underlineRef.current,
      description: descRef.current,
      ctaRow: ctaRowRef.current,
      divider: dividerRef.current,
      parallaxRings: ringRefs.current.filter((el): el is SVGGElement =>
        Boolean(el)
      ),
      textSlideTracks: textSlideRefs.current.filter((el): el is SVGGElement =>
        Boolean(el)
      ),
    });
  }, []);

  const line1Words = ["Before", "software", "exists,"];
  const line2Prefix = ["we", "simplify", "the", "work"];
  let wIdx = 0;

  const handleExploreCollection = () => {
    const target = document.getElementById("product-collection");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="products-hero-heading"
      className="relative flex min-h-[100svh] -mt-28 w-full flex-col items-center justify-center overflow-hidden border-b border-[#DCE4EF]/70 bg-gradient-to-b from-[#FAF9F6] via-[#F7F9FC] to-[#FFFFFF] pb-14 pt-28 select-none sm:-mt-32 sm:pb-16 sm:pt-32"
    >
      {/* 1. Oversized Architectural Italic Serif Watermark Bands (Scroll-Scrubbed Parallax matching AboutHero) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex flex-col justify-between overflow-hidden py-24 sm:py-28"
      >
        {WATERMARK_LINES.map((line, index) => (
          <div
            key={line}
            ref={(el) => {
              watermarkRefs.current[index] = el;
            }}
            className={`${styles.editorialSerif} whitespace-nowrap text-[78px] font-normal italic leading-[0.9] tracking-[-0.025em] text-[#081B36]/[0.036] will-change-transform sm:text-[132px] md:text-[168px] lg:text-[205px] ${
              index === 1
                ? "-ml-24 sm:-ml-36"
                : index === 2
                  ? "ml-10 sm:ml-24"
                  : "-ml-10"
            }`}
          >
            {line}
          </div>
        ))}
      </div>

      {/* 2. Scroll-Driven Architectural Line & Orbital Hairline Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <svg
          viewBox="0 0 1440 820"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          className="h-full w-full"
        >
          <defs>
            <linearGradient
              id="heroDiagCobalt"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="rgba(10, 95, 215, 0.02)" />
              <stop offset="50%" stopColor="rgba(10, 95, 215, 0.14)" />
              <stop offset="100%" stopColor="rgba(10, 95, 215, 0.02)" />
            </linearGradient>
            <linearGradient
              id="heroDiagInk"
              x1="0%"
              y1="100%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor="rgba(8, 27, 54, 0.02)" />
              <stop offset="50%" stopColor="rgba(8, 27, 54, 0.1)" />
              <stop offset="100%" stopColor="rgba(8, 27, 54, 0.02)" />
            </linearGradient>
          </defs>

          {/* Subtle Scroll-Rotated Precision Concentric Ring Arcs */}
          <g
            ref={(el) => {
              ringRefs.current[0] = el;
            }}
            className="hidden sm:block"
          >
            <circle
              cx="148"
              cy="220"
              r="112"
              stroke="rgba(10, 95, 215, 0.11)"
              strokeWidth="1"
              strokeDasharray="5 9"
            />
            <circle
              cx="148"
              cy="220"
              r="70"
              stroke="rgba(8, 27, 54, 0.065)"
              strokeWidth="1"
            />
          </g>

          <g
            ref={(el) => {
              ringRefs.current[1] = el;
            }}
            className="hidden sm:block"
          >
            <circle
              cx="1290"
              cy="610"
              r="138"
              stroke="rgba(8, 27, 54, 0.075)"
              strokeWidth="1"
              strokeDasharray="6 10"
            />
            <circle
              cx="1290"
              cy="610"
              r="88"
              stroke="rgba(10, 95, 215, 0.12)"
              strokeWidth="1"
            />
          </g>

          {/* Diagonal Scroll-Sliding Typographic Guide Tracks */}
          <g className="hidden md:block">
            <path
              id="products-hero-track-top"
              d="M -180 260 L 1620 92"
              stroke="url(#heroDiagCobalt)"
              strokeWidth="1"
            />
            <g
              ref={(el) => {
                textSlideRefs.current[0] = el;
              }}
              style={{ willChange: "transform" }}
            >
              <text
                className="font-mono text-[9.5px] uppercase tracking-[0.26em]"
                fill="rgba(8, 27, 54, 0.24)"
                dy="-7"
              >
                <textPath href="#products-hero-track-top" startOffset="12%">
                  BRIVYA SOLUTIONS · SAAS PLATFORMS · DIGITAL TOOLS · SUBSCRIPTION SYSTEMS ·
                </textPath>
              </text>
            </g>

            <path
              id="products-hero-track-bottom"
              d="M -180 730 L 1620 562"
              stroke="url(#heroDiagInk)"
              strokeWidth="1"
            />
            <g
              ref={(el) => {
                textSlideRefs.current[1] = el;
              }}
              style={{ willChange: "transform" }}
            >
              <text
                className="font-mono text-[9.5px] uppercase tracking-[0.26em]"
                fill="rgba(10, 95, 215, 0.26)"
                dy="-7"
              >
                <textPath href="#products-hero-track-bottom" startOffset="48%">
                  DESIGNED FOR CLARITY · ENGINEERED FOR WORK · SELECTED COLLECTION ·
                </textPath>
              </text>
            </g>
          </g>
        </svg>
      </div>

      {/* Centered Editorial Storytelling Composition */}
      <div className="relative z-10 mx-auto flex w-full max-w-[960px] flex-col items-center px-5 text-center sm:px-8">
        <p
          ref={kickerRef}
          className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0A5FD7]"
        >
          BRIVYA SOLUTIONS · DIGITAL PRODUCTS
        </p>

        <h1
          id="products-hero-heading"
          className={`${styles.editorialSerif} mt-5 text-[42px] leading-[1.03] font-medium tracking-[-0.02em] text-[#081B36] min-[390px]:text-[48px] sm:text-[62px] md:text-[72px] lg:text-[80px] xl:text-[86px]`}
        >
          <span className="block">
            {line1Words.map((word, idx) => {
              const currentIdx = wIdx++;
              const isSoftTone = word.toLowerCase().startsWith("exists");
              return (
                <React.Fragment key={`p1-${word}-${idx}`}>
                  <span className="inline-block overflow-hidden pb-1 align-top">
                    <span
                      ref={(el) => {
                        wordRefs.current[currentIdx] = el;
                      }}
                      className={`inline-block ${
                        isSoftTone ? "font-normal italic text-[#081B36]/62" : ""
                      }`}
                    >
                      {word}
                    </span>
                  </span>
                  {idx < line1Words.length - 1 ? " " : ""}
                </React.Fragment>
              );
            })}
          </span>

          <span className="mt-1 block">
            {line2Prefix.map((word, idx) => {
              const currentIdx = wIdx++;
              return (
                <React.Fragment key={`p2-${word}-${idx}`}>
                  <span className="inline-block overflow-hidden pb-1 align-top">
                    <span
                      ref={(el) => {
                        wordRefs.current[currentIdx] = el;
                      }}
                      className="inline-block"
                    >
                      {word}
                    </span>
                  </span>{" "}
                </React.Fragment>
              );
            })}
            <span className="inline-block overflow-hidden pb-2 align-top">
              <span
                ref={(el) => {
                  wordRefs.current[wIdx++] = el;
                }}
                className="relative inline-block"
              >
                behind it.
                <span
                  ref={underlineRef}
                  aria-hidden="true"
                  className="absolute bottom-1 left-0 right-1 h-[2.5px] origin-left rounded-full bg-[#0A5FD7] sm:bottom-1.5 sm:h-[3px]"
                />
              </span>
            </span>
          </span>
        </h1>

        {/* Clean Supporting Editorial Paragraph */}
        <p
          ref={descRef}
          className="mt-7 max-w-[600px] font-sans text-[14.5px] font-normal leading-[1.72] tracking-[-0.005em] text-[#4C5D73] sm:mt-8 sm:text-[16.5px]"
        >
          We build our own software platforms, operational utilities, and
          downloadable toolkits inside Brivya Solutions—starting from recurring
          problems real teams face, then shaping calm tools that earn their keep.
        </p>

        {/* Actions */}
        <div
          ref={ctaRowRef}
          className="mt-7 flex flex-wrap items-center justify-center gap-3.5 sm:mt-9"
        >
          <button
            type="button"
            onClick={handleExploreCollection}
            className="group inline-flex items-center gap-2 rounded-full bg-[#081B36] px-6 py-3 text-sm font-medium text-white shadow-[0_12px_28px_-14px_rgba(8,27,54,0.45)] transition-colors duration-200 hover:bg-[#0A5FD7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A5FD7]"
          >
            <span>Explore Products</span>
            <ArrowDown
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </button>

          <Link
            href="/start-project"
            className="inline-flex items-center gap-2 rounded-full border border-[#C9D6EA] bg-white px-6 py-3 text-sm font-medium text-[#081B36] transition-colors duration-200 hover:border-[#0A5FD7] hover:text-[#0A5FD7]"
          >
            <span>Have a Product Idea?</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Thin Horizontal Decorative Divider Matching AboutHero */}
        <div
          ref={dividerRef}
          aria-hidden="true"
          className="mt-9 h-[1px] w-16 origin-left bg-[#081B36]/22 sm:mt-10 sm:w-24"
        />
      </div>
    </section>
  );
}
