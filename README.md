# A Square Quality Labs — Website

Next.js 14 (App Router) · TypeScript · Tailwind CSS · Three.js (hero only) · Framer Motion.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

Copy `.env.example` to `.env.local` and fill in values as needed.

## Structure

```
content/                  JSON content (swap for a backend/CMS later)
  solutions.json          Solution modules
  services.json           Engineering service templates
  training.json           Training categories and programs
  engagement.json         Engagement models
  glossary.json           Testing terminology
  resource-categories.json
  learning-paths.json
  resources/*.json        Knowledge Hub articles (one file per article)
src/
  app/                    Routes (one folder per page) + /api/contact
  components/             layout (Sidebar, Footer), hero (3D), sections, resources, contact, ui
  lib/                    data.ts (JSON access), content.ts (article loader), navigation, types
```

## Adding content

- **Article / case study / roadmap**: add `content/resources/<slug>.json` following `src/lib/types.ts#Article`.
  - `type`: `concept` | `tutorial` | `illustrative` | `case-study` (use `case-study` only for real, approved engagements).
  - `status`: `draft` hides it in production (`SHOW_DRAFTS=true` to preview).
  - `related`: slugs of related articles; the loader fills gaps by category and tags.
- **Training program**: add an object to a category's `programs` in `content/training.json`. Duration, pricing, and certification are intentionally not modelled yet.
- **Service / solution**: add an entry to the JSON file; pages and navigation update automatically.

To move to a backend, replace the exports in `src/lib/data.ts` and the loader in `src/lib/content.ts` with API calls; page components do not need to change.

## Contact form

`POST /api/contact` validates input server-side. If `CONTACT_WEBHOOK_URL` is not set it returns `503 integration_required`, and the UI tells the visitor the message was **not** sent and shows the email address. It never shows a success state unless the webhook accepted the submission.

## Accessibility & performance

- Three.js is code-split and loaded only on desktop with motion allowed; mobile, low-memory devices, and `prefers-reduced-motion` get a static SVG.
- The render loop pauses when the hero is off-screen or the tab is hidden.
- Skip link, keyboard-operable sidebar groups, ARIA tabs, visible focus rings.
