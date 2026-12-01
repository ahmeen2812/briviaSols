import fs from "fs";
import path from "path";
import { WORK_PAGE_CONTENT } from "@/data/projects";

export interface ResolvedWorkHeroMedia {
  readonly primarySrc: string;
  readonly primaryAlt: string;
  readonly secondarySrc: string;
  readonly secondaryAlt: string;
  readonly tertiarySrc: string;
  readonly tertiaryAlt: string;
}

/**
 * Resolves `/work/hero/hero-primary.webp`, `hero-secondary.webp`, and
 * `hero-tertiary.webp` when present on disk, falling back cleanly to verified
 * project assets so zero broken image links ever render prior to manual uploads.
 */
export function resolveWorkHeroMedia(): ResolvedWorkHeroMedia {
  const publicRoot = path.join(process.cwd(), "public");
  const primaryCustomRel = "/work/hero/hero-primary.webp";
  const secondaryCustomRel = "/work/hero/hero-secondary.webp";
  const tertiaryCustomRel = "/work/hero/hero-tertiary.webp";

  const hasCustomPrimary = fs.existsSync(
    path.join(publicRoot, primaryCustomRel.replace(/^\//, ""))
  );
  const hasCustomSecondary = fs.existsSync(
    path.join(publicRoot, secondaryCustomRel.replace(/^\//, ""))
  );
  const hasCustomTertiary = fs.existsSync(
    path.join(publicRoot, tertiaryCustomRel.replace(/^\//, ""))
  );

  return {
    primarySrc: hasCustomPrimary
      ? primaryCustomRel
      : WORK_PAGE_CONTENT.hero.fallbackPrimaryImage,
    primaryAlt: WORK_PAGE_CONTENT.hero.fallbackPrimaryAlt,
    secondarySrc: hasCustomSecondary
      ? secondaryCustomRel
      : WORK_PAGE_CONTENT.hero.fallbackSecondaryImage,
    secondaryAlt: WORK_PAGE_CONTENT.hero.fallbackSecondaryAlt,
    tertiarySrc: hasCustomTertiary
      ? tertiaryCustomRel
      : WORK_PAGE_CONTENT.hero.fallbackTertiaryImage,
    tertiaryAlt: WORK_PAGE_CONTENT.hero.fallbackTertiaryAlt,
  };
}
