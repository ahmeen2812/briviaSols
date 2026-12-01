"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { Project, WorkCategoryWithProjects, WORK_PAGE_CONTENT } from "@/data/projects";

export interface DisciplineHeaderProps {
  readonly category: WorkCategoryWithProjects;
  readonly darkSurface?: boolean;
}

export const DisciplineHeader: React.FC<DisciplineHeaderProps> = ({
  category,
  darkSurface = false,
}) => {
  const words = category.heading.split(" ");
  const mid = Math.ceil(words.length / 2);
  const line1 = words.slice(0, mid).join(" ");
  const line2 = words.slice(mid).join(" ");

  return (
    <div className="max-w-[780px]">
      <div data-work-anim="identifier" className="flex flex-wrap items-center gap-3 will-change-transform">
        <span
          className={`font-mono text-[11px] font-semibold uppercase tracking-[0.2em] ${
            darkSurface ? "text-[#60A5FA]" : "text-[#0A5FD7]"
          }`}
        >
          {category.indexLabel} · {category.title}
        </span>
      </div>

      <h2
        id={`heading-${category.id}`}
        className={`mt-3.5 sm:mt-4 font-sans text-[30px] sm:text-[38px] lg:text-[44px] font-bold tracking-[-0.032em] leading-[1.09] ${
          darkSurface ? "text-white" : "text-[#06162C]"
        }`}
      >
        <span className="block overflow-hidden pb-0.5">
          <span data-work-anim="heading-line" className="block will-change-transform">
            {line1}
          </span>
        </span>
        {line2 && (
          <span className="block overflow-hidden pb-1">
            <span data-work-anim="heading-line" className="block will-change-transform">
              {line2}
            </span>
          </span>
        )}
      </h2>

      <p
        data-work-anim="description"
        className={`mt-4 font-sans text-[15px] sm:text-[16.5px] leading-[1.7] max-w-[64ch] will-change-transform ${
          darkSurface ? "text-slate-300" : "text-[#475569]"
        }`}
      >
        {category.description}
      </p>
    </div>
  );
};

export interface ProjectHeaderBadgeProps {
  readonly projectIndex: number;
  readonly totalCount?: number;
  readonly categoryShortUpper: string;
  readonly darkSurface?: boolean;
}

/**
 * Renders `01 / 24 · WEB DEVELOPMENT` project index badge.
 */
export const ProjectHeaderBadge: React.FC<ProjectHeaderBadgeProps> = ({
  projectIndex,
  totalCount,
  categoryShortUpper,
  darkSurface = false,
}) => {
  const padded = String(projectIndex + 1).padStart(2, "0");
  const totalPadded = totalCount ? String(totalCount).padStart(2, "0") : null;

  return (
    <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em]">
      <span className={darkSurface ? "font-semibold text-[#60A5FA]" : "font-semibold text-[#0A5FD7]"}>
        {totalPadded ? `${padded} / ${totalPadded}` : padded}
      </span>
      <span aria-hidden="true" className={darkSurface ? "text-slate-500" : "text-[#94A3B8]"}>
        ·
      </span>
      <span className={darkSurface ? "font-medium text-slate-200" : "font-medium text-[#06162C]"}>
        {categoryShortUpper}
      </span>
    </div>
  );
};

export interface ProjectDetailsFooterProps {
  readonly project: Project;
  readonly totalInSection: number;
  readonly onPrevious: () => void;
  readonly onNext: () => void;
  readonly darkSurface?: boolean;
}

