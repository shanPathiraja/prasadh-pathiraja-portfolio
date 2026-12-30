# System Requirements Document (SRD)

**Project:** Dark-Mode Interactive Web Experience (Fxology Reference)  
**Source Reference:** `/Users/buddhikapathiraja/Downloads/01c1124bf629741c9695e9774db0c2c1_720w.mp4` (`01:39` full-page walkthrough)  
**Target Workspace:** `prasadh-pathiraja-portfolio` (Next.js 16, React 19, TypeScript, Tailwind CSS v4)  
**Status:** Draft v1.0

---

## 1. Purpose & Scope

This System Requirements Document (SRD) defines the functional, visual, interactive, and non-functional requirements for building a high-craft, dark-mode marketing and web application experience modeled on the reference video walkthrough.

The system is designed around **cinematic dark aesthetics**, **emerald-green ambient lighting**, **cursor-reactive micro-interactions**, **scroll-driven 3D/canvas visuals**, and **high-density financial/product UI components** (pricing matrices, interactive steppers, live countdowns, timelines, platform previews, and reviews).

---

## 2. System Overview & Target Architecture

### 2.1 Technology Stack (Workspace-Aligned)
- **Framework:** Next.js 16 (App Router) + React 19 + TypeScript 5
- **Styling:** Tailwind CSS v4 + CSS Custom Properties (design tokens)
- **Animation & Scroll Choreography:** Motion / GSAP ScrollTrigger (or native `IntersectionObserver` + scroll-linked `requestAnimationFrame` transforms)
- **3D & Shader Visuals:** WebGL / Three.js (or lightweight custom Canvas2D / GLSL shaders with graceful static fallbacks)
- **State Management:** React state / URL query state for pricing tabs, expandable tables, steppers, and accordions

### 2.2 High-Level Page Flow
The landing experience is a single continuous vertical narrative composed of **18 distinct sections**, separated by subtle dark surfaces, luminous emerald transitions, and oversized kinetic typography marquees.

---

## 3. Functional Requirements (Section-by-Section)

### FR-01: Persistent Navigation Bar & Consent Banner (`00:00–00:04`)
- **FR-01.1:** Sticky/fixed top navigation bar featuring:
  - Brand logo mark on the left (`Fxology` / custom brand mark with green emblem).
  - Primary navigation links: `Home`, `How It Works`, `Programs`, `Support`, `Careers`, `Become a Partner`, `Login / Register`.
  - Utility controls on the right: Language selector dropdown (`English` with globe icon), primary pill CTA (`Start a challenge` with circular arrow icon), and secondary ghost pill CTA (`Free trial`).
- **FR-01.2:** Translucent dark glass backdrop (`backdrop-filter: blur`) that remains readable across all scroll sections.
- **FR-01.3:** Dismissible bottom floating cookie/consent banner with `Decline` and `Accept` actions persisted in local storage.

### FR-02: Hero Section (`00:01–00:05`)
- **FR-02.1:** Full-viewport (`100svh`) dark canvas with radial emerald aurora lighting softly shifting in the background.
- **FR-02.2:** Subtle floating mathematical/trading formulas and symbols (`(12+12)`, `-15+6`, `17+6-4`, `√5x9`) drifting with depth-of-field blur and gentle parallax.
- **FR-02.3:** Centered hero hierarchy:
  - Eyebrow badge: `"Our Capital, Your [✓ Success]"`.
  - Display headline (`H1`): `"No Time Limit Prop Firm"` / `"Conquer the market"`.
  - Inline feature checkmarks row (e.g., `No time limit`, `Fast progress`, `Unique programs`).
  - Dual CTA row: primary glowing button (`Start a challenge`) + secondary outline button (`Free trial`).
- **FR-02.4:** Bottom bar with social media icon row on the left and `"Scroll to explore ↓"` indicator on the right.

### FR-03: Global Reach & Cursor-Reactive Metrics Grid (`00:05–00:09`)
- **FR-03.1:** Centered section heading (`"Traders from more than 150 countries around the world have registered!"`) with supporting body copy.
- **FR-03.2:** Staggered bento/grid layout displaying 4 key metrics:
  - `$400K+` — Payout to Traders
  - `15K+` — No. of Traders
  - `150+` — No. of countries registered
  - `16h` — Avg payout processing time
