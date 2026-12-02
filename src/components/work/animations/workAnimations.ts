"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export interface WorkHeroAnimationTargets {
  section: HTMLElement;
  eyebrow: HTMLElement | null;
  headlineLines: HTMLElement[];
  blueAccentMask: HTMLElement | null;
  description: HTMLElement | null;
  exploreLink: HTMLElement | null;
  primaryMask: HTMLElement | null;
  primaryImg: HTMLElement | null;
  secondaryCard: HTMLElement | null;
  secondaryImg: HTMLElement | null;
  tertiaryCard?: HTMLElement | null;
  tertiaryImg?: HTMLElement | null;
  textSlideGroups?: (SVGElement | HTMLElement)[];
}

export function initWorkHeroAnimation(targets: WorkHeroAnimationTargets): gsap.Context {
  return gsap.context(() => {
    const reduced = prefersReducedMotion();

    const allHeroEls = [
      targets.eyebrow,
      ...targets.headlineLines,
      targets.blueAccentMask,
      targets.description,
      targets.exploreLink,
      targets.primaryMask,
      targets.primaryImg,
      targets.secondaryCard,
      targets.secondaryImg,
      targets.tertiaryCard,
      targets.tertiaryImg,
    ].filter(Boolean);

    if (reduced) {
      gsap.set(allHeroEls, {
        autoAlpha: 1,
        y: 0,
        yPercent: 0,
        scale: 1,
        clearProps: "transform,clipPath",
      });
      return;
    }

    const tl = gsap.timeline({
      defaults: { ease: "power3.out" },
      delay: 0.05,
    });

    if (targets.eyebrow) {
      tl.fromTo(
        targets.eyebrow,
        { autoAlpha: 0, y: 10 },
        { autoAlpha: 1, y: 0, duration: 0.48 },
        0
      );
    }

    if (targets.headlineLines.length > 0) {
      tl.fromTo(
        targets.headlineLines,
        { autoAlpha: 0, yPercent: 105 },
        {
          autoAlpha: 1,
          yPercent: 0,
          duration: 0.72,
          stagger: 0.08,
          ease: "power3.out",
        },
        0.06
      );
    }

    if (targets.blueAccentMask) {
      tl.fromTo(
        targets.blueAccentMask,
        { autoAlpha: 0, yPercent: 105 },
        {
          autoAlpha: 1,
          yPercent: 0,
          duration: 0.72,
          ease: "power3.out",
        },
        0.2
      );
    }

    if (targets.description) {
      tl.fromTo(
        targets.description,
        { autoAlpha: 0, y: 14 },
        { autoAlpha: 1, y: 0, duration: 0.58 },
        0.3
      );
    }

    if (targets.exploreLink) {
      tl.fromTo(
        targets.exploreLink,
        { autoAlpha: 0, y: 10 },
        { autoAlpha: 1, y: 0, duration: 0.5 },
        0.4
      );
    }

    if (targets.primaryMask) {
      tl.fromTo(
        targets.primaryMask,
        { autoAlpha: 0, y: 28, scale: 0.96 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.92,
          ease: "power3.out",
          force3D: true,
          clearProps: "transform",
        },
        0.1
      );
    }

    if (targets.primaryImg) {
      tl.fromTo(
        targets.primaryImg,
        { scale: 1.05 },
        { scale: 1, duration: 1.05, ease: "power2.out", force3D: true, clearProps: "transform" },
        0.12
      );
    }

    if (targets.tertiaryCard) {
      tl.fromTo(
        targets.tertiaryCard,
        { autoAlpha: 0, x: 18, y: -18, scale: 0.94 },
        {
          autoAlpha: 1,
          x: 0,
          y: 0,
          scale: 1,
          duration: 0.85,
          ease: "power3.out",
          force3D: true,
          clearProps: "transform",
        },
        0.28
      );
    }

    if (targets.secondaryCard) {
      tl.fromTo(
        targets.secondaryCard,
        { autoAlpha: 0, x: -18, y: 22, scale: 0.94 },
        {
          autoAlpha: 1,
          x: 0,
          y: 0,
          scale: 1,
          duration: 0.85,
          ease: "power3.out",
          force3D: true,
          clearProps: "transform",
        },
        0.38
      );
    }

    // Smooth collinear scroll-driven text slide along Hero diagonal lines (desktop & mobile)
    const heroTextScroll = {
      trigger: targets.section,
      start: "top top",
      end: "bottom top",
      scrub: 0.2,
      invalidateOnRefresh: true,
    };

    (targets.textSlideGroups ?? []).forEach((groupEl) => {
      const mode = groupEl.getAttribute("data-hero-text-slide");

      if (mode === "desk-upper") {
        // M -240 202 L 1680 96 -> slope = -106 / 1920
        const dx = 160;
        gsap.fromTo(
          groupEl,
          { x: 0, y: 0 },
          { x: dx, y: dx * (-106 / 1920), ease: "none", force3D: true, scrollTrigger: heroTextScroll }
        );
      } else if (mode === "desk-lower") {
        // M -240 648 L 1780 888 -> slope = +240 / 2020
        const dx = -150;
        gsap.fromTo(
          groupEl,
          { x: 0, y: 0 },
          { x: dx, y: dx * (240 / 2020), ease: "none", force3D: true, scrollTrigger: heroTextScroll }
        );
      } else if (mode === "desk-right") {
        // M -280 1105 L 1720 455 -> slope = -650 / 2000
        const dx = 130;
        gsap.fromTo(
          groupEl,
          { x: 0, y: 0 },
          { x: dx, y: dx * (-650 / 2000), ease: "none", force3D: true, scrollTrigger: heroTextScroll }
        );
      } else if (mode === "mob-top") {
        // M -110 170 L 500 120 -> slope = -50 / 610
        const dx = 70;
        gsap.fromTo(
          groupEl,
          { x: 0, y: 0 },
          { x: dx, y: dx * (-50 / 610), ease: "none", force3D: true, scrollTrigger: heroTextScroll }
        );
      } else if (mode === "mob-mid") {
        // M -110 478 L 500 524 -> slope = +46 / 610
        const dx = -70;
        gsap.fromTo(
          groupEl,
          { x: 0, y: 0 },
          { x: dx, y: dx * (46 / 610), ease: "none", force3D: true, scrollTrigger: heroTextScroll }
        );
      } else if (mode === "mob-bot") {
        // M -110 792 L 500 742 -> slope = -50 / 610
        const dx = 70;
        gsap.fromTo(
          groupEl,
          { x: 0, y: 0 },
          { x: dx, y: dx * (-50 / 610), ease: "none", force3D: true, scrollTrigger: heroTextScroll }
        );
      }
    });

    // Gentle GPU parallax across hero visual layers on desktop only
    if (typeof window !== "undefined" && window.innerWidth >= 1024) {
      const heroScroll = {
        trigger: targets.section,
        start: "top top",
        end: "bottom top",
        scrub: 0.35,
      };
      if (targets.primaryMask) {
        gsap.to(targets.primaryMask, {
          y: -16,
          ease: "none",
          force3D: true,
          scrollTrigger: heroScroll,
        });
      }
      if (targets.secondaryCard) {
        gsap.to(targets.secondaryCard, {
          y: -28,
          ease: "none",
          force3D: true,
          scrollTrigger: heroScroll,
        });
      }
      if (targets.tertiaryCard) {
        gsap.to(targets.tertiaryCard, {
          y: -32,
          ease: "none",
          force3D: true,
          scrollTrigger: heroScroll,
        });
      }
    }
  }, targets.section);
}

