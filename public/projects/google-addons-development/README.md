# Google Add-ons Development

- **Category ID:** `google-addons-development`
- **Website Folder Path:** `/projects/google-addons-development/`
- **Expected Assets:** Google Docs, Sheets, Slides, Drive, Forms, and Gmail Workspace add-on sidebars, Apps Script automation dialogs, and Workspace UI captures.
- **Recommended Image Formats:** `.webp` (preferred) or `.png` at `1920x1080` (16:9) or `1600x1000` (or `4:5` / `1:1` for Meta Ads creatives).
- **Recommended Naming Convention:**
  - `01-project-slug-cover.webp`
  - `02-project-slug-detail.webp`
  - `03-project-slug-workflow.webp`

## Registering a New Project

Add a new object in `src/data/projects.ts` with `categoryId: "google-addons-development"`, unique `id` and `slug`, `coverImage: "/projects/google-addons-development/01-project-slug-cover.webp"`, `gallery` paths, and `status: "published"`.
