# Brivia Solutions — Digital Products Asset & Content Guide

Welcome to the permanent **Digital Products** content management directory (`public/products/`).
This guide is written so anyone on the Brivia team can add, edit, or replace products **without writing code or redesigning the page**.

---

## 1. Where Product Files Are Stored

Products are organised inside five category folders inside `public/products/`:

| Folder | Category Display Name |
| --- | --- |
| `01-saas-platforms/` | SaaS Platforms |
| `02-subscription-products/` | Subscription Products |
| `03-digital-tools/` | Digital Tools |
| `04-digital-downloads/` | Digital Downloads |
| `05-other-digital-products/` | Other Digital Products |

Each category folder contains:
- **`_template/`** — A clean starter template you can copy whenever adding a new product.
- **Individual Product Folders** — One dedicated folder per product (for example, `demo-atlas-workspace/`).

---

## 2. Where Product Photographs, Screenshots & Icons Go

Inside every individual product folder (for example `public/products/01-saas-platforms/my-product/`), all visuals belong inside its own `images/` subfolder using these exact filenames:

| Filename | Recommended Size | Purpose |
| --- | --- | --- |
| `cover.webp` | `1600 × 1200` (4:3) | Main catalogue card preview image |
| `icon.svg` | Vector SVG | Crisp product mark / identity icon |
| `screen-01.webp` | `1600 × 1000` (16:10) | Primary product interface view (also shown in 3D Hero & Featured Stage) |
| `screen-02.webp` | `1600 × 1000` (16:10) | Secondary interface view shown in the detail viewer |
| `screen-03.webp` | `1600 × 1000` (16:10) | Third interface view shown in the detail viewer |
| `mobile.webp` | `900 × 1600` (9:16) | Mobile app / responsive screen preview |

Optional extra gallery files can also be added inside `images/` (`gallery-01.webp`, `gallery-02.webp`, `feature-01.webp`, etc.) and referenced inside `"screenshots"` in `product.json`.

**Tips:**
- Prefer `.webp` for software screenshots and photographs, and `.svg` for icons.
- Never put all products into one shared images folder; keep each product's media inside its own `images/` directory.

---

## 3. Where Product Information Is Stored (`product.json`)

Every product has its own editable `product.json` file alongside its `images/` folder:

```
public/products/01-saas-platforms/my-product/
├── product.json
└── images/
    ├── cover.webp
    ├── icon.svg
    ├── screen-01.webp
    ├── screen-02.webp
    ├── screen-03.webp
    └── mobile.webp
```

---

## 4. How to Add a New Product (Step by Step)

1. Open the matching category folder under `public/products/` (for example `01-saas-platforms/`).
2. **Copy** the `_template` folder and **rename** the copy using lowercase words with hyphens (for example `brivya-pulse`).
3. Paste your real product images inside `brivya-pulse/images/`, overwriting `cover.webp`, `icon.svg`, `screen-01.webp`, `screen-02.webp`, `screen-03.webp`, and `mobile.webp`.
4. Open `brivya-pulse/product.json` in any text editor and update:
   - `"id"`: `"brivya-pulse"` (must match the folder name)
   - `"name"`: `"Brivya Pulse"`
   - `"category"`: Make sure it matches the folder (`"saas-platforms"`, `"subscription-products"`, `"digital-tools"`, `"digital-downloads"`, or `"other-digital-products"`)
   - `"eyebrow"`: Short top label (for example `"SAAS PLATFORM"`)
   - `"tagline"`: One-line value proposition
   - `"description"`: Clear explanation of what the product does
   - `"audience"`: Primary intended users / use case
   - `"features"`: List 3–5 concrete product capabilities
   - `"media"`: Update folder names in the image paths (`"/products/01-saas-platforms/brivya-pulse/images/..."`)
   - `"links"`: Add verified `"website"`, `"demo"`, or `"purchase"` URLs (leave as `null` if unavailable)
   - `"pricing"`: Enter real pricing text only when finalized (otherwise leave as `null`)

---

## 5. Product Statuses (`demo`, `draft`, `published`, `coming-soon`)

- **`"published"`**: Live product — appears cleanly in the collection and catalogue without demo badges. Set `"isDemo": false` and `"visibleOnSite": true`.
- **`"coming-soon"`**: Announced product — appears with a **Coming Soon** status badge.
- **`"demo"`**: Temporary demonstration placeholder — displays a clear **DEMO / SAMPLE PRODUCT** notice.
- **`"draft"`**: Work in progress — completely hidden from the public website until you change status.

---

## 6. How to Feature a Product in the Top Exhibition Stage

Set `"featured": true` inside up to three `product.json` files. Those featured products automatically appear in **Section 03 — Featured Product Stories** and showcase screens in the 3D opening exhibition.

---

## 7. How to Replace or Remove the Five Temporary Demo Products

When you are ready to launch official Brivia products:
- **Option A (Replace in place):** Overwrite the files in `demo-atlas-workspace/images/` with real images, rename or copy the folder, set `"status": "published"`, set `"isDemo": false`, and replace the demo text in `product.json`.
- **Option B (Hide or remove):** Either set `"status": "draft"` (or `"visibleOnSite": false`) inside the demo `product.json`, or delete the `demo-*` folder once your official product folders are ready.

No changes to React components or page layouts are required—refreshing or rebuilding the site loads your updated `product.json` catalog automatically.
