# Work Page Hero Images

Place up to three Work Hero composition screenshots directly in this directory using these exact filenames:

1. `hero-primary.webp` — Main central-right featured project preview (16:9 landscape, recommended `1920x1080`).
2. `hero-secondary.webp` — Bottom-left overlapping preview (16:9 landscape, recommended `1600x900`).
3. `hero-tertiary.webp` — Upper-right overlapping preview (16:9 landscape, recommended `1600x900`).

While these files are absent, `src/app/work/page.tsx` automatically displays confirmed local fallback project imagery so zero broken images ever occur. Once custom `.webp` files are added here, the Work Hero switches to them automatically on next request/build.