export interface DisciplineSectionTargets {
  section: HTMLElement;
  identifier: HTMLElement | null;
  headingLines: HTMLElement[];
  description: HTMLElement | null;
  primaryVisual: HTMLElement | null;
  secondaryVisuals: HTMLElement[];
  metaFooter: HTMLElement | null;
}

/**
 * Lightweight GPU-only section entrance (no clipPath mask recomposition).
 */
export function initDisciplineSectionAnimation(
  targets: DisciplineSectionTargets
): gsap.Context {
  return gsap.context(() => {
    const reduced = prefersReducedMotion();

    if (reduced) {
      const els = [
        targets.identifier,
        ...targets.headingLines,
        targets.description,
        targets.primaryVisual,
        ...targets.secondaryVisuals,
        targets.metaFooter,
      ].filter(Boolean);
      gsap.set(els, {
        autoAlpha: 1,
        y: 0,
        yPercent: 0,
        clearProps: "transform",
      });
      return;
    }

    const isMobile = typeof window !== "undefined" && window.innerWidth < 768;

    const tl = gsap.timeline({
      defaults: { ease: "power3.out" },
      scrollTrigger: {
        trigger: targets.section,
        start: isMobile ? "top 88%" : "top 82%",
        toggleActions: "play none none reverse",
        invalidateOnRefresh: true,
      },
    });

    if (targets.identifier) {
      tl.fromTo(
        targets.identifier,
        { autoAlpha: 0, y: 8 },
        { autoAlpha: 1, y: 0, duration: 0.4 },
        0
      );
    }

    if (targets.headingLines.length > 0) {
      tl.fromTo(
        targets.headingLines,
        { autoAlpha: 0, yPercent: 100 },
        { autoAlpha: 1, yPercent: 0, duration: 0.56, stagger: 0.06 },
        0.04
      );
    }

    if (targets.description) {
      tl.fromTo(
        targets.description,
        { autoAlpha: 0, y: 10 },
        { autoAlpha: 1, y: 0, duration: 0.48 },
        0.12
      );
    }

    if (targets.primaryVisual) {
      tl.fromTo(
        targets.primaryVisual,
        { autoAlpha: 0, y: 14 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.58,
          ease: "power3.out",
          clearProps: "transform",
        },
        0.16
      );
    }

    if (targets.secondaryVisuals.length > 0) {
      tl.fromTo(
        targets.secondaryVisuals,
        { autoAlpha: 0, y: 10 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.44,
          stagger: 0.04,
          clearProps: "transform",
        },
        0.24
      );
    }

    if (targets.metaFooter) {
      tl.fromTo(
        targets.metaFooter,
        { autoAlpha: 0, y: 8 },
        { autoAlpha: 1, y: 0, duration: 0.42, clearProps: "transform" },
        0.3
      );
    }
  }, targets.section);
}