- **FR-03.3:** Numbers animate via count-up transition when entering the viewport.
- **FR-03.4:** **Cursor-tracking grid illumination:** Subtle hairline grid borders light up with an emerald radial gradient following the pointer position across cells.

### FR-04: Oversized Kinetic Marquee Banner (`00:10–00:14`)
- **FR-04.1:** Full-bleed oversized display typography (`"Swap-free for 28 pairs and all metals! Try..."`) with horizontal green-to-white/silver gradient fill.
- **FR-04.2:** Smooth continuous horizontal marquee or scroll-linked horizontal translation (`translateX`).

### FR-05: Value Proposition & Live Asset Ticker (`00:11–00:14`)
- **FR-05.1:** Two-column layout:
  - Left: `"Our Capital Your Success"` headline centered over a glowing 3D wireframe cube/constellation particle mesh.
  - Right: Pill tag (`What is Fxology?`), subheading (`"Trade on Forex and other markets with capital up to 640,000 USD!"`), and two concise paragraphs.
- **FR-05.2:** Multi-row continuous market ticker strip at the bottom showing live/mock asset pairs (e.g., BTC, ETH, SOL, BNB, USDT, ADA, XRP) with prices and color-coded green/red percentage deltas.

### FR-06: "Start Earning" Stacked Typography & 3D Helix (`00:15–00:18`)
- **FR-06.1:** Split layout:
  - Left: Copy (`"Stop losing your own money, join us and start earning!"`) with emerald glow backdrop and `Join Us` / `Free trial` CTAs.
  - Right: Vertical stack of repeated `"Start earning"` display text layered behind and intertwined with an animated translucent 3D double-helix/DNA strand with glowing cyan/emerald nodes.

### FR-07: "How Does It Work?" 3-Step Interactive Showcase (`00:18–00:25`)
- **FR-07.1:** Section header (`"How does it works?"` / `"Your pathway to professional trading"`).
- **FR-07.2:** Large rounded viewport container with flowing emerald silk/wave background animation.
- **FR-07.3:** Interactive 3-step selector bar (`STEP 1`, `STEP 2`, `STEP 3`) with active progress indicator:
  - **Step 1 — Choose A Program:** Stacked program cards (Copper, Bronze, Silver, Gold `$20,000`) with `Start program` CTA.
  - **Step 2 — Training phases:** Floating trading chart + account metrics widget mockup.
  - **Step 3 — Co-operation:** Funded trader profile card (`Current Balance`, live PnL chart) showing up to 80%–90% profit split.
- **FR-07.4:** Clicking or scrolling through steps smoothly cross-fades both the visual mockup and bottom step description.

### FR-08: Payouts & Certificates Interactive 3D Showcase (`00:26–00:29`)
- **FR-08.1:** Oversized background typography toggling/transitioning between `"Payouts"` and `"Certificates"`.
- **FR-08.2:** Centerpiece glowing certificate card tilted in 3D perspective (`rotateX`/`rotateY` reactive to pointer or toggle state) displaying recipient name, payout amount (`$5,400.00`), verification badge/seal, and date.
- **FR-08.3:** Contextual caption underneath explaining payout vs. challenge completion certificates.

### FR-09: Pricing & Program Comparison Table (`00:30–00:35`)
- **FR-09.1:** Header (`"Best prices in prop industry!"`) with segmented pill tabs for program tiers: `Copper`, `Bronze`, `Silver`, `Gold`, `Diamond`.
- **FR-09.2:** Multi-column account size matrix (`$5,000`, `$10,000`, `$20,000`, `$40,000`) with per-column `"Buy for $XX"` CTA buttons.
- **FR-09.3:** Hovering any account column highlights the entire column with a vertical emerald border and soft top-down spotlight glow.
- **FR-09.4:** **Expandable Details:** Initially shows core rows (`Profit target`, `Max drawdown`, `Daily drawdown`) with a faded bottom edge and `"See more details ↓"` button. Clicking expands to reveal full specifications (`Leverage`, `Minimum trades`, `Maximum days`, `Profit split`, `Refund of fee`, `Maximum funding`).

