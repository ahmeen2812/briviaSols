"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Maximize2,
  X,
} from "lucide-react";
import {
  GOOGLE_ADS_RESULTS,
  GoogleAdsResultItem,
  META_ADS_RESULTS,
  WorkCategoryWithProjects,
} from "@/data/projects";
import { useIsomorphicLayoutEffect } from "@/components/shared/useIsomorphicLayoutEffect";
import {
  initDisciplineSectionAnimation,
  animateProjectSwitchIn,
} from "../animations/workAnimations";
import {
  DisciplineHeader,
  ProjectHeaderBadge,
  ProjectDetailsFooter,
  ProjectSelectorPills,
} from "./sharedSectionParts";

export interface DisciplineSectionProps {
  readonly category: WorkCategoryWithProjects;
}

/**
 * Attaches scoped scroll-reveal choreography (`data-work-anim` markers) and
 * crisp zero-delay interactive transitions inside a discipline section.
 */
function useDisciplineMotion(
  sectionRef: React.RefObject<HTMLElement | null>,
  categoryId: string,
  projectId: string,
  galleryOffset: number
) {
  const prevProjectIdRef = useRef<string | null>(null);
  const hasMountedRef = useRef(false);

  useIsomorphicLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const identifier = root.querySelector<HTMLElement>('[data-work-anim="identifier"]');
    const headingLines = Array.from(
      root.querySelectorAll<HTMLElement>('[data-work-anim="heading-line"]')
    );
    const description = root.querySelector<HTMLElement>('[data-work-anim="description"]');
    const primaryVisual = root.querySelector<HTMLElement>('[data-work-anim="primary-visual"]');
    const secondaryVisuals = Array.from(
      root.querySelectorAll<HTMLElement>('[data-work-anim="secondary-visual"]')
    );
    const metaFooter = root.querySelector<HTMLElement>('[data-work-anim="meta-footer"]');

    const ctx = initDisciplineSectionAnimation({
      section: root,
      identifier,
      headingLines,
      description,
      primaryVisual,
      secondaryVisuals,
      metaFooter,
    });

    return () => {
      ctx.revert();
    };
  }, [sectionRef, categoryId]);

  useIsomorphicLayoutEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      prevProjectIdRef.current = projectId;
      return;
    }

    const projectChanged = prevProjectIdRef.current !== projectId;
    prevProjectIdRef.current = projectId;

    const root = sectionRef.current;
    if (!root) return;

    const headerBadge = root.querySelector<HTMLElement>('[data-work-anim="project-badge"]');
    const title = root.querySelector<HTMLElement>('[data-work-anim="project-title"]');
    const mediaFrame = root.querySelector<HTMLElement>('[data-work-anim="primary-visual"]');
    const mediaImage = root.querySelector<HTMLElement>('[data-work-anim="media-image"]');
    const metaRow = root.querySelector<HTMLElement>('[data-work-anim="meta-footer"]');

    const tl = animateProjectSwitchIn({
      headerBadge,
      title,
      mediaFrame,
      mediaImage,
      metaRow,
      projectChanged,
    });

    return () => {
      tl.kill();
    };
  }, [sectionRef, projectId, galleryOffset]);
}

function useSectionSelection(category: WorkCategoryWithProjects) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [galleryOffset, setGalleryOffset] = useState(0);

  const projects = category.projects;
  const safeIndex = activeIndex < projects.length ? activeIndex : 0;
  const activeProject = projects[safeIndex];

  const handleSelectIndex = (idx: number) => {
    setActiveIndex(idx);
    setGalleryOffset(0);
  };

  const handlePrevious = () => {
    if (projects.length <= 1) return;
    setActiveIndex((safeIndex - 1 + projects.length) % projects.length);
    setGalleryOffset(0);
  };

  const handleNext = () => {
    if (projects.length <= 1) return;
    setActiveIndex((safeIndex + 1) % projects.length);
    setGalleryOffset(0);
  };

  return {
    projects,
    safeIndex,
    activeProject,
    galleryOffset,
    setGalleryOffset,
    handleSelectIndex,
    handlePrevious,
    handleNext,
  };
}

