# Implementation Audit & Change Plan

**Project:** `prasadh-pathiraja-portfolio`  
**Reference Video:** `/Users/buddhikapathiraja/Downloads/01c1124bf629741c9695e9774db0c2c1_720w.mp4`  
**Related Docs:** [`SRD.md`](./SRD.md) | [`DESIGN_TOKENS_AND_MOTION.md`](./DESIGN_TOKENS_AND_MOTION.md) | [`MEMORY.md`](./MEMORY.md)

---

## 1. Current Implementation Audit

### 1.1 Existing Architecture & Strengths
- **Stack:** Next.js `16.2.9` (App Router), React `19.2.4`, TypeScript `5`, Tailwind CSS `v4`, `resend`.
- **Scroll & Motion Engine (`src/components/Motion.tsx`):** Lightweight, dependency-free `IntersectionObserver` + `requestAnimationFrame` engine driving `.stagger` entrances and `--sp` (per-section) / `--pp` (page) scroll CSS variables with `prefers-reduced-motion` support.
- **Background & WebGL (`src/app/page.tsx`, `src/components/Hero.tsx`, `src/components/heroLogo.ts`):**
  - Fixed `.bg-flow` layer (dual aurora gradients, light beams, 2-plane parallax starfield, animated film grain).
  - Scroll-scrubbed `480vh` hero (`1080p` video on desktop, 48 AVIF stills on mobile) handing off to a fixed WebGL2 raymarched `BP` monogram (`heroLogo.ts`).
  - Unused `SectionObject.tsx` (`gyroid`, `lattice`) currently commented out in `About.tsx` and `Skills.tsx`.
- **Content Structure (6 sections):**
  1. `Nav.tsx` — Fixed header, `BP` mark, 6 links, `Download CV` button.
  2. `Hero.tsx` — Left-aligned intro, handwritten `hero-note`, `hero-chips`, vertical `scroll-cue`.
  3. `About.tsx` — Single-column intro + 4 fact rows (Colombo, 4+ Years, Email, Availability).
  4. `Skills.tsx` — 6 categories in a 3×2 grid (Frontend, Backend, Mobile, Cloud & DevOps, Database, AI & Architecture).
  5. `Projects.tsx` — 4-column grid (`Creative Paradise`, `Wilpattu Wilds`, `Nexus`, `FitTrack`) with hover zoom + sheen sweep.
  6. `Experience.tsx` — 2 stacked cards (`Fcode Labs` 2022–Present with 6 projects, `Syntax Genie` 2021–2022 with 4 projects).
  7. `Contact.tsx` & `SiteFooter.tsx` — Centered CTA over blurred desk photo + minimal 1-row footer.

### 1.2 Gap Analysis vs. Reference Video

| Dimension | Current Portfolio | Reference Video (`01c1124...mp4`) | Planned Upgrade |
| :--- | :--- | :--- | :--- |
| **Palette** | Deep Navy (`#060b16`) + Electric Blue (`#2f8bff`) | Obsidian (`#070A09`) + Emerald/Neon Green (`#22C55E` / `#4ADE80`) | Shift CSS variables, aurora layers, accents, and glow states to obsidian + emerald |
| **Hero Layout** | Left-aligned over `480vh` scroll-scrubbed video | Centered display hero, aurora glow, floating symbols, eyebrow badge, dual pills, bottom socials + scroll hint | Redesign hero layout to match video's centered authority & emerald aurora (keep or toggle video scrub) |
| **About / Stats** | Simple text + 4-row icon list | Cursor-tracking glowing grid with 4 oversized count-up metrics + kinetic marquee | Upgrade `About.tsx` with cursor-lit emerald metric grid (`4+` yrs, `10+` products, `6` stacks, `100%` end-to-end) + oversized marquee |
| **Skills / Stack** | Plain 3×2 text grid | Multi-row live ticker + 2×2 glowing bento cards + expandable comparison table | Add dual-row scrolling tech ticker + spotlight-bordered bento cards with custom glowing icons |
| **Process / How I Work** | Not present | Interactive 3-step showcase over animated green silk wave | Add 3-step interactive process section (Discover & Architect → Build Full-Stack → Ship & Scale) |
| **Projects** | Standard 4-card image grid | Metallic hover-glow cards (Copper/Bronze/Silver/Gold/Diamond) + 3D tilt showcase + platform mockup | Add 3D pointer-tilt featured showcase + metallic accent hover cards with circuit/grid glow |
| **Experience** | 2 static stacked cards | Interactive timeline (`2009 → Present`) with rising glowing vertical light pillars | Upgrade `Experience.tsx` into interactive/scroll-linked timeline (`2021 → 2022 → Present`) with glowing vertical pillars & expandable project list |
| **FAQ** | Not present | Smooth expandable accordion (`+` → `−`) | Add concise engineering/hiring FAQ accordion |
| **Contact & Footer** | Blurred desk photo + 1-row footer | Radar-pulse CTA + 3D iridescent glass discs + `"Let's Talk"` marquee + multi-column footer | Upgrade `Contact.tsx` with radar-pulse emblem + `"Let's Talk"` glass-disc banner + structured multi-column `SiteFooter.tsx` |

