# Project Memory & Documentation Index

This file serves as persistent project memory for design decisions, reference assets, and documentation stored in `/docs`.

---

## 1. Document Index
- [`SRD.md`](./SRD.md) — Complete System Requirements Document (18 functional sections, non-functional requirements, architecture, and acceptance criteria).
- [`DESIGN_TOKENS_AND_MOTION.md`](./DESIGN_TOKENS_AND_MOTION.md) — Color palette, typography scale, lighting recipes, and motion choreography rules.
- [`CHANGE_PLAN.md`](./CHANGE_PLAN.md) — Audit of current `prasadh-pathiraja-portfolio` implementation, gap analysis against the reference video, and 7-phase redesign plan.
- [`MEMORY.md`](./MEMORY.md) — This file: reference metadata, timestamp map, workspace context, and open decisions.

---

## 2. Reference Video Metadata
- **File:** `/Users/buddhikapathiraja/Downloads/01c1124bf629741c9695e9774db0c2c1_720w.mp4`
- **Duration:** `01:39` (`99.7s`)
- **Subject:** Full-page dark-mode website walkthrough of **Fxology** (prop trading platform) featuring emerald aurora lighting, cursor-reactive grids, 3D visuals, and interactive conversion widgets.

### Video Timestamp Map
| Timestamp | Section | Key Visual / Interaction |
| :--- | :--- | :--- |
| `00:00–00:04` | Navbar + Hero + Cookie Banner | Green aurora glow, floating math formulas, dual pill CTAs |
| `00:05–00:09` | Global Reach Metrics Grid | `$400K+`, `15K+`, `150+`, `16h`, cursor-lit green grid borders |
| `00:10–00:14` | Oversized Marquee + Value Prop | "Swap-free for 28 pairs...", 3D wireframe constellation, live ticker |
| `00:15–00:18` | "Start earning" 3D Helix | Stacked green/white text interwoven with 3D DNA strand |
| `00:18–00:25` | "How does it works?" Stepper | 3-step interactive showcase over flowing emerald wave |
| `00:26–00:29` | Payouts / Certificates | 3D tilted glowing certificate card with background title toggle |
| `00:30–00:35` | Pricing Comparison Table | Tier tabs, column hover spotlight, expandable "See more details" |
| `00:36–00:43` | Program Tier Cards | Copper 4, Bronze 3, Silver 2, Gold 1, Diamond metallic hover cards |
| `00:44–00:48` | Competition Countdown | Curved glowing planet horizon, shooting stars, live `DD:HH:MM:SS` |
| `00:49–00:55` | "Why choose us" Bento Grid | 2×2 dark glass cards with glowing custom iconography |
| `00:55–00:57` | Refund Marquee | Oversized "Get a refund of UP to..." transition |
| `00:57–01:02` | "Who we are?" 3D Track | Illuminated green/white curved ribbons + floating data values |
| `01:02–01:12` | Company Timeline | 2009 → 2011 → 2015 → Present rising glowing nodes |
| `01:12–01:20` | Mid-Page CTA + FAQ Accordion | Centered Fx logo CTA + expandable FAQ items |
| `01:20–01:24` | Platform Preview | "All in one place" dashboard mockup with candlestick chart |
| `01:25–01:27` | Trustpilot Reviews | Dual-row scrolling dark review cards |
| `01:28–01:30` | "Join our traders" CTA | Concentric radar/soundwave pulse animation |
| `01:31–01:32` | Blog Section | 4-column blog card carousel with pagination dots |
| `01:33–01:39` | 3D Glass Discs + Discord + Footer | Iridescent green glass discs + "Let's Talk" marquee + full footer |

---

## 3. Current Workspace Context
- **Repository:** `prasadh-pathiraja-portfolio`
- **Stack:** Next.js `16.2.9`, React `19.2.4`, TypeScript `5`, Tailwind CSS `v4`, `resend`
- **Existing Structure:** Standard Next.js App Router (`src/app/`, `src/components/`, `src/lib/`), including custom WebGL/motion utilities (`Motion.tsx`, `SectionObject.tsx`, `sectionObjectGl.ts`).

---

## 4. Implementation Status & Decisions Log
- [x] **Domain Adaptation:** Adapted the reference video's obsidian + emerald visual system, layout rhythm, and interactive components for **Buddhika Prasadh Pathiraja's portfolio** across all 7 phases of `CHANGE_PLAN.md`.
- [x] **Hero Strategy:** Replaced the `480vh` scroll-scrubbed hero with a `100svh` centered emerald aurora hero + floating code glyphs + dual pill CTAs (`Hero.tsx`, `Nav.tsx`), leaving original `/public/hero/` and `heroLogo.ts` assets intact in the repo.
- [x] **Implemented Components:**
  - `src/data/portfolio.ts` — Strongly typed portfolio data layer
  - `src/components/SpotlightGrid.tsx` — Pointer-tracking emerald border spotlight wrapper
  - `src/components/KineticMarquee.tsx` — Oversized gradient marquees + dual-row tech ticker
  - `src/components/Process.tsx` — Interactive 3-step showcase over animated emerald wave
  - `src/components/Projects.tsx` — Metallic tier hover-glow cards with 3D pointer tilt
  - `src/components/Skills.tsx` — 2×2 spotlight bento grid + expandable full stack matrix
  - `src/components/Experience.tsx` — Interactive rising-pillar timeline (`2021 → 2022 → Present`)
  - `src/components/Faq.tsx` — Accessible smooth CSS-grid FAQ accordion
  - `src/components/Contact.tsx` & `src/components/SiteFooter.tsx` — Radar-pulse CTA, iridescent glass discs + `"Let's Talk"` marquee, and multi-column footer
- [x] **Verification:** `npm run lint` and `npx tsc --noEmit` passed with 0 errors. (`next build` requires network access for `next/font/google`.)
