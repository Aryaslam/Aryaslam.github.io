# Design System — Editorial Burgundy & White

This document defines the unified visual identity for the personal portfolio website. It reflects the **implemented** system across all public routes (`/`, `/blogs`, `/blogs/[slug]`) and defines the cohesive specification for upcoming Authentication (`/login`) and Admin/CMS (`/admin/*`) routes.

---

## 1. Design Philosophy

The visual identity follows a **Swiss-Editorial Poster** direction grounded in deep burgundy color blocking, stark white/off-white canvases, bold lowercase display typography, and generous whitespace.

### Core Principles
- **Typography as architecture:** Oversized, heavy lowercase display anchors act as primary visual weight alongside calm, structured text columns.
- **Composition over containers:** Content sits directly on the canvas aligned to strict grid axes, separated by whitespace, solid color bands, and hairline rules — not repetitive cards or nested boxes.
- **Monochromatic discipline:** Deep burgundy (`#6E0000`) on crisp white (`#FFFFFF`) and warm off-white (`#FAF7F6`) carries the entire identity without unrelated accent colors.
- **Zero decorative chrome:** No gradients, no glassmorphism, no drop shadows, no rounded pill tags, and **no icons or arrow glyphs (`→`, `←`, `‹`, `›`) anywhere on public-facing pages**.
- **Intentional rhythm:** Distinct editorial compositions per section rather than repeating a single card layout.

---

## 2. Color System

Defined centrally in `styles/tokens.css`.

### Core Brand & Neutrals

| Token | Value | Usage |
|---|---|---|
| `--color-burgundy` | `#6E0000` | Primary accent, solid editorial bands, display anchors, headings, labels, parallax dots, primary actions, active underlines. |
| `--color-burgundy-deep` | `#4A0000` | Hover and active state for burgundy buttons and links. |
| `--color-burgundy-tint` | `#F6EEED` | Restrained tint for inline code backgrounds and upcoming CMS table header / hover rows. |
| `--color-burgundy-rule` | `rgba(110, 0, 0, 0.22)` | Hairline `1px` editorial rules separating rows, media frames, and section boundaries. |
| `--color-paper` | `#FFFFFF` | Primary stark canvas (Hero, Projects, Tech Stack, Blog Detail, upcoming Login form panel). |
| `--color-off-white` | `#FAF7F6` | Quiet alternating canvas (About, Latest Blog, Blog Listing, upcoming CMS workspace). |
| `--color-ink` | `#1C1515` | High-comfort warm near-black for long-form prose, body text, and input values. |
| `--color-ink-muted` | `#635252` | Secondary descriptions, excerpts, captions, muted nav links. |
| `--color-on-burgundy` | `#FFFFFF` | Primary foreground text and links inside solid `#6E0000` bands. |
| `--color-on-burgundy-muted` | `rgba(255, 255, 255, 0.80)` | Supporting copy and secondary links on solid `#6E0000` bands. |
| `--color-on-burgundy-rule` | `rgba(255, 255, 255, 0.22)` | Hairline dividers inside solid `#6E0000` bands (e.g., Contact-to-Footer rule). |
| `--color-error` | `#8E1010` | Validation error text/borders (kept within the burgundy family). |
| `--color-error-tint` | `#FAF0F0` | Optional subtle validation callout fill for Admin/Auth forms. |

### Selection & Focus
- Text selection (`::selection`): `#6E0000` background with `#FFFFFF` text.
- Keyboard focus (`:focus-visible`): `2px solid #6E0000`, `outline-offset: 3px` (switches to `#FFFFFF` inside solid burgundy sections).

---

## 3. Typography System

Loaded locally from `mont-heavy.ttf` at the repository root via `next/font/local` in `src/app/layout.tsx` and mapped to all typography tokens in `styles/typography.css`.

### Font Family

| Role | Font | File | Token | Usage |
|---|---|---|---|---|
| All Website Typography | **Mont Heavy** | `mont-heavy.ttf` | `--font-display`, `--font-headline`, `--font-body`, `--font-label`, `--font-title`, `--font-mono`, `--font-serif-cycle` | Unified font family across the entire site while preserving existing font weights, sizes, and alignments. |

### Modular Scale & Hierarchy

