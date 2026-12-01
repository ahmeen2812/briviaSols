"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let pluginRegistered = false;

export function ensureGsapRegistered(): void {
  if (typeof window !== "undefined" && !pluginRegistered) {
    gsap.registerPlugin(ScrollTrigger);
    pluginRegistered = true;
  }
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export interface ProductsHeroAnimationElements {
  readonly section: HTMLElement;
  readonly kicker: HTMLElement | null;
  readonly watermarks: readonly HTMLElement[];
  readonly words: readonly HTMLElement[];
  readonly underline: HTMLElement | null;
  readonly description: HTMLElement | null;
  readonly ctaRow: HTMLElement | null;
  readonly divider: HTMLElement | null;
  readonly parallaxRings: readonly SVGElement[];
  readonly textSlideTracks: readonly SVGElement[];
}

export function initProductsHeroAnimation({
  section,
  kicker,
  watermarks,
  words,
  underline,
  description,
  ctaRow,
  divider,
  parallaxRings,
  textSlideTracks,
}: ProductsHeroAnimationElements): () => void {
  ensureGsapRegistered();

  if (prefersReducedMotion()) {
    const allTargets = [
      kicker,
      ...watermarks,
      ...words,
      underline,
      description,
      ctaRow,
      divider,
    ].filter((el): el is HTMLElement => Boolean(el));
    gsap.set(allTargets, {
      opacity: 1,
      y: 0,
      yPercent: 0,
      x: 0,
      scaleX: 1,
      clearProps: "transform",
    });
    return () => {};
  }

  const ctx = gsap.context(() => {
    const tl = gsap.timeline({
      defaults: { ease: "power3.out" },
      delay: 0.12,
    });

    if (watermarks.length > 0) {
      tl.fromTo(
        watermarks,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.85, stagger: 0.08, ease: "power2.out" },
        0
      );
    }

    if (kicker) {
      tl.fromTo(
        kicker,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.48 },
        0.04
      );
    }

    if (words.length > 0) {
      tl.fromTo(
        words,
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.82,
          stagger: 0.06,
          ease: "power3.out",
          clearProps: "transform",
        },
        0.08
      );
    }

    if (underline) {
      tl.fromTo(
        underline,
        { scaleX: 0, opacity: 0 },
        {
          scaleX: 1,
          opacity: 1,
          duration: 0.65,
          transformOrigin: "left center",
          ease: "power3.inOut",
        },
        0.5
      );
    }

    if (description) {
      tl.fromTo(
        description,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.7 },
        0.44
      );
    }

    if (ctaRow) {
      tl.fromTo(
        ctaRow,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.6 },
        0.52
      );
    }

    if (divider) {
      tl.fromTo(
        divider,
        { scaleX: 0, opacity: 0 },
        {
          scaleX: 1,
          opacity: 1,
          duration: 0.65,
          transformOrigin: "left center",
          ease: "power2.out",
        },
        0.6
      );
    }

    // 100% Scroll-driven background typography tracks (zero dummy idle loops)
    watermarks.forEach((track, idx) => {
      const direction = idx % 2 === 0 ? 1 : -1;
      gsap.fromTo(
        track,
        { xPercent: -3 * direction },
        {
          xPercent: 5 * direction,
          ease: "none",
          force3D: true,
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: 0.65,
          },
        }
      );
    });

    // Subtle scroll-driven architectural collinear line typography glide
    textSlideTracks.forEach((group, idx) => {
      const sign = idx % 2 === 0 ? -1 : 1;
      gsap.fromTo(
        group,
        { x: -16 * sign },
        {
          x: 68 * sign,
          ease: "none",
          force3D: true,
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: 0.65,
          },
        }
      );
    });

    // Subtle scroll-driven architectural ring depth shift & rotation
    parallaxRings.forEach((ring, idx) => {
      const dir = idx % 2 === 0 ? 1 : -1;
      gsap.fromTo(
        ring,
        { rotation: 0, y: 0 },
        {
          rotation: 18 * dir,
          y: 28 * dir,
          transformOrigin: "50% 50%",
          ease: "none",
          force3D: true,
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: 0.75,
          },
        }
      );
    });
  }, section);

  return () => ctx.revert();
}

export function initSectionRevealMotion(root: HTMLElement): () => void {
  ensureGsapRegistered();
  const elements = Array.from(
    root.querySelectorAll<HTMLElement>("[data-products-reveal]")
  );
  const cards = Array.from(
    root.querySelectorAll<HTMLElement>("[data-product-card]")
  );

  if (elements.length === 0 && cards.length === 0) return () => {};

  if (prefersReducedMotion()) {
    gsap.set([...elements, ...cards], {
      opacity: 1,
      y: 0,
      scale: 1,
      clearProps: "transform",
    });
    return () => {};
  }

  const ctx = gsap.context(() => {
    elements.forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          ease: "power3.out",
          force3D: true,
          clearProps: "transform,opacity,willChange",
          scrollTrigger: {
            trigger: el,
            start: "top 92%",
            fastScrollEnd: true,
            once: true,
          },
        }
      );
    });

    if (cards.length > 0) {
      gsap.set(cards, { opacity: 0, y: 26, scale: 0.985, force3D: true });
      ScrollTrigger.batch(cards, {
        start: "top 90%",
        once: true,
        onEnter: (batch) => {
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.72,
            stagger: 0.1,
            ease: "power3.out",
            force3D: true,
            clearProps: "transform,opacity,willChange",
          });
        },
      });
    }
  }, root);

  return () => ctx.revert();
}
