# DQRS Official Website — Next.js App Router Production Build

Official website for the **Department of Qur’an and Related Sciences (DQRS)** at **Darul Hidaya Da’wa College (DHDC), Manoor, Edappal, Kerala, India** (affiliated with Darul Huda Islamic University, Chemmad).

Built from scratch in a clean Next.js App Router + TypeScript + Tailwind CSS architecture, adopting the editorial design language, color/typography system, alternating light/dark visual rhythm, and interaction patterns documented in `ASAS_FORENSIC_RESEARCH`, while retaining 100% authentic DQRS institutional identity, copy, portraits, and photography from `DQRS-Website-V6`.

---

## Setup & Run Instructions

### Prerequisites
- Node.js `20.9+`

### Environment
The site runs without secrets or API keys. To override the defaults locally,
copy `.env.example` to `.env.development.local` in the project root and restart Next.js.

- `SITE_URL` sets the base for relative metadata URLs. In production, use the
  final HTTPS origin (for example, `https://dqrs.dhdc.in`) once confirmed.
- `NEXT_PUBLIC_CONTACT_EMAIL` is the published contact address for email links.
  Anyone can read this value in the browser.

Set production values in the hosting project's environment settings before
building. Redeploy after changes. Configure the custom domain and DNS separately.

### Development Server
```bash
npm install
npm run dev
```
Open `http://localhost:3000`.

### Production Build & Start
```bash
npm run build
npm run start
```

---

## Completed Routes (All Verified HTTP 200)

| Route | Description |
| :--- | :--- |
| `/` | Complete DQRS Homepage (Hero Carousel, Who We Are, DHDC Institutional Context + Vision & Mission, Five Academic Disciplines, Research Themes & Featured Contributions, Nine Departmental Initiatives, Academic Achievements, Core Committee 2026–27, News & Events, Life at DQRS Gallery + Lightbox, Tabbed Contact Directory, Footer, Back-to-Top) |
| `/about` | Department overview, Vision & Mission, DHDC affiliation, and Five Academic Disciplines |
| `/leaders` | Full 2026–27 Core Committee directory (all 10 verified portraits & designations) |
| `/events` | Events Archive with segmented tabs (`Featured Events` / `Programme Spotlights`) and live search |
| `/gallery` | Visual Archives with live search and keyboard-accessible Lightbox (`Escape`, `ArrowLeft`, `ArrowRight`) |
| `/history` | Academic Heritage & Verified Milestones timeline (unverified establishment date intentionally omitted) |
| `/contact` | Tabbed official contact directory (Department email, Google Maps location, Instagram) |

---

## Asset Verification Map (`public/images/`)

- `branding/dqrs-logo.svg` — Official DQRS dark-surface logo (Footer)
- `branding/dqrs-logo-light.svg` — Light-surface contrast variant derived from `dqrs-logo.svg` (White sticky Header)
- `branding/dqrs-hero.svg` — Original V6 hero SVG preserved in assets
- `campus/siyyid-muhammadali-degree-block.webp` — DHDC Degree Block
- `events/inaugural-ceremony-elder-scholar.webp` — Inaugural Ceremony / Hero Slide 1
- `events/international-symposium-quranic-studies.webp` — International Symposium Poster (`object-contain`)
- `events/rihlatul-qari-interactive-session.webp` — Rihlatul Qari Poster (`object-contain`)
- `gallery/quran-recitation-festival.webp` — Qur’anic Recitation Festival
- `gallery/quranic-lecture.webp` — Departmental Qur’anic Lecture
- `leadership/01-anas-konnallur.webp` through `10-savad-irimbiliyam.webp` — All 10 authentic Core Committee portraits mapped 1-to-1 with `object-cover object-top`

---

## Known Limitations & Items Awaiting Institutional Confirmation

1. **Establishment Date & Faculty/HOD Directory:** Intentionally omitted / noted as awaiting confirmation per strict factual accuracy rules (zero invented dates or faculty names).
2. **No Backend Contact Form:** Uses working `mailto:qurandepartmentdhdc@gmail.com`, Google Maps, and Instagram (`@deptquran_dhdc`) links rather than a non-functional fake form.
3. **Dark Mode Toggle:** Optional per timebox rules; omitted to keep core light/dark editorial contrast clean and rock-solid.
4. **Visual Pixel QA:** Verified via Next.js TypeScript compilation, static/SSR production build, HTTP 200 route checks across all 7 routes, and full local asset existence checks; live multi-viewport visual browser screenshot testing (1440px down to 360px) should be run locally in Chrome DevTools / Playwright before final production deployment.