### FR-10: Program Tier Cards Showcase (`00:36–00:43`)
- **FR-10.1:** Header (`"Choose one of our programs"` / `"What is your experience and what do you prefer?"`).
- **FR-10.2:** Interactive card showcase for all 5 tiers:
  - `Copper 4` (warm copper glow, 4-phase, beginner-friendly)
  - `Bronze 3` (bronze/amber glow, 3-phase)
  - `Silver 2` (cool silver/green glow, 2-phase)
  - `Gold 1` (gold glow, 1-phase)
  - `Diamond` (prismatic/white-violet crystal geometry, experienced traders)
- **FR-10.3:** Each card displays an experience rating bar, tier emblem, circuit/geometric line art that illuminates on hover, short description, and `LEARN MORE >` button.

### FR-11: Competition Horizon & Live Countdown (`00:44–00:48`)
- **FR-11.1:** Full-width dark space-like section with a glowing curved planet horizon at the bottom edge and animated shooting stars/particles.
- **FR-11.2:** Eyebrow pill (`June Trading Competition`), headline transition (`"Traders from more than 150 countries around the world have registered!"`), transitioning into a live digital countdown timer (`DD:HH:MM:SS` — Days, Hours, Minutes, Seconds) with `Try for free` and `I want to join` CTAs.

### FR-12: "Why Choose Us" Bento Grid (`00:49–00:55`)
- **FR-12.1:** 2×2 bento card grid under `"Why choose our Prop trading company?"`:
  1. `No time Limit Prop firm` (stopwatch/clock graphic)
  2. `Fast progress` (upward glowing growth curve graphic)
  3. `Unique programs` (glowing lightning/energy orb graphic)
  4. `A modern` (isometric trading terminal graphic)
- **FR-12.2:** Each card features dark glass styling, subtle cursor spotlight hover effect, and crisp hierarchy.

### FR-13: Transitional Kinetic Marquee (`00:55–00:57`)
- **FR-13.1:** Full-width oversized typography banner (`"Get a refund of UP to 200%..."`) bridging the bento section into the brand story section.

### FR-14: Brand Origin 3D Curved Track (`00:57–01:02`)
- **FR-14.1:** Full-viewport animated dark visual featuring glowing green/white curved ribbons/tracks snaking across a subtle grid with floating numeric data labels (`-59,1`, `77,5`, `38,9`, etc.).
- **FR-14.2:** Centered narrative headings transitioning from `"Who we are?"` to `"And how it all started?"`.

### FR-15: Interactive Company Timeline (`01:02–01:12`)
- **FR-15.1:** Header: `"Our clients have the potential to become a profitable trader in a relatively short time"` with green accent highlight on `"relatively"`.
- **FR-15.2:** Two-column interactive/scroll-linked timeline:
  - Left: Progressive milestone copy blocks (`2009`, `2011`, `2015`, `Present`) with active milestone highlighted in bright white/green and inactive milestones dimmed, ending with a `More about us` CTA.
  - Right: Perspective grid with glowing vertical light pillars/nodes rising at `2009`, `2011`, `2015`, and `Present` as the user progresses.

### FR-16: Mid-Page Brand CTA & FAQ Accordion (`01:12–01:20`)
- **FR-16.1:** Centered brand icon card (`Fx` emblem) with `"Join us today and start making money with"` + `Try for free` and `I want to join` buttons.
- **FR-16.2:** `"Answers to the most frequently asked questions"` accordion list:
  - Smooth expand/collapse height animation with `+` rotating to `−`.
  - Covers core questions (hidden fees, multiple accounts, drawdown, free trial, post-training steps, real trade definition, weekend holding, no time limit, platform download).
  - `"View more questions"` button linking to full FAQ page.