---

## 2. Phased Implementation Plan

### Phase 1 — Design Tokens & Atmosphere Overhaul
**Files:** `src/app/globals.css`, `src/app/layout.tsx`, `src/components/heroLogo.ts` (tint update if kept)
- Replace navy/blue variables with obsidian/emerald tokens (`--bg: #070a09`, `--bg-alt: #0b100e`, `--panel: #0f1613`, `--accent: #22c55e`, `--accent-bright: #4ade80`).
- Retune `.bg-flow` (`.bg-aurora`, `.bg-aurora-2`, `.bg-beams`, `.bg-stars`) from blue/indigo to emerald/mint/obsidian atmospheric lighting.
- Add shared primitive classes:
  - `.spotlight-grid` / `.spotlight-card` (CSS `--mouse-x` / `--mouse-y` emerald border illumination)
  - `.marquee-track` (seamless infinite horizontal kinetic typography)
  - `.pill-badge`, `.btn-primary` (bright pill with circular arrow), `.btn-ghost` (glass pill)
- Ensure `font-variant-numeric: tabular-nums` is available for metrics and timelines.

### Phase 2 — Navigation & Hero Redesign (`00:00–00:05`)
**Files:** `src/components/Nav.tsx`, `src/components/Hero.tsx`
- **Nav:** Refine top bar with glassmorphic pill styling, active emerald indicator, primary `"Let's Talk"` pill CTA, and secondary `"Download CV"` ghost pill.
- **Hero:**
  - Centered high-impact composition: eyebrow badge (`Available for Projects · Full-Stack Engineer`), large display `H1`, inline highlight ticks (`Web & Mobile`, `Cloud Native`, `AI & RAG`), dual pill CTAs (`View Projects` + `Contact Me`).
  - Ambient floating code/math glyphs (`=>`, `{ }`, `async`, `O(1)`, `</>`) with subtle parallax and depth blur.
  - Bottom bar: left social icons (`GitHub`, `LinkedIn`, `Email`) and right `"Scroll to explore ↓"`.
  - *Decision check:* Keep the existing `480vh` scroll-scrubbed video + WebGL monogram as an optional/retinted layer, or switch to the lighter, faster 100svh emerald aurora hero from the video.

### Phase 3 — Cursor-Reactive Metrics Grid, Kinetic Marquee & Tech Ticker (`00:05–00:14`)
**Files:** `src/components/About.tsx`, `src/components/KineticMarquee.tsx` (new), `src/components/TechTicker.tsx` (new)
- Refactor `About.tsx` into a two-part band:
  1. Centered headline + concise bio + 4 staggered metric tiles (`4+ Years` Experience, `10+` Shipped Products, `6` Engineering Domains, `Colombo · GMT+5:30`) inside a cursor-reactive glowing hairline grid with viewport count-up animations.
  2. Full-bleed oversized emerald-to-white **Kinetic Marquee** (`"Scalable Web Apps · Native Mobile · Cloud Architecture · AI Systems ·"`).
- Add a dual-row continuous **Tech Ticker** strip displaying core technologies with subtle status/category badges.

### Phase 4 — Interactive "How I Build" 3-Step Showcase (`00:18–00:25`)
**Files:** `src/components/Process.tsx` (new), `src/app/page.tsx`
- Build the rounded emerald-wave showcase container with 3 interactive steps (`STEP 1: Architecture & Design`, `STEP 2: Full-Stack Engineering`, `STEP 3: Cloud Deploy & Scale`).
- Clicking a step (or stepping via keyboard) smoothly cross-fades custom UI mockups (architecture blueprint cards, live code/metrics panel, production deployment card) and updates the active emerald progress bar.