| Token | Size | Line Height | Tracking | Weight / Case | Usage |
|---|---|---|---|---|---|
| `--text-hero` | `clamp(3.15rem, 8vw, 6.5rem)` | `0.94` | `-0.04em` | `900` | Hero `"Hi, I'm Arya"` |
| `--text-anchor` | `clamp(2.5rem, 5.2vw, 4.5rem)` | `0.92` | `-0.035em` | `900`, lowercase | Section anchors (`about me.`, `selected work.`, `skillset & tools.`, `notes & writing.`) |
| `--text-article-title` | `clamp(2.25rem, 4.5vw, 3.5rem)` | `1.02` | `-0.03em` | `900` | Blog article `<h1>` |
| `--text-subhead` | `clamp(1.35rem, 2.2vw, 1.85rem)` | `1.2` | `-0.015em` | `600–800` | Lead intros, list/gallery titles |
| `--text-col-head` | `0.875rem` | `1.2` | `0.06em` | `700`, uppercase | Tech stack categories, table headers |
| `--text-list-lg` | `clamp(1.05rem, 1.3vw, 1.25rem)` | `1.42` | `0` | `400` | Open skill list items |
| `--text-prose` | `clamp(1rem, 1.1vw, 1.0625rem)` | `1.68` | `0` | `400` | Bio & long-form reading copy (`max-width: 65ch`) |
| `--text-body` | `0.9375rem` | `1.55` | `0` | `400` | Excerpts, descriptions |
| `--text-meta` | `0.75rem` | `1.35` | `0.05em` | `500–600`, uppercase mono | Dates, indices, counts, copyright |

---

## 4. Spacing, Geometry & Elevation

- **Container width:** `--container-max: 1280px` (`--reading-max: 720px` for prose).
- **Horizontal page padding:** `--page-margin: clamp(20px, 5vw, 64px)`.
- **Section vertical padding:** `--section-pad-y: clamp(72px, 10vw, 136px)`.
- **Border radius:** `--radius-none: 0px` across all public surfaces, media frames, cards, buttons, and bands.
- **Shadows:** **None** (`--shadow-none: none`). Depth comes from color-blocking, hairline rules, typographic contrast, and scroll parallax.
- **Borders:** `1px solid var(--color-burgundy-rule)` for subtle structure; `2px–3px solid var(--color-burgundy)` for active underlines and editorial masthead rules.

---

## 5. Preserved Dot Parallax Background

Both **Hero** (`src/components/public/Hero.module.css`) and **Tech Stack** (`src/components/public/TechStack.module.css`) use the intentional fixed dot parallax layer:

```css
.dotGrid {
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: 0.34; /* 0.36 in Hero */
  background-image: radial-gradient(circle, var(--color-burgundy) 1.15px, transparent 1.15px);
  background-size: 55px 55px;
  background-attachment: fixed;
  z-index: 0;
}
```

Content sits in a sibling container with `position: relative; z-index: 1`. This preserves subtle scroll-based depth without interfering with readability or pointer interactions.

---

## 6. Navigation & Shared Components

### Public Navbar (`src/components/shared/Navbar.tsx`)
- Fixed `60px` flat bar on `#FFFFFF` with a `1px` bottom burgundy rule.
- Fades and slides out over the Hero section on `/` via `IntersectionObserver`, reappearing cleanly once scrolled past Hero.
- Left: pure typographic wordmark `arya.` (`Archivo 900`, lowercase, `#6E0000`). No monogram box.
- Right (desktop `≥768px`): uppercase text links (`Home`, `Blogs`, `Contact`). Active state uses `usePathname()` with a `2px` bottom burgundy underline.
- Mobile (`<768px`): sharp `1px solid #6E0000` text-only `Menu` / `Close` button revealing a full-width stacked drawer separated by hairline rules.

### Sub-page Top Ribbon (`src/app/(public)/layout.tsx`)
- A solid `14px` `#6E0000` band sits directly beneath the fixed navbar on `/blogs` and `/blogs/[slug]`, visually echoing the Hero top bar and Tech Stack band.

### Footer (`src/components/shared/Footer.tsx`)
- Seamless continuation of the solid `#6E0000` Contact closing register, separated by a `1px solid rgba(255,255,255,0.22)` rule.
- Left: `arya.` wordmark + copyright in white mono.
- Right: `Home`, `Blogs`, `hello@arya.dev` as plain text links.

### Links, Buttons & Form Elements (including Auth/CMS spec)
- **Public text links:** Underlined in `#6E0000` (`text-underline-offset: 4px–8px; text-decoration-thickness: 1.5px–2px`). Hover shifts to `#4A0000` (or subtle underline offset lift in Hero).
- **Primary button (Auth/CMS):** Solid `#6E0000`, `#FFFFFF` text, `0px` radius, hover `#4A0000`.
- **Secondary button (Auth/CMS):** `#FFFFFF`, `1px solid #6E0000`, `#6E0000` text, `0px` radius.
- **Destructive button (CMS):** `#FFFFFF`, `1px solid #8E1010`, `#8E1010` text (fills `#8E1010` on hover).
- **Form inputs (Auth/CMS):** Sharp `0px` corners (or `2px` max), `1px solid var(--color-burgundy-rule)` border or bottom-only rule, uppercase mono labels, `2px solid #6E0000` focus border.