export interface ProjectSwitchTargets {
  headerBadge: HTMLElement | null;
  title: HTMLElement | null;
  mediaFrame: HTMLElement | null;
  mediaImage: HTMLElement | null;
  metaRow: HTMLElement | null;
  projectChanged?: boolean;
}

/**
 * Lightweight, zero-delay micro-transition on interactive project / screen clicks.
 */
export function animateProjectSwitchIn(
  targets: ProjectSwitchTargets
): gsap.core.Timeline {
  const textEls = [
    targets.headerBadge,
    targets.title,
    targets.metaRow,
  ].filter((el): el is HTMLElement => Boolean(el));

  if (prefersReducedMotion()) {
    gsap.set([targets.mediaFrame, targets.mediaImage, ...textEls].filter(Boolean), {
      autoAlpha: 1,
      y: 0,
      scale: 1,
      clearProps: "transform",
    });
    return gsap.timeline();
  }

  const tl = gsap.timeline({ defaults: { ease: "power2.out", overwrite: "auto" } });

  if (targets.mediaImage) {
    tl.fromTo(
      targets.mediaImage,
      { scale: 1.008 },
      { scale: 1, duration: 0.22, ease: "power2.out", clearProps: "transform" },
      0
    );
  }

  if (targets.projectChanged && textEls.length > 0) {
    tl.fromTo(
      textEls,
      { autoAlpha: 0.65, y: 4 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.2,
        stagger: 0.02,
        clearProps: "transform",
      },
      0
    );
  }

  return tl;
}

export interface WorkCtaBackdropTargets {
  wrapper: HTMLElement;
  textSlideGroups?: (SVGElement | HTMLElement)[];
}

/**
 * Minimal, zero-lag collinear scroll glide for CTA background text along static lines.
 */
export function initWorkCtaBackdropAnimation(
  targets: WorkCtaBackdropTargets
): gsap.Context {
  return gsap.context(() => {
    if (prefersReducedMotion()) return;

    const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
    const ctaScroll = {
      trigger: targets.wrapper,
      start: "top 96%",
      end: "bottom bottom",
      scrub: 0.2,
      invalidateOnRefresh: true,
    };

    (targets.textSlideGroups ?? []).forEach((groupEl) => {
      const mode = groupEl.getAttribute("data-cta-text-slide");
      const dist = isMobile ? 55 : 110;

      if (mode === "top") {
        // Slope of `M -220 128 L 1660 166` = +38 / 1880
        const slope = 38 / 1880;
        gsap.fromTo(
          groupEl,
          { x: -dist * 0.5, y: -dist * 0.5 * slope },
          {
            x: dist * 0.5,
            y: dist * 0.5 * slope,
            ease: "none",
            force3D: true,
            scrollTrigger: ctaScroll,
          }
        );
      } else if (mode === "bottom" && !isMobile) {
        // Slope of `M -220 416 L 1660 368` = -48 / 1880
        const slope = -48 / 1880;
        gsap.fromTo(
          groupEl,
          { x: dist * 0.5, y: dist * 0.5 * slope },
          {
            x: -dist * 0.5,
            y: -dist * 0.5 * slope,
            ease: "none",
            force3D: true,
            scrollTrigger: ctaScroll,
          }
        );
      }
    });
  }, targets.wrapper);
}

export interface CaseStudyEntranceTargets {
  container: HTMLElement;
  heroItems: HTMLElement[];
  heroMedia: HTMLElement | null;
  galleryItems: HTMLElement[];
}

export function initCaseStudyEntrance(
  targets: CaseStudyEntranceTargets
): gsap.Context {
  return gsap.context(() => {
    const reduced = prefersReducedMotion();
    const allEls = [
      ...targets.heroItems,
      targets.heroMedia,
      ...targets.galleryItems,
    ].filter(Boolean);

    if (reduced) {
      gsap.set(allEls, {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        clearProps: "transform",
      });
      return;
    }

    const tl = gsap.timeline({
      defaults: { ease: "power3.out" },
      delay: 0.06,
    });

    if (targets.heroItems.length > 0) {
      tl.fromTo(
        targets.heroItems,
        { autoAlpha: 0, y: 16 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.62,
          stagger: 0.07,
          clearProps: "transform",
        },
        0
      );
    }

    if (targets.heroMedia) {
      tl.fromTo(
        targets.heroMedia,
        { autoAlpha: 0, y: 18 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.72,
          ease: "power3.out",
          clearProps: "transform",
        },
        0.16
      );
    }

    if (targets.galleryItems.length > 0) {
      targets.galleryItems.forEach((item) => {
        gsap.fromTo(
          item,
          { autoAlpha: 0, y: 18 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.6,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: item,
              start: "top 86%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }
  }, targets.container);
}