### Phase 5 — Projects & Capabilities Upgrade (`00:26–00:55`)
**Files:** `src/components/Projects.tsx`, `src/components/Skills.tsx`
- **Projects:**
  - Upgrade the 4 project cards (`Creative Paradise`, `Wilpattu Wilds`, `Nexus`, `FitTrack`) with per-card metallic/prismatic hover glows (inspired by Copper/Bronze/Silver/Gold/Diamond cards), subtle circuit/grid line reveals, and pointer-driven 3D tilt (`±8deg`).
  - Add a toggleable or featured **"All in One Place" Interactive Preview** framing the top project with clean browser/device chrome.
- **Skills (`Why Work With Me` + Tech Bento):**
  - Transform `Skills.tsx` into a dark glass bento grid with cursor-tracking spotlight borders and glowing emerald icons.
  - Add an expandable `"See full stack matrix ↓"` drawer (inspired by the video's expandable comparison table) listing detailed tools, cloud services, and architecture patterns.

### Phase 6 — Interactive Career Timeline & FAQ Accordion (`01:02–01:20`)
**Files:** `src/components/Experience.tsx`, `src/components/Faq.tsx` (new)
- **Experience Timeline:**
  - Split layout: left column shows milestone tabs/blocks (`2021 — Syntax Genie`, `2022 — Fcode Labs`, `Present — Full-Stack & AI`) with active bright text and expandable shipped project chips (`Bevisioneers`, `Gemlux`, `Hani`, `Lynq`, `CPO2M3`, `Scrapbook`, etc.).
  - Right column renders the video's perspective grid with glowing emerald vertical light pillars rising to highlight the active career milestone.
- **FAQ Accordion (`src/components/Faq.tsx`):**
  - Smooth CSS-grid accordion answering common recruiter/client questions (availability, remote collaboration, full-stack vs. mobile scope, AI/RAG experience, how to get in touch).

### Phase 7 — Radar-Pulse Contact, "Let's Talk" Glass Banner & Multi-Column Footer (`01:28–01:39`)
**Files:** `src/components/Contact.tsx`, `src/components/SiteFooter.tsx`
- **Contact:** Replace the blurred desk photo with the video's **concentric radar-pulse animation** around the `BP` emblem, `"Let's build something together"` copy, and dual pill CTAs.
- **"Let's Talk" Banner:** Add the oversized `"Let's Talk"` scrolling marquee layered with animated iridescent emerald/prismatic glass discs (pure CSS/SVG or lightweight Canvas shader with reduced-motion fallback).
- **SiteFooter:** Expand into a structured multi-column footer (`Navigation`, `Featured Work`, `Connect`), social icon bar, direct email (`prasadh.pathiraja@gmail.com`), `Download CV` pill, and copyright line.

---

## 3. Data & File Structure Plan

Create a typed data layer to separate content from presentation:
- `src/data/portfolio.ts` — Metrics, marquee strings, tech ticker items, 3-step process data, projects (with accent colors), career timeline milestones, and FAQ entries.
- New modular components:
  - `src/components/SpotlightGrid.tsx` — Reusable pointer-tracking emerald border grid wrapper.
  - `src/components/KineticMarquee.tsx` — Oversized gradient marquee + dual-row tech ticker.
  - `src/components/Process.tsx` — Interactive 3-step showcase.
  - `src/components/Faq.tsx` — Accessible FAQ accordion.
  - `src/components/GlassTalkBanner.tsx` — Iridescent glass discs + `"Let's Talk"` marquee.

---

## 4. Verification Plan
1. Run `npm run lint` and `npm run build` after each major phase to catch TypeScript/CSS issues early.
2. Verify desktop (`1440px`), tablet (`900px`), and mobile (`390px`) layouts and touch targets.
3. Verify keyboard navigation (`Tab`, `Enter`, `Space`) for the 3-step showcase, timeline milestones, expandable skills drawer, and FAQ accordion.
4. Verify `prefers-reduced-motion: reduce` disables marquees, radar pulses, and floating glyphs cleanly.
