import gsap from "gsap";

export interface ContactDockElements {
  rail: HTMLElement | null;
  panel: HTMLElement | null;
  items: (HTMLElement | null)[];
  footer: HTMLElement | null;
}

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Sets initial closed GPU transform state once on mount (outside React's render style prop)
 * and plays a subtle entrance slide for the right-edge icon blade.
 */
export function initContactDockSetup(
  rail: HTMLElement | null,
  panel: HTMLElement | null
): gsap.core.Tween | null {
  if (panel) {
    gsap.set(panel, {
      autoAlpha: 0,
      x: 44,
      scaleX: 0.94,
      transformOrigin: "right center",
      pointerEvents: "none",
    });
  }

  if (!rail) return null;

  if (prefersReducedMotion()) {
    gsap.set(rail, { autoAlpha: 1, x: 0, scale: 1, pointerEvents: "auto" });
    return null;
  }

  return gsap.fromTo(
    rail,
    { autoAlpha: 0, x: 24 },
    {
      autoAlpha: 1,
      x: 0,
      duration: 0.55,
      delay: 0.2,
      ease: "expo.out",
      force3D: true,
      pointerEvents: "auto",
      clearProps: "willChange",
    }
  );
}

/**
 * Choreographs the outward right-edge reveal when opening or closing the Contact Dock.
 * Strictly GPU transform + opacity with zero pointer-event gap between rail and panel.
 */
export function animateContactDockState(
  elements: ContactDockElements,
  isOpen: boolean
): gsap.core.Timeline | null {
  const { rail, panel, items, footer } = elements;
  if (!panel) return null;

  const validItems = items.filter(
    (el): el is HTMLElement => el !== null && el.isConnected
  );
  const cascadeTargets = [...validItems, footer].filter(
    (el): el is HTMLElement => el !== null && el.isConnected
  );

  gsap.killTweensOf([rail, panel, ...cascadeTargets].filter(Boolean));

  if (prefersReducedMotion()) {
    if (isOpen) {
      if (rail) gsap.set(rail, { autoAlpha: 0, pointerEvents: "none" });
      gsap.set(panel, { autoAlpha: 1, x: 0, scaleX: 1, pointerEvents: "auto" });
      if (cascadeTargets.length) {
        gsap.set(cascadeTargets, { autoAlpha: 1, x: 0, y: 0 });
      }
    } else {
      gsap.set(panel, { autoAlpha: 0, x: 44, scaleX: 0.94, pointerEvents: "none" });
      if (rail) gsap.set(rail, { autoAlpha: 1, x: 0, scale: 1, pointerEvents: "auto" });
    }
    return null;
  }

  const tl = gsap.timeline({ defaults: { force3D: true } });

  if (isOpen) {
    gsap.set(panel, { pointerEvents: "auto" });

    tl.to(
      panel,
      {
        autoAlpha: 1,
        x: 0,
        scaleX: 1,
        duration: 0.42,
        ease: "expo.out",
        transformOrigin: "right center",
      },
      0
    );

    if (rail) {
      tl.to(
        rail,
        {
          autoAlpha: 0,
          x: 10,
          scale: 0.95,
          duration: 0.16,
          ease: "power2.out",
          onComplete: () => {
            gsap.set(rail, { pointerEvents: "none" });
          },
        },
        0.04
      );
    }

    if (validItems.length > 0) {
      tl.fromTo(
        validItems,
        { autoAlpha: 0, x: 22 },
        {
          autoAlpha: 1,
          x: 0,
          duration: 0.32,
          stagger: 0.05,
          ease: "power3.out",
        },
        0.06
      );
    }

    if (footer && footer.isConnected) {
      tl.fromTo(
        footer,
        { autoAlpha: 0, y: 8 },
        { autoAlpha: 1, y: 0, duration: 0.28, ease: "power2.out" },
        0.16
      );
    }
  } else {
    gsap.set(panel, { pointerEvents: "none" });

    tl.to(
      panel,
      {
        autoAlpha: 0,
        x: 44,
        scaleX: 0.94,
        duration: 0.24,
        ease: "power3.inOut",
        transformOrigin: "right center",
      },
      0
    );

    if (rail) {
      tl.fromTo(
        rail,
        { x: 14, scale: 0.94, autoAlpha: 0 },
        {
          x: 0,
          scale: 1,
          autoAlpha: 1,
          duration: 0.26,
          ease: "expo.out",
          pointerEvents: "auto",
        },
        0.07
      );
    }
  }

  return tl;
}
