"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { WorkCategoryId, WorkCategoryWithProjects } from "@/data/projects";
import type { ResolvedWorkHeroMedia } from "@/lib/workMedia";
import { WorkAtmosphericBackdrop } from "./WorkAtmosphericBackdrop";
import { WorkHero } from "./WorkHero";
import { WorkCategoryRail } from "./WorkCategoryRail";
import {
  SectionWebDevelopment,
  SectionGoogleAds,
  SectionMetaAds,
  SectionAiAutomation,
  SectionCloudSolutions,
  SectionOfficeAddins,
  SectionGoogleAddons,
} from "./sections/WorkDisciplineSections";
import { WorkCtaBackdrop } from "./WorkCtaBackdrop";
import { Footer } from "@/components/footer";

export interface WorkPageClientProps {
  readonly heroMedia: ResolvedWorkHeroMedia;
  readonly categoriesWithProjects: readonly WorkCategoryWithProjects[];
}

export const WorkPageClient: React.FC<WorkPageClientProps> = ({
  heroMedia,
  categoriesWithProjects,
}) => {
  const [activeCategoryId, setActiveCategoryId] = useState<WorkCategoryId>(
    categoriesWithProjects[0]?.id ?? "web-development"
  );
  const manualNavLockUntilRef = useRef<number>(0);

  // Deterministic viewport-probe scroll spy (reliable on both mobile & desktop)
  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("[data-discipline-section]")
    );
    if (sections.length === 0) return;

    let rafId: number | null = null;

    const detectActiveSection = () => {
      rafId = null;

      if (Date.now() < manualNavLockUntilRef.current) return;

      const isMobile = window.innerWidth < 1024;
      // Probe line sits cleanly inside the upper-third showcase viewing zone
      const probeY = Math.max(
        isMobile ? 168 : 196,
        Math.round(window.innerHeight * 0.34)
      );

      // Clamp to last section ONLY when viewport is truly at bottom and last section has entered view
      const lastSection = sections[sections.length - 1];
      const nearBottom =
        Boolean(lastSection) &&
        lastSection.getBoundingClientRect().top < window.innerHeight * 0.85 &&
        window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 80;

      if (nearBottom) {
        const lastId = sections[sections.length - 1]?.getAttribute(
          "data-discipline-section"
        ) as WorkCategoryId | null;
        if (lastId) setActiveCategoryId(lastId);
        return;
      }

      let matchedId = sections[0].getAttribute(
        "data-discipline-section"
      ) as WorkCategoryId | null;

      for (const sec of sections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY - 30) {
          matchedId = sec.getAttribute(
            "data-discipline-section"
          ) as WorkCategoryId | null;
          break;
        }
        if (rect.top <= probeY) {
          matchedId = sec.getAttribute(
            "data-discipline-section"
          ) as WorkCategoryId | null;
        }
      }

      if (matchedId) {
        setActiveCategoryId((prev) => (prev === matchedId ? prev : matchedId));
      }
    };

    const scheduleDetect = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(detectActiveSection);
    };

    detectActiveSection();
    window.addEventListener("scroll", scheduleDetect, { passive: true });
    window.addEventListener("scrollend", detectActiveSection, { passive: true });
    window.addEventListener("resize", scheduleDetect, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleDetect);
      window.removeEventListener("scrollend", detectActiveSection);
      window.removeEventListener("resize", scheduleDetect);
    };
  }, []);

  // Refresh GSAP ScrollTrigger coordinates once fonts, images, or viewport sizes settle
  useEffect(() => {
    const refreshTriggers = () => ScrollTrigger.refresh();
    const timer = setTimeout(refreshTriggers, 260);

    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(refreshTriggers).catch(() => {});
    }

    let resizeTimer: ReturnType<typeof setTimeout>;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(refreshTriggers, 180);
    };

    window.addEventListener("load", refreshTriggers, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });

    return () => {
      clearTimeout(timer);
      clearTimeout(resizeTimer);
      window.removeEventListener("load", refreshTriggers);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const handleNavigateToCategory = useCallback((categoryId: WorkCategoryId) => {
    setActiveCategoryId(categoryId);
    manualNavLockUntilRef.current = Date.now() + 700;
    const el = document.getElementById(`section-${categoryId}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const byId = new Map(categoriesWithProjects.map((c) => [c.id, c]));

  const webDev = byId.get("web-development");
  const googleAds = byId.get("google-ads");
  const metaAds = byId.get("meta-ads");
  const aiAuto = byId.get("ai-business-automation");
  const cloudTech = byId.get("cloud-technology-solutions");
  const officeAddins = byId.get("office-addin-development");
  const googleAddons = byId.get("google-addons-development");

  return (
    <WorkAtmosphericBackdrop>
      {/* 1. Full-Viewport Editorial Work Hero (Self-Contained, Zero Next-Section Bleed) */}
      <WorkHero
        primaryImageSrc={heroMedia.primarySrc}
        primaryImageAlt={heroMedia.primaryAlt}
        secondaryImageSrc={heroMedia.secondarySrc}
        secondaryImageAlt={heroMedia.secondaryAlt}
        tertiaryImageSrc={heroMedia.tertiarySrc}
        tertiaryImageAlt={heroMedia.tertiaryAlt}
      />

      {/* 2–9. Selected Work Editorial Divider + Sticky 7-Category Navigation + Seven Standardized Sections */}
      <div
        id="work-disciplines"
        className="relative z-10 mx-auto w-full max-w-[1400px] px-4 sm:px-6 md:px-8 pt-8 sm:pt-12 lg:pt-14 pb-10 sm:pb-14"
      >
        {/* Next-Section Opener: Selected Work Label + Hairline + 7-Discipline Indicator */}
        <div className="mb-6 sm:mb-10 flex items-center gap-4">
          <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#64748B] shrink-0">
            Selected Work
          </span>
          <div className="h-px flex-1 bg-[#DCE5F2]" />
          <div
            aria-label="Work discipline progress"
            className="flex items-center gap-1.5 shrink-0"
          >
            {categoriesWithProjects.map((cat) => {
              const isActive = cat.id === activeCategoryId;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleNavigateToCategory(cat.id)}
                  aria-label={`Jump to ${cat.title}`}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "w-5 bg-[#0A5FD7]"
                      : "w-1.5 bg-[#CBD5E1] hover:bg-[#94A3B8]"
                  }`}
                />
              );
            })}
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-6 lg:gap-12 xl:gap-14 items-stretch">
          <WorkCategoryRail
            categories={categoriesWithProjects}
            activeCategoryId={activeCategoryId}
            onNavigateToCategory={handleNavigateToCategory}
          />

          <div className="min-w-0 flex-1">
            {webDev && <SectionWebDevelopment category={webDev} />}
            {googleAds && <SectionGoogleAds category={googleAds} />}
            {metaAds && <SectionMetaAds category={metaAds} />}
            {aiAuto && <SectionAiAutomation category={aiAuto} />}
            {cloudTech && <SectionCloudSolutions category={cloudTech} />}
            {officeAddins && <SectionOfficeAddins category={officeAddins} />}
            {googleAddons && <SectionGoogleAddons category={googleAddons} />}
          </div>
        </div>
      </div>

      {/* 10. Universal CTA with Matching Flowing Texture Backdrop */}
      <WorkCtaBackdrop />

      {/* 11. Universal Site Footer */}
      <Footer />
    </WorkAtmosphericBackdrop>
  );
};
