# Office Add-in Development

- **Category ID:** `office-addin-development`
- **Website Folder Path:** `/projects/office-addin-development/`
- **Expected Assets:** Microsoft Word, Excel, PowerPoint, Outlook, and Teams add-in task panes, ribbon integrations, and enterprise Office 365 UI captures.
- **Recommended Image Formats:** `.webp` (preferred) or `.png` at `1920x1080` (16:9) or `1600x1000` (or `4:5` / `1:1` for Meta Ads creatives).
- **Recommended Naming Convention:**
  - `01-project-slug-cover.webp`
  - `02-project-slug-detail.webp`
  - `03-project-slug-workflow.webp`

## Registering a New Project

Add a new object in `src/data/projects.ts` with `categoryId: "office-addin-development"`, unique `id` and `slug`, `coverImage: "/projects/office-addin-development/01-project-slug-cover.webp"`, `gallery` paths, and `status: "published"`.
