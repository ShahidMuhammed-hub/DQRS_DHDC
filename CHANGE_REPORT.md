# DQRS — Remove Homepage “Areas of Study” Section

## Changed Files Only
1. `src/app/page.tsx` *(updated)*

## Exact Section Removed
- Removed the entire `{/* 4. Five Academic Disciplines */}` section (`<section id="academics">...</section>`) from `src/app/page.tsx`, including:
  - `FIVE ACADEMIC DISCIPLINES` eyebrow pill
  - `Areas of Study` heading and introductory paragraph
  - All five `ACADEMIC_DISCIPLINES` entries, numbers (`01`–`05`), category labels, descriptions, and divider lines
- Removed the now-unused `ACADEMIC_DISCIPLINES` import from `src/app/page.tsx` (preserving `ACADEMIC_DISCIPLINES` in `src/data/dqrs.ts` since it is actively used by `/about`).

## Section Transition & Preservation
- Adjusted `<section id="research">` (Scholarly Heritage) from `border-y border-slate-200/80` to `border-b border-slate-200/80` so it connects cleanly below `#institution` (`border-y border-slate-200/80`) with a single `1px` divider and no double-border seam or empty vertical gap.
- Preserved `#institution` / `#vision` (before) and `#research` / `#programmes` / `#leaders` / `#events` / `#contact` (after) unchanged.
- Left `/about`, `/events`, `/history`, `/gallery`, `/contact`, `src/data/dqrs.ts`, and all dependencies untouched.
- Note: Existing `/#academics` anchor links in the homepage `#about` CTA (`Explore Academics`), `Footer.tsx`, and `MOBILE_NAV_LINKS` were left untouched per strict scope and can be redirected to `/about` in a follow-up if desired.

## Verification & Build Results
- `npm run build` (Next.js 14.2.25): **PASS** (exit code `0`, 13/13 static pages generated, zero TypeScript/ESLint errors).
- Compiled `.next/server/app/index.html`: Verified `id="academics"`, `FIVE ACADEMIC DISCIPLINES`, `Areas of Study`, and all five discipline items are completely absent, while `#institution`, `#vision`, and `#research` (with single-border transition) are intact.
- Compiled `.next/server/app/about.html`: Verified `Five Academic Disciplines` remains intact on `/about`.
- Note: Live desktop/tablet/mobile browser rendering could not be visually captured in this sandbox due to Chromium's local URL policy block; please confirm the visual transition between `#institution` and `#research` locally via `npm run dev`.