### FR-17: Trading Platform Showcase (`01:20–01:24`)
- **FR-17.1:** Eyebrow pill (`Fxology Trader platform`), headline `"All in one place"`, and descriptive copy.
- **FR-17.2:** High-fidelity interactive/annotated dashboard mockup framed in a sleek dark tablet/desktop bezel, showing candlestick charts, live pair stats, account balance widget, market overview list, and a centered `Register` CTA below.

### FR-18: Reviews, Radar CTA, Blog, 3D Glass Footer Banner & Site Footer (`01:25–01:39`)
- **FR-18.1:** **Reviews Section (`01:25–01:27`):** `"Here you can find our reviews"` with Trustpilot rating badge and dual-row auto-scrolling dark review cards (star rating, reviewer name, date, review text, verified badge).
- **FR-18.2:** **Radar-Pulse CTA (`01:28–01:30`):** Centered `Fx` icon + `"Join our traders"` + dual CTAs surrounded by concentric glowing radar/soundwave pulse rings.
- **FR-18.3:** **Blog Carousel (`01:31–01:32`):** `"Our blog"` with `"View more news"` button, 4-column card grid (thumbnail image, title, excerpt, `Read more` pill), horizontal pagination dots, and next/prev arrow.
- **FR-18.4:** **3D Iridescent Glass Discs & "Let's Talk" Marquee (`01:33–01:37`):** Full-width animated 3D refractive green/iridescent glass discs layered with an oversized `"Let's Talk"` scrolling marquee.
- **FR-18.5:** **Discord Community CTA (`01:35–01:37`):** Centered `"Join Our Discord"` section with Discord icon, description, and `"Join our Discord"` pill button.
- **FR-18.6:** **Footer (`01:37–01:39`):** Multi-column navigation (`Programs`, `About us`, `Legal informations`), Trustpilot rating widget, social icons, support email (`support@...`), `Free trial` button, brand emblem, and copyright/legal bar.

---

## 4. Non-Functional Requirements

### NFR-01: Performance & Rendering
- **Frame Rate:** All scroll-linked animations, hover spotlights, and marquees must maintain **60fps** on modern desktop/mobile browsers using GPU-composited properties (`transform`, `opacity`).
- **Core Web Vitals:** Target LCP < 2.5s, CLS < 0.05, INP < 200ms.
- **Lazy Hydration / Loading:** Heavy 3D/WebGL canvases (DNA helix, curved track, iridescent glass discs) must initialize lazily when approaching the viewport (`IntersectionObserver`) and pause rendering when off-screen.

### NFR-02: Responsiveness
- Full responsive adaptation across breakpoints:
  - Desktop (`>= 1280px`): Full multi-column grids, interactive pointer spotlights, 3D tilt effects.
  - Tablet (`768px–1279px`): 2-column grids, horizontal scroll on pricing table if needed.
  - Mobile (`< 768px`): Single-column stacked layouts, collapsible mobile nav drawer, touch-friendly accordion/tab targets (`>= 44px`).

### NFR-03: Accessibility (WCAG 2.1 AA)
- Text contrast >= 4.5:1 for body text and >= 3:1 for large display headings on dark `#070A09` surfaces.
- Full keyboard navigation for navbar, tabs, pricing toggles, steppers, and FAQ accordions (`aria-expanded`, `aria-controls`, `role="tablist"`).
- Respect `prefers-reduced-motion: reduce` by disabling continuous marquees, floating particles, and 3D camera motion while preserving clear static layouts.

### NFR-04: Maintainability & Data Separation
- All copy, pricing matrices, program tiers, FAQ items, reviews, and blog posts must be stored in strongly typed TypeScript data modules (`src/data/...`) separate from presentation components.

---

## 5. Acceptance Criteria

1. Every section from FR-01 through FR-18 renders cleanly in dark mode with consistent emerald ambient lighting and hairline borders.
2. Interactive states (pricing tier tabs, expandable table details, 3-step showcase, FAQ accordion, countdown timer, hover spotlights) function without layout shift or console errors.
3. All WebGL/Canvas effects degrade gracefully to static CSS/SVG visuals if WebGL is unavailable or `prefers-reduced-motion` is enabled.
4. `npm run build` and `npm run lint` pass with zero TypeScript or ESLint errors.
