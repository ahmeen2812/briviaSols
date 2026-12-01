"use client";

import React, { useEffect, useRef } from "react";
import { WorkCategoryId, WorkCategoryWithProjects } from "@/data/projects";

export interface WorkCategoryRailProps {
  readonly categories: readonly WorkCategoryWithProjects[];
  readonly activeCategoryId: WorkCategoryId;
  readonly onNavigateToCategory: (categoryId: WorkCategoryId) => void;
}

/**
 * Sticky vertical section navigator on desktop + horizontally scrollable
 * sticky pill strip on mobile & tablet viewports.
 * Highlights whichever discipline section is currently in view and
 * automatically centers the active pill inside the mobile horizontal strip.
 */
export const WorkCategoryRail: React.FC<WorkCategoryRailProps> = ({
  categories,
  activeCategoryId,
  onNavigateToCategory,
}) => {
  const mobileNavRef = useRef<HTMLElement | null>(null);
  const mobilePillRefs = useRef<Partial<Record<WorkCategoryId, HTMLButtonElement | null>>>({});

  // Smoothly center whichever discipline pill corresponds to the visible section
  useEffect(() => {
    const navEl = mobileNavRef.current;
    const activePill = mobilePillRefs.current[activeCategoryId];
    if (!navEl || !activePill) return;

    const targetLeft =
      activePill.offsetLeft - (navEl.clientWidth - activePill.offsetWidth) / 2;

    navEl.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: "smooth",
    });
  }, [activeCategoryId]);

  return (
    <>
      {/* MOBILE & TABLET (< lg): Sticky Horizontal Category Pill Bar Directly Below Main Header */}
      <div className="lg:hidden sticky top-[72px] sm:top-[84px] z-30 -mx-4 sm:-mx-6 md:-mx-8 px-4 sm:px-6 md:px-8 py-2.5 bg-[#FAFBFD]/95 backdrop-blur-md border-y border-[#DCE5F2]/90 shadow-[0_6px_18px_-12px_rgba(6,22,44,0.14)]">
        <nav
          ref={mobileNavRef}
          aria-label="Work service categories"
          className="flex items-center gap-2 overflow-x-auto no-scrollbar scroll-smooth"
        >
          {categories.map((cat) => {
            const isActive = cat.id === activeCategoryId;
            return (
              <button
                key={cat.id}
                ref={(el) => {
                  mobilePillRefs.current[cat.id] = el;
                }}
                type="button"
                onClick={() => onNavigateToCategory(cat.id)}
                aria-current={isActive ? "true" : undefined}
                className={`shrink-0 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-sans text-[12.5px] font-medium border transition-all duration-200 cursor-pointer whitespace-nowrap ${
                  isActive
                    ? "bg-[#06162C] text-white border-[#06162C] shadow-[0_4px_12px_-4px_rgba(6,22,44,0.35)]"
                    : "bg-white text-[#475569] border-[#DCE5F2] hover:border-[#0A5FD7]/45 hover:text-[#06162C]"
                }`}
              >
                <span
                  className={`font-mono text-[10px] transition-colors ${
                    isActive ? "text-[#93C5FD]" : "text-[#0A5FD7]"
                  }`}
                >
                  {cat.indexLabel}
                </span>
                <span>{cat.shortLabel}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* DESKTOP (lg+): Refined Sticky Left Category Navigation Rail */}
      <aside className="hidden lg:block lg:w-[244px] xl:w-[264px] shrink-0 lg:sticky lg:top-28 lg:self-start">
        <div className="pr-3">
          <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#64748B]">
            Disciplines
          </p>

          <nav
            aria-label="Work service categories"
            className="mt-4 flex flex-col gap-1 border-l border-[#DCE5F2]"
          >
            {categories.map((cat) => {
              const isActive = cat.id === activeCategoryId;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onNavigateToCategory(cat.id)}
                  aria-current={isActive ? "true" : undefined}
                  className={`group/nav relative -ml-[1.5px] flex items-center justify-between gap-2 pl-4 pr-2.5 py-2.5 text-left border-l-[2px] transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A5FD7] rounded-r-lg ${
                    isActive
                      ? "border-[#0A5FD7] bg-[#EEF4FD]/80 text-[#06162C]"
                      : "border-transparent text-[#64748B] hover:border-[#0A5FD7]/40 hover:text-[#06162C]"
                  }`}
                >
                  <div className="min-w-0">
                    <span
                      className={`block font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                        isActive ? "text-[#0A5FD7] font-semibold" : "text-[#94A3B8]"
                      }`}
                    >
                      {cat.indexLabel}
                    </span>
                    <span
                      className={`mt-0.5 block font-sans text-[13px] leading-[1.3] truncate ${
                        isActive ? "font-semibold text-[#06162C]" : "font-medium"
                      }`}
                    >
                      {cat.title}
                    </span>
                  </div>

                  {cat.count > 0 ? (
                    <span
                      className={`font-mono text-[10.5px] shrink-0 ${
                        isActive ? "text-[#0A5FD7] font-semibold" : "text-[#94A3B8]"
                      }`}
                    >
                      {String(cat.count).padStart(2, "0")}
                    </span>
                  ) : (
                    <span className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-[#94A3B8]/80 shrink-0">
                      Soon
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </aside>
    </>
  );
};