export const ProjectDetailsFooter: React.FC<ProjectDetailsFooterProps> = ({
  project,
  totalInSection,
  onPrevious,
  onNext,
  darkSurface = false,
}) => {
  const borderClass = darkSurface ? "border-white/10" : "border-[#E2EAF4]";

  return (
    <div data-work-anim="meta-footer" className="flex flex-col will-change-transform">
      <p
        className={`font-sans text-[14.5px] sm:text-[15.5px] leading-[1.68] max-w-[68ch] ${
          darkSurface ? "text-slate-300" : "text-[#475569]"
        }`}
      >
        {project.summary}
      </p>

      {/* Case Study New-Tab Link + Scoped Prev/Next Controls */}
      <div
        className={`mt-5 pt-4 border-t ${borderClass} flex flex-wrap items-center justify-between gap-4`}
      >
        <Link
          href={`/work/${project.slug}`}
          target="_blank"
          rel="noopener noreferrer"
          className={`group/cs inline-flex items-center gap-2 font-sans text-[14.5px] font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A5FD7] rounded-xs ${
            darkSurface
              ? "text-[#60A5FA] hover:text-white"
              : "text-[#0A5FD7] hover:text-[#06162C]"
          }`}
        >
          <span
            className={`border-b pb-0.5 transition-colors ${
              darkSurface
                ? "border-[#60A5FA]/40 group-hover/cs:border-white"
                : "border-[#0A5FD7]/40 group-hover/cs:border-[#06162C]"
            }`}
          >
            {WORK_PAGE_CONTENT.archive.caseStudyLinkLabel}
          </span>
          <span
            aria-hidden="true"
            className="inline-block transition-transform duration-200 group-hover/cs:translate-x-0.5 group-hover/cs:-translate-y-0.5"
          >
            ↗
          </span>
        </Link>

        {totalInSection > 1 && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onPrevious}
              aria-label={`Previous project in ${project.category}`}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-sans text-[12.5px] font-medium border transition-all duration-200 active:scale-[0.98] cursor-pointer ${
                darkSurface
                  ? "bg-white/5 border-white/15 text-white hover:bg-white/15"
                  : "bg-white border-[#DCE5F2] text-[#06162C] hover:border-[#0A5FD7]/50 hover:text-[#0A5FD7]"
              }`}
            >
              <span aria-hidden="true">←</span>
              <span>Prev</span>
            </button>
            <button
              type="button"
              onClick={onNext}
              aria-label={`Next project in ${project.category}`}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-sans text-[12.5px] font-medium border transition-all duration-200 active:scale-[0.98] cursor-pointer ${
                darkSurface
                  ? "bg-white/5 border-white/15 text-white hover:bg-white/15"
                  : "bg-white border-[#DCE5F2] text-[#06162C] hover:border-[#0A5FD7]/50 hover:text-[#0A5FD7]"
              }`}
            >
              <span>Next</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export interface ProjectSelectorPillsProps {
  readonly projects: readonly Project[];
  readonly activeIndex: number;
  readonly onSelectIndex: (index: number) => void;
  readonly darkSurface?: boolean;
}

export const ProjectSelectorPills: React.FC<ProjectSelectorPillsProps> = ({
  projects,
  activeIndex,
  onSelectIndex,
  darkSurface = false,
}) => {
  const listRef = useRef<HTMLDivElement | null>(null);
  const pillRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Smoothly keep the selected project pill centered inside mobile horizontal scroll
  useEffect(() => {
    const container = listRef.current;
    const activePill = pillRefs.current[activeIndex];
    if (!container || !activePill) return;

    const targetLeft =
      activePill.offsetLeft -
      (container.clientWidth - activePill.offsetWidth) / 2;
    container.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: "smooth",
    });
  }, [activeIndex]);

  if (projects.length <= 1) return null;

  return (
    <div
      ref={listRef}
      role="tablist"
      aria-label="Select project in this discipline"
      className="mt-6 flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar"
    >
      {projects.map((p, idx) => {
        const isActive = idx === activeIndex;
        const num = String(idx + 1).padStart(2, "0");

        return (
          <button
            key={p.id}
            ref={(el) => {
              pillRefs.current[idx] = el;
            }}
            role="tab"
            type="button"
            aria-selected={isActive}
            onClick={() => onSelectIndex(idx)}
            className={`shrink-0 inline-flex items-center gap-2 rounded-lg px-3 py-1.5 font-sans text-[12.5px] border transition-all duration-200 cursor-pointer whitespace-nowrap ${
              darkSurface
                ? isActive
                  ? "bg-[#0A5FD7] text-white border-[#0A5FD7] font-medium"
                  : "bg-white/5 text-slate-300 border-white/10 hover:bg-white/10 hover:text-white"
                : isActive
                  ? "bg-[#06162C] text-white border-[#06162C] font-medium"
                  : "bg-white text-[#475569] border-[#DCE5F2] hover:border-[#0A5FD7]/45 hover:text-[#06162C]"
            }`}
          >
            <span
              className={`font-mono text-[10px] ${
                isActive
                  ? darkSurface
                    ? "text-white/90"
                    : "text-[#93C5FD]"
                  : "text-[#0A5FD7]"
              }`}
            >
              {num}
            </span>
            <span className="max-w-[180px] truncate">{p.title}</span>
          </button>
        );
      })}
    </div>
  );
};