---

## 7. Interaction & Motion Principles

- **Default easing:** `--ease-editorial: cubic-bezier(0.22, 1, 0.36, 1)` at `160ms–240ms`.
- **Hero `"Arya"` typeface cycle:** Cycles smoothly every `2.4s` between `Archivo 900`, `Instrument Serif` italic, and `Red Hat Mono 600` inside a fixed-width `.aryaWrap` container to prevent layout shift.
- **Hero floating project previews:** Subtle independent drift via `requestAnimationFrame`, idle blur (`2.5px`) removed on hover/focus/drag, pointer drag + release momentum + damping, collision bounds protecting `"Hi, I'm Arya"` and stage edges.
- **Media hover:** Subtle `scale(1.025–1.03)` zoom inside sharp clipped frames.
- **Accessibility:** All transitions, smooth scrolling, typeface cycling, and floating drift respect `prefers-reduced-motion: reduce`.

---

## 8. Page-Specific Layout Guidance

### Implemented Public Pages

1. **Homepage (`/`)** — mandatory PRD section order:
   - **Hero (`#hero`):** `16px` solid `#6E0000` top bar + white dot-parallax canvas + centered `"Hi, I'm Arya"` + underlined `"Get to know me"` + 4 interactive floating project previews (2 corner previews on `<640px` phones).
   - **About Me (`#about`):** Warm off-white `#FAF7F6` asymmetric 12-column spread — `about me.` + sharp square portrait (left) | lead intro, bio, and hairline-ruled 2-column experience rows (right).
   - **Projects (`#projects`):** White `#FFFFFF` open 2-column editorial gallery with `selected work.` header + `04 PROJECTS` index; sharp `16:10` images, mono numbering (`01`–`04`), title, description, optional links; alternating vertical offset on desktop.
   - **Tech Stack (`#tech-stack`):** Full-width solid `#6E0000` top slab (`44px–76px`) + white dot-parallax canvas + exact 4-column asymmetric layout (`Core Skills`, `Familiar`, `Currently Exploring` open text columns + sculptural lowercase `skillset & tools.` anchor on the right). Anchor moves to top on `<1024px`.
   - **Latest from Blog (`#blog`):** Warm off-white `#FAF7F6` ruled editorial index — `notes & writing.` header with single `View all articles` link + horizontal 3-column rows (mono date | title + excerpt + `Read article` | sharp `16:10` thumbnail).
   - **Contact Me (`#contact`):** Full-bleed solid `#6E0000` closing poster — massive lowercase white headline left + underlined `hello@arya.dev` and vertical plain-text social list (`GitHub`, `Instagram`, `LinkedIn`) right.
   - **Footer:** Seamless continuation of `#6E0000` band below hairline rule.
2. **Blog Listing (`/blogs`):** Warm off-white `#FAF7F6` editorial archive with bold `writing.` masthead, subtitle, published count, and identical hairline-ruled horizontal row pattern. Server Component + `blogs.module.css`.
3. **Blog Article (`/blogs/[slug]`):** White `#FFFFFF` long-form monograph reading column (`max-width: 820px`, prose `65ch`), mono return link (`Back to Writing`), date, bold headline, short burgundy rule, sharp `16:9` media frame, styled headings/blockquotes/code blocks/lists, clean `404` editorial fallback.

### Planned Auth & Admin/CMS Specification (Sections 2–4 — Not Yet Implemented)

- **Login (`/login`):** Split full-viewport screen — left solid `#6E0000` with minimal white `arya.` + `PRIVATE WORKSPACE` mono label; right `#FFFFFF` unboxed form (`sign in.`, uppercase mono field labels, sharp inputs, full-width `#6E0000` button, `#8E1010` error text). Stacks cleanly on mobile with a compact top burgundy bar.
- **Admin Shell (`/admin/*`):** Slim solid `#6E0000` left sidebar (`220px` desktop, collapsible top bar on mobile) with white uppercase nav (`Overview`, `Blogs`, `Projects`, `Skills`, `About`, `Homepage`, `Settings`) and `Log out` anchored at bottom. Main workspace on `#FAF7F6`.
- **Dashboard (`/admin`):** Open metric strip separated by vertical hairline rules (oversized burgundy `Archivo 900` numerals above mono labels), ruled quick links, flat activity ledger.
- **CRUD Tables & Forms:** Sharp white ledger tables framed by `1px` rules, `#F6EEED` tint headers, text status indicators (`PUBLISHED` solid square dot vs. `DRAFT` outlined dot), underlined row actions (`Edit`, `Publish`, `Delete`), side-by-side `WRITE`/`PREVIEW` Markdown editor sharing the blog article prose styles.
