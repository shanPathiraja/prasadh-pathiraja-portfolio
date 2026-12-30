# Design Tokens & Motion Specification

Companion specification to [`SRD.md`](./SRD.md), extracted from the reference video (`01c1124bf629741c9695e9774db0c2c1_720w.mp4`).

---

## 1. Color Palette

| Token | Value | Usage |
| :--- | :--- | :--- |
| `--bg-canvas` | `#070A09` | Primary page background (deep obsidian with subtle green undertone) |
| `--bg-surface` | `#0D1210` | Card backgrounds, table containers, FAQ panels |
| `--bg-surface-elevated` | `#131A17` | Active cards, hover surfaces, modal/mockup frames |
| `--border-subtle` | `rgba(255, 255, 255, 0.08)` | Hairline borders on cards, grid lines, and dividers |
| `--border-accent` | `rgba(74, 222, 128, 0.35)` | Highlighted card borders, active columns, hover states |
| `--accent-primary` | `#22C55E` | Primary emerald brand accent, badges, active indicators |
| `--accent-bright` | `#4ADE80` | Neon green highlights, gradient text stops, glowing nodes |
| `--accent-glow` | `rgba(34, 197, 94, 0.18)` | Ambient aurora blurs, cursor spotlights, horizon glow |
| `--text-primary` | `#F4F7F5` | Primary headlines and active text |
| `--text-secondary` | `#9CA8A1` | Supporting paragraphs, captions, labels |
| `--text-muted` | `#5C6660` | Inactive timeline items, subtle metadata, legal links |

### Program Tier Accent Colors
- **Copper 4:** `#C87A4B` / `rgba(200, 122, 75, 0.22)`
- **Bronze 3:** `#A97142` / `rgba(169, 113, 66, 0.22)`
- **Silver 2:** `#94A3B8` + emerald tint `rgba(74, 222, 128, 0.16)`
- **Gold 1:** `#EAB308` / `rgba(234, 179, 8, 0.22)`
- **Diamond:** `#E2E8F0` + subtle violet/cyan prismatic specular highlight

---

## 2. Typography Scale

- **Font Family:** Clean geometric sans-serif (e.g., `Inter`, `Plus Jakarta Sans`, or `Satoshi` / `Geist`) with tabular numerals (`font-variant-numeric: tabular-nums`) for all stats, prices, and countdown digits.
- **Display Marquee:** `clamp(3.5rem, 8vw, 7.5rem)`, weight `500`, tight tracking (`-0.03em`), line-height `1.0`.
- **Hero H1:** `clamp(2.5rem, 5vw, 4.5rem)`, weight `500–600`, tracking `-0.025em`, line-height `1.08`.
- **Section H2:** `clamp(2rem, 3.5vw, 3.25rem)`, weight `500`, tracking `-0.02em`, line-height `1.15`.
- **Card Title:** `1.25rem–1.5rem`, weight `500`.
- **Body:** `0.95rem–1rem`, line-height `1.6`, color `--text-secondary`.
- **Eyebrow / Pill Label:** `0.75rem–0.8125rem`, medium weight, subtle border `1px solid var(--border-subtle)`, pill radius `9999px`.

---

## 3. Lighting & Surface Recipes

### 3.1 Ambient Aurora Background
- Layered `radial-gradient` blobs (`--accent-glow`) blurred with `filter: blur(120px)` positioned behind hero and CTA focal points.
- Slow CSS keyframe drift (`14s–20s ease-in-out infinite alternate`) on `transform` only.

### 3.2 Cursor-Tracking Spotlight Grid (Metrics & Bento Cards)
- Track pointer `(x, y)` relative to the grid container via `onPointerMove` and write `--mouse-x` / `--mouse-y` CSS custom properties.
- Render a radial gradient mask (`radial-gradient(320px circle at var(--mouse-x) var(--mouse-y), rgba(74, 222, 128, 0.35), transparent 70%)`) on the border layer so grid hairlines illuminate smoothly near the cursor.

### 3.3 Glassmorphic Pill Buttons
- **Primary:** Solid `#F4F7F5` (or emerald gradient) with dark text and right-aligned circular arrow badge.
- **Secondary:** `rgba(255, 255, 255, 0.05)` background, `1px solid rgba(255, 255, 255, 0.14)` border, hover brightens border to `--border-accent` with soft outer glow.

---

## 4. Motion Choreography Guidelines

| Pattern | Trigger | Timing / Easing | Notes |
| :--- | :--- | :--- | :--- |
| Section Reveal | Viewport entry (`threshold: 0.15`) | `600ms cubic-bezier(0.16, 1, 0.3, 1)` | Subtle `translateY(20px)` → `0` + `opacity: 0` → `1` |
| Metric Count-Up | Viewport entry (once) | `1200ms ease-out` | Use `tabular-nums` to prevent horizontal jitter |
| Kinetic Marquee | Continuous / scroll-linked | Linear loop (`25s–40s`) | Duplicate track seamlessly; pause if `prefers-reduced-motion` |
| 3D Certificate Tilt | Pointer move over card | Spring / `150ms ease-out` | Clamp rotation to `±10deg` on X and Y axes |
| Pricing Column Hover | Pointer enter column | `250ms ease-out` | Animate opacity of vertical spotlight overlay |
| FAQ Accordion | Click / Enter / Space | `300ms cubic-bezier(0.4, 0, 0.2, 1)` | CSS Grid `grid-template-rows: 0fr → 1fr` |
| Timeline Nodes | Scroll progress / click | `500ms cubic-bezier(0.16, 1, 0.3, 1)` | Scale vertical light beam height and node glow |