interface StandardDisciplineSectionProps extends DisciplineSectionProps {
  readonly categoryShortUpper: string;
  readonly isLast?: boolean;
  readonly stageContain?: boolean;
}

const StandardDisciplineSection: React.FC<StandardDisciplineSectionProps> = ({
  category,
  categoryShortUpper,
  isLast = false,
  stageContain = false,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [shouldPreloadAdjacent, setShouldPreloadAdjacent] = useState(false);

  const sel = useSectionSelection(category);
  const project = sel.activeProject;

  useDisciplineMotion(
    sectionRef,
    category.id,
    project?.id ?? "standby",
    sel.galleryOffset
  );

  // Start preloading adjacent project cover screens when section nears viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || category.projects.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShouldPreloadAdjacent(true);
          observer.disconnect();
        }
      },
      { rootMargin: "700px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [category.projects.length]);

  const stageGalleryItems = project ? project.caseStudy.galleryItems.slice(0, 4) : [];
  const activeStageOffset =
    stageGalleryItems.length > 0 ? sel.galleryOffset % stageGalleryItems.length : 0;

  const adjacentCovers =
    shouldPreloadAdjacent && sel.projects.length > 1
      ? [
          sel.projects[(sel.safeIndex + 1) % sel.projects.length]?.coverImage,
        ].filter(
          (src): src is string => Boolean(src) && src !== project?.coverImage
        )
      : [];

  return (
    <section
      id={`section-${category.id}`}
      ref={sectionRef}
      data-discipline-section={category.id}
      aria-labelledby={`heading-${category.id}`}
      className={`scroll-mt-36 lg:scroll-mt-28 py-12 sm:py-16 lg:py-20 ${
        isLast ? "" : "border-b border-[#DCE5F2]/80"
      }`}
    >
      <DisciplineHeader category={category} />

      {project ? (
        <div className="mt-8 sm:mt-10">
          <div data-work-anim="project-badge" className="will-change-transform">
            <ProjectHeaderBadge
              projectIndex={sel.safeIndex}
              totalCount={sel.projects.length}
              categoryShortUpper={categoryShortUpper}
            />
            <h3
              data-work-anim="project-title"
              className="mt-2 font-sans text-[24px] sm:text-[28px] lg:text-[32px] font-bold tracking-[-0.025em] text-[#06162C] will-change-transform"
            >
              {project.title}
            </h3>
          </div>

          <div
            data-work-anim="primary-visual"
            className="mt-5 relative w-full aspect-[16/9] overflow-hidden rounded-xl border border-[#CEDBE9] bg-white shadow-[0_24px_54px_-24px_rgba(6,22,44,0.18)] will-change-transform"
          >
            <Link
              href={`/work/${project.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open case study for ${project.title} in a new tab`}
              className="group/img block relative w-full h-full"
            >
              <div
                data-work-anim="media-image"
                className="relative w-full h-full will-change-transform"
              >
                {stageGalleryItems.map((item, idx) => {
                  const isActive = idx === activeStageOffset;
                  return (
                    <Image
                      key={item.src}
                      src={item.src}
                      alt={item.alt}
                      fill
                      unoptimized
                      loading={shouldPreloadAdjacent || idx === 0 ? "eager" : "lazy"}
                      sizes="(max-width: 1024px) 94vw, 960px"
                      aria-hidden={!isActive}
                      className={`${
                        stageContain ? "object-contain bg-[#F8FAFD]" : "object-cover object-top"
                      } transition-opacity duration-200 group-hover/img:scale-[1.015] ${
                        isActive
                          ? "opacity-100 z-10 transition-all duration-300"
                          : "opacity-0 z-0 pointer-events-none"
                      }`}
                    />
                  );
                })}
              </div>
            </Link>

            {adjacentCovers.length > 0 && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 opacity-0"
              >
                {adjacentCovers.map((src) => (
                  <Image
                    key={src}
                    src={src}
                    alt=""
                    fill
                    unoptimized
                    loading="eager"
                    sizes="(max-width: 1024px) 94vw, 960px"
                    className="object-cover object-top"
                  />
                ))}
              </div>
            )}
          </div>

          {/* Adaptive Supporting Thumbnail Strip (matches 2, 3, or 4 screenshots cleanly) */}
          {stageGalleryItems.length > 1 && (
            <div
              className={`mt-4 grid gap-3 ${
                stageGalleryItems.length === 2
                  ? "grid-cols-2 max-w-[540px]"
                  : stageGalleryItems.length === 3
                    ? "grid-cols-2 sm:grid-cols-3"
                    : "grid-cols-2 sm:grid-cols-4"
              }`}
            >
              {stageGalleryItems.map((item, idx) => {
                const isSelectedView = idx === activeStageOffset;
                return (
                  <button
                    key={item.src}
                    data-work-anim="secondary-visual"
                    type="button"
                    onClick={() => sel.setGalleryOffset(idx)}
                    aria-pressed={isSelectedView}
                    className={`group/thumb text-left rounded-lg border p-1.5 bg-white transition-all duration-200 cursor-pointer will-change-transform ${
                      isSelectedView
                        ? "border-[#0A5FD7] ring-1 ring-[#0A5FD7]/30"
                        : "border-[#DCE5F2] hover:border-[#0A5FD7]/45"
                    }`}
                  >
                    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[4px] bg-[#F8FAFD]">
                      <Image
                        src={item.src}
                        alt={item.alt}
                        fill
                        unoptimized
                        sizes="240px"
                        className={
                          stageContain ? "object-contain bg-[#F8FAFD]" : "object-cover object-top"
                        }
                      />
                    </div>
                    <span className="mt-1.5 block font-mono text-[10px] truncate text-[#475569]">
                      {String(idx + 1).padStart(2, "0")} · {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          <ProjectSelectorPills
            projects={sel.projects}
            activeIndex={sel.safeIndex}
            onSelectIndex={sel.handleSelectIndex}
          />

          <div className="mt-6">
            <ProjectDetailsFooter
              project={project}
              totalInSection={sel.projects.length}
              onPrevious={sel.handlePrevious}
              onNext={sel.handleNext}
            />
          </div>
        </div>
      ) : (
        <div
          data-work-anim="primary-visual"
          className="mt-8 rounded-xl border border-[#DCE5F2] bg-white/80 px-5 py-6 sm:px-7 sm:py-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 will-change-transform"
        >
          <div data-work-anim="meta-footer" className="max-w-[66ch] will-change-transform">
            <span className="inline-flex items-center rounded-full border border-[#DCE5F2] bg-[#F5F8FD] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#64748B]">
              Coming Soon · Listed Later
            </span>
            <p className="mt-3 font-sans text-[14.5px] leading-[1.65] text-[#475569]">
              {category.standbyNote}
            </p>
          </div>
          <Link
            href={category.serviceHref}
            className="shrink-0 inline-flex items-center gap-1.5 font-sans text-[13.5px] font-semibold text-[#0A5FD7] hover:text-[#06162C] transition-colors"
          >
            <span>Explore {category.shortLabel}</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      )}
    </section>
  );
};

/* ============================================================================
 * 02 / 03 — PAID PERFORMANCE RESULTS EXHIBITION (Next / Prev + Show All)
 * ============================================================================ */
interface AdResultsShowcaseSectionProps extends DisciplineSectionProps {
  readonly results: readonly GoogleAdsResultItem[];
  readonly badgeUpper: string;
  readonly archiveEyebrow: string;
  readonly archiveTitle: string;
}

const AdResultsShowcaseSection: React.FC<AdResultsShowcaseSectionProps> = ({
  category,
  results,
  badgeUpper,
  archiveEyebrow,
  archiveTitle,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const thumbStripRef = useRef<HTMLDivElement | null>(null);
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const [activeResultIdx, setActiveResultIdx] = useState(0);
  const [showAllResults, setShowAllResults] = useState(false);
  const [clientFilter, setClientFilter] = useState<string>("All");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const activeResult = results[activeResultIdx] ?? results[0];

  const clientFilters = useMemo(() => {
    const unique = Array.from(new Set(results.map((r) => r.client)));
    return ["All", ...unique];
  }, [results]);

  const filteredGridResults = useMemo(() => {
    if (clientFilter === "All") return results;
    return results.filter((r) => r.client === clientFilter);
  }, [results, clientFilter]);

  useDisciplineMotion(
    sectionRef,
    category.id,
    activeResult?.id ?? "gads",
    activeResultIdx
  );

  // Keep active filmstrip thumbnail scrolled into center smoothly
  useEffect(() => {
    const container = thumbStripRef.current;
    const thumb = thumbRefs.current[activeResultIdx];
    if (!container || !thumb) return;

    const targetLeft =
      thumb.offsetLeft - (container.clientWidth - thumb.offsetWidth) / 2;
    container.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: "smooth",
    });
  }, [activeResultIdx]);

  // Lightbox keyboard & scroll lock
  useEffect(() => {
    if (lightboxIdx === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIdx(null);
      } else if (e.key === "ArrowRight") {
        setLightboxIdx((curr) =>
          curr === null ? 0 : (curr + 1) % results.length
        );
      } else if (e.key === "ArrowLeft") {
        setLightboxIdx((curr) =>
          curr === null ? 0 : (curr - 1 + results.length) % results.length
        );
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [lightboxIdx, results.length]);

  const handlePrevResult = () => {
    setActiveResultIdx((curr) => (curr - 1 + results.length) % results.length);
  };

  const handleNextResult = () => {
    setActiveResultIdx((curr) => (curr + 1) % results.length);
  };

  const activeLightbox = lightboxIdx !== null ? results[lightboxIdx] : null;

  return (
    <section
      id={`section-${category.id}`}
      ref={sectionRef}
      data-discipline-section={category.id}
      aria-labelledby={`heading-${category.id}`}
      className="scroll-mt-36 lg:scroll-mt-28 py-12 sm:py-16 lg:py-20 border-b border-[#DCE5F2]/80"
    >
      <DisciplineHeader category={category} />

      <div className="mt-8 sm:mt-10">
        {/* Top Metadata + Counter + Show All Toggle */}
        <div
          data-work-anim="project-badge"
          className="flex flex-wrap items-end justify-between gap-4 will-change-transform"
        >
          <div>
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em]">
              <span className="font-semibold text-[#0A5FD7]">
                {String(activeResultIdx + 1).padStart(2, "0")} /{" "}
                {String(results.length).padStart(2, "0")}
              </span>
              <span aria-hidden="true" className="text-[#94A3B8]">
                ·
              </span>
              <span className="font-medium text-[#06162C]">
                {badgeUpper}
              </span>
              <span className="rounded-full border border-[#DCE5F2] bg-white px-2.5 py-0.5 text-[10px] font-semibold text-[#0A5FD7]">
                {activeResult.client}
              </span>
            </div>

            <h3
              data-work-anim="project-title"
              className="mt-2 font-sans text-[22px] sm:text-[26px] lg:text-[30px] font-bold tracking-[-0.025em] text-[#06162C] will-change-transform"
            >
              {activeResult.title}
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handlePrevResult}
              aria-label={`Previous ${category.shortLabel} result`}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE5F2] bg-white px-3.5 py-1.5 font-sans text-[12.5px] font-medium text-[#06162C] transition-colors hover:border-[#0A5FD7] hover:text-[#0A5FD7] cursor-pointer"
            >
              <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Prev</span>
            </button>

            <button
              type="button"
              onClick={handleNextResult}
              aria-label={`Next ${category.shortLabel} result`}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE5F2] bg-white px-3.5 py-1.5 font-sans text-[12.5px] font-medium text-[#06162C] transition-colors hover:border-[#0A5FD7] hover:text-[#0A5FD7] cursor-pointer"
            >
              <span>Next</span>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setShowAllResults((prev) => !prev)}
              aria-expanded={showAllResults}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 font-sans text-[12.5px] font-semibold border transition-colors cursor-pointer ${
                showAllResults
                  ? "bg-[#06162C] text-white border-[#06162C]"
                  : "bg-[#EEF4FD] text-[#0A5FD7] border-[#C9D6EA] hover:bg-[#0A5FD7] hover:text-white"
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {showAllResults
                  ? "Hide All Grid"
                  : `Show All (${results.length})`}
              </span>
            </button>
          </div>
        </div>

        {/* Adaptive Matte Stage Viewer (Displays Landscape & Portrait Results Uncropped) */}
        <div
          data-work-anim="primary-visual"
          className="mt-5 relative w-full aspect-[16/10] sm:aspect-[16/9] overflow-hidden rounded-xl border border-[#CEDBE9] bg-[#F5F7FB] shadow-[0_24px_54px_-24px_rgba(6,22,44,0.18)] will-change-transform"
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(activeResultIdx)}
            aria-label={`Inspect ${activeResult.title} full-screen`}
            className="group/stage relative block h-full w-full cursor-zoom-in p-2 sm:p-4"
          >
            <div
              data-work-anim="media-image"
              className="relative h-full w-full overflow-hidden rounded-lg bg-white will-change-transform"
            >
              <Image
                key={activeResult.src}
                src={activeResult.src}
                alt={activeResult.title}
                fill
                unoptimized
                loading="eager"
                sizes="(max-width: 1024px) 94vw, 960px"
                className="object-contain transition-transform duration-300 group-hover/stage:scale-[1.01]"
              />
            </div>

            <span className="pointer-events-none absolute right-5 bottom-5 inline-flex items-center gap-1.5 rounded-full border border-[#DCE5F2] bg-white/95 px-3 py-1 font-mono text-[10.5px] font-semibold text-[#06162C] shadow-xs">
              <Maximize2 className="h-3 w-3 text-[#0A5FD7]" aria-hidden="true" />
              <span>Full View</span>
            </span>
          </button>

          {/* On-Stage Quick Prev / Next Arrows */}
          <button
            type="button"
            onClick={handlePrevResult}
            aria-label="Previous campaign result"
            className="absolute left-3 top-1/2 -translate-y-1/2 z-10 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#CEDBE9] bg-white/95 text-[#06162C] shadow-sm transition-colors hover:border-[#0A5FD7] hover:text-[#0A5FD7]"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={handleNextResult}
            aria-label="Next campaign result"
            className="absolute right-3 top-1/2 -translate-y-1/2 z-10 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#CEDBE9] bg-white/95 text-[#06162C] shadow-sm transition-colors hover:border-[#0A5FD7] hover:text-[#0A5FD7]"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Active Result Metric Strip & Caption */}
        <div
          data-work-anim="meta-footer"
          className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-xl border border-[#DCE5F2] bg-white px-4 py-3.5"
        >
          <p className="font-sans text-[14px] leading-[1.6] text-[#475569] max-w-[68ch]">
            {activeResult.caption}
          </p>
          <span className="shrink-0 rounded-lg border border-[#C9D6EA] bg-[#EEF4FD] px-3 py-1.5 font-mono text-[11px] font-semibold text-[#0A5FD7]">
            {activeResult.metricHighlight}
          </span>
        </div>

        {/* Interactive Scrollable Filmstrip for All Captures */}
        <div
          ref={thumbStripRef}
          role="tablist"
          aria-label={`Browse all ${category.shortLabel} campaign result screenshots`}
          className="mt-4 flex items-center gap-2.5 overflow-x-auto pb-2 no-scrollbar"
        >
          {results.map((item, idx) => {
            const isSelected = idx === activeResultIdx;
            return (
              <button
                key={item.id}
                ref={(el) => {
                  thumbRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveResultIdx(idx)}
                className={`shrink-0 w-[132px] text-left rounded-lg border p-1.5 bg-white transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? "border-[#0A5FD7] ring-1 ring-[#0A5FD7]/35 shadow-xs"
                    : "border-[#DCE5F2] hover:border-[#0A5FD7]/45"
                }`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] bg-[#F5F7FB]">
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    unoptimized
                    sizes="132px"
                    className="object-contain"
                  />
                </div>
                <span className="mt-1.5 block font-mono text-[9.5px] font-semibold truncate text-[#06162C]">
                  {String(idx + 1).padStart(2, "0")} · {item.client}
                </span>
              </button>
            );
          })}
        </div>

        {/* Expanded "Show All (31)" Aligned Results Grid */}
        {showAllResults && (
          <div className="mt-7 rounded-2xl border border-[#DCE5F2] bg-white p-4 sm:p-6 shadow-[0_18px_45px_-26px_rgba(6,22,44,0.12)]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2EAF4] pb-4">
              <div>
                <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#0A5FD7]">
                  {archiveEyebrow}
                </p>
                <h4 className="mt-1 font-sans text-lg font-bold text-[#06162C]">
                  {archiveTitle} ({filteredGridResults.length})
                </h4>
              </div>

              {/* Client Filter Chips */}
              <div className="flex flex-wrap items-center gap-1.5">
                {clientFilters.map((client) => {
                  const isActive = client === clientFilter;
                  return (
                    <button
                      key={client}
                      type="button"
                      onClick={() => setClientFilter(client)}
                      className={`rounded-full px-3 py-1 font-mono text-[10.5px] font-semibold border transition-colors cursor-pointer ${
                        isActive
                          ? "bg-[#06162C] text-white border-[#06162C]"
                          : "bg-[#F8FAFD] text-[#475569] border-[#DCE5F2] hover:border-[#0A5FD7] hover:text-[#0A5FD7]"
                      }`}
                    >
                      {client}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredGridResults.map((item) => {
                const originalIndex = results.findIndex((r) => r.id === item.id);
                const isFocused = originalIndex === activeResultIdx;
                return (
                  <article
                    key={item.id}
                    className={`group flex flex-col overflow-hidden rounded-xl border bg-[#FAFBFD] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${
                      isFocused
                        ? "border-[#0A5FD7] ring-1 ring-[#0A5FD7]/30"
                        : "border-[#DCE5F2]"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        if (originalIndex >= 0) {
                          setActiveResultIdx(originalIndex);
                          setLightboxIdx(originalIndex);
                        }
                      }}
                      className="relative aspect-[16/10] w-full bg-white p-2 cursor-zoom-in border-b border-[#E2EAF4]"
                    >
                      <Image
                        src={item.src}
                        alt={item.title}
                        fill
                        unoptimized
                        sizes="(max-width: 768px) 92vw, 320px"
                        className="object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </button>
                    <div className="flex flex-1 flex-col justify-between p-3.5">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0A5FD7]">
                            {String(originalIndex + 1).padStart(2, "0")} ·{" "}
                            {item.client}
                          </span>
                        </div>
                        <h5 className="mt-1 font-sans text-[13.5px] font-bold leading-snug text-[#06162C]">
                          {item.title}
                        </h5>
                      </div>
                      <p className="mt-2 font-mono text-[10.5px] font-medium text-[#475569]">
                        {item.metricHighlight}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {/* Linked Campaign Case Studies */}
        {category.projects.length > 0 && (
          <div className="mt-7 pt-5 border-t border-[#E2EAF4]">
            <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#64748B]">
              Detailed Campaign Case Studies
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2.5">
              {category.projects.map((proj, idx) => (
                <Link
                  key={proj.id}
                  href={`/work/${proj.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#DCE5F2] bg-white px-3.5 py-2 font-sans text-[12.5px] font-semibold text-[#06162C] transition-colors hover:border-[#0A5FD7] hover:text-[#0A5FD7]"
                >
                  <span className="font-mono text-[10.5px] text-[#0A5FD7]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span>{proj.title}</span>
                  <span aria-hidden="true">↗</span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Full-Screen Google Ads Result Lightbox */}
      {activeLightbox &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeLightbox.title}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#06152C]/90 p-3 backdrop-blur-sm sm:p-6"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-[1160px] flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0B1B33] shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5 text-white">
                <div className="min-w-0">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#60A5FA]">
                    {String((lightboxIdx ?? 0) + 1).padStart(2, "0")} /{" "}
                    {String(results.length).padStart(2, "0")} ·{" "}
                    {activeLightbox.client}
                  </p>
                  <h4 className="truncate font-sans text-sm sm:text-base font-semibold">
                    {activeLightbox.title}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxIdx(null)}
                  aria-label="Close full-screen result preview"
                  className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white hover:bg-white/20"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="relative h-[68vh] min-h-[340px] w-full bg-[#061121] p-3 sm:p-5">
                <Image
                  src={activeLightbox.src}
                  alt={activeLightbox.title}
                  fill
                  unoptimized
                  sizes="95vw"
                  className="object-contain"
                />

                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx((curr) =>
                      curr === null
                        ? 0
                        : (curr - 1 + results.length) % results.length
                    )
                  }
                  aria-label="Previous result"
                  className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/60 text-white hover:bg-[#0A5FD7]"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx((curr) =>
                      curr === null ? 0 : (curr + 1) % results.length
                    )
                  }
                  aria-label="Next result"
                  className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/60 text-white hover:bg-[#0A5FD7]"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-t border-white/10 px-5 py-3 text-slate-300">
                <p className="font-sans text-xs sm:text-sm">
                  {activeLightbox.caption}
                </p>
                <span className="shrink-0 font-mono text-[11px] font-semibold text-[#60A5FA]">
                  {activeLightbox.metricHighlight}
                </span>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
};

/* ============================================================================
 * 01 — WEB DEVELOPMENT & CUSTOM SOFTWARE
 * ============================================================================ */
export const SectionWebDevelopment: React.FC<DisciplineSectionProps> = ({
  category,
}) => (
  <StandardDisciplineSection
    category={category}
    categoryShortUpper="WEB DEVELOPMENT"
  />
);

/* ============================================================================
 * 02 — GOOGLE ADS & PERFORMANCE MARKETING
 * ============================================================================ */
export const SectionGoogleAds: React.FC<DisciplineSectionProps> = ({
  category,
}) => (
  <AdResultsShowcaseSection
    category={category}
    results={GOOGLE_ADS_RESULTS}
    badgeUpper="GOOGLE ADS RESULTS"
    archiveEyebrow="Complete Campaign Evidence Archive"
    archiveTitle="All Google Ads Results"
  />
);

/* ============================================================================
 * 03 — META ADS & SOCIAL GROWTH
 * ============================================================================ */
export const SectionMetaAds: React.FC<DisciplineSectionProps> = ({
  category,
}) => (
  <AdResultsShowcaseSection
    category={category}
    results={META_ADS_RESULTS}
    badgeUpper="META ADS RESULTS"
    archiveEyebrow="Complete Social Campaign Evidence"
    archiveTitle="All Meta Ads Results"
  />
);

/* ============================================================================
 * 04 — AI & BUSINESS AUTOMATION
 * ============================================================================ */
export const SectionAiAutomation: React.FC<DisciplineSectionProps> = ({
  category,
}) => (
  <StandardDisciplineSection
    category={category}
    categoryShortUpper="AI & AUTOMATION"
  />
);

/* ============================================================================
 * 05 — CLOUD & TECHNOLOGY SOLUTIONS
 * ============================================================================ */
export const SectionCloudSolutions: React.FC<DisciplineSectionProps> = ({
  category,
}) => (
  <StandardDisciplineSection
    category={category}
    categoryShortUpper="CLOUD & TECHNOLOGY"
  />
);

/* ============================================================================
 * 06 — OFFICE ADD-IN DEVELOPMENT
 * ============================================================================ */
export const SectionOfficeAddins: React.FC<DisciplineSectionProps> = ({
  category,
}) => (
  <StandardDisciplineSection
    category={category}
    categoryShortUpper="OFFICE ADD-INS"
  />
);

/* ============================================================================
 * 07 — GOOGLE ADD-ONS DEVELOPMENT
 * ============================================================================ */
export const SectionGoogleAddons: React.FC<DisciplineSectionProps> = ({
  category,
}) => (
  <StandardDisciplineSection
    category={category}
    categoryShortUpper="GOOGLE ADD-ONS"
    stageContain
    isLast
  />
);
