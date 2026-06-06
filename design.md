# FounderAbility Design System

This document outlines the design system, color palette, typography, and component standards for the FounderAbility landing page.

## Core Aesthetic

The aesthetic is clean, professional, and accessible, inspired by a "calm forest" theme. It balances premium, modern design with a strong emphasis on readability and user comfort. Key characteristics include:

- **High Contrast:** Strong text-to-background contrast is a priority in both light and dark themes.
- **Generous Spacing:** Ample whitespace is used to create a calm, uncluttered feel.
- **Natural Colors:** The palette is based on deep greens, soft creams, and a crisp, dark ink for text.
- **Subtle Animation:** Animations are used to guide the user and add a layer of polish, but they are subtle and respect `prefers-reduced-motion`.

---

## Color Palette

Colors are defined as CSS variables and mapped in `tailwind.config`.

### Primary Palette

| Name         | Hex       | RGB         | Usage                                                              |
|--------------|-----------|-------------|--------------------------------------------------------------------|
| **Forest 950** | `#0A1F14` | `10 31 20`  | Darkest background, primarily for the footer.                      |
| **Forest 900** | `#1B4332` | `27 67 50`  | Primary dark background for sections and primary buttons.          |
| **Forest 800** | `#2D6A4F` | `45 106 79` | Italic accent text, secondary dark backgrounds.                    |
| **Forest 700** | `#40916C` | `64 145 108`| Section labels, interactive elements, and brighter text on dark BG.  |
| **Forest 500** | `#74C69D`| `116 198 157` | Accent graphics, like the hero squiggle and progress bars.         |
| **Forest 200** | `#D8F3DC` | `216 243 220` | Primary text color on dark backgrounds, light accents.             |
| **Forest 100** | `#EEFBF3` | `238 251 243` | Lightest green, used for gradient glows and card backgrounds.      |
| **Forest 50**  | `#F6FEF9` | `246 254 249` | Subtle hover states for white cards.                               |
| **Cream**      | `#FAFAF8` | `250 250 248` | Default page background color.                                     |
| **Ink**        | `#111827` | `17 24 39`  | Primary text color for headings and body copy on light backgrounds.|

### Accent Palette

- **Amber/Yellow:** Used for specific highlight badges (e.g., "Active" community status) to provide visual variety.
- **Rose/Red:** Used sparingly for avatar backgrounds to add warmth and differentiation.

---

## Typography

The typography is designed for clarity and a professional, editorial feel.

### Font Families

- **Display & Body:** **Plus Jakarta Sans**
  - Weights: `400` (Regular), `600` (Semibold), `700` (Bold), `800` (Extra Bold)
  - Usage: All headings, body copy, and UI text.
- **Accent:** **Fraunces**
  - Weights: `400italic`, `700italic`
  - Usage: Used for specific italicized words within headlines to add emphasis and brand personality (e.g., "actually needs", "built for"). Applied with the `.italic-accent` class.

### Typographic Scale

- **H1:** `text-5xl` or `text-[3.75rem]`, `font-bold`, `leading-[1.1]`.
- **H2:** `text-4xl` or `text-5xl`, `font-bold`, `leading-tight`.
- **Body/Subtext:** `text-base` or `text-lg`, using `text-ink/70` for high contrast on light backgrounds.
- **Section Labels:** `.section-label` class (`text-xs`, `font-bold`, `tracking-widest`, `uppercase`).

---

## Component Styling

### Buttons

- **Primary CTA:** `bg-forest-900`, `text-white`, `rounded-full`, with a `shadow-lg` and `hover:-translate-y-0.5` effect.
- **Secondary CTA:** `border-2 border-ink/15`, `text-ink`, `rounded-full`, with a `hover:border-forest-700` and `hover:text-forest-800` effect.

### Cards

- **Light Cards:** `bg-white`, `rounded-2xl` or `rounded-3xl`, `border border-forest-100`, with a `shadow-sm`. Hover states typically add a subtle lift (`hover:-translate-y-1`), increase shadow, and change the border color (`hover:border-forest-300`).
- **Dark Cards:** `bg-forest-900` or `bg-forest-800`, `rounded-2xl`, `border border-forest-700`. Body text is high-contrast `text-forest-100` or `text-forest-200`.

### Interactive Elements

- **FAQ Accordion:** Each item has a bottom border. The active item's body animates with `max-height`. The icon rotates from `+` to `×`.
- **"How It Works" Stepper:** The active step features a solid `bg-forest-900` circle with white text. Inactive steps are outlined. The corresponding panel on the right fades in.

---

## Layout & Spacing

- **Container:** The main content is constrained to a `max-w-6xl` container with `mx-auto` and `px-6`.
- **Section Padding:** Standard sections use `py-24` to ensure generous vertical spacing.
- **Grid Gap:** Standard grids use `gap-4` or `gap-5` for cards. The main two-column layouts use a larger `gap-16`.

---

## Animation

- **Entrance Animation:** Most page elements use the `.reveal` class. An `IntersectionObserver` adds a `.revealed` class when the element scrolls into view, triggering a fade-and-slide-up animation.
- **Staggering:** Grids of cards have a staggered delay applied to their entrance animation for a more dynamic "popcorn" effect.
- **Micro-interactions:**
  - **Bobbing Cards:** The two glassmorphism cards in the hero section use a `bob` CSS keyframe animation for continuous, subtle movement.
  - **Button Lifts:** Primary CTAs lift slightly on hover.
  - **Icon Scaling:** Some card icons use `group-hover:scale-110`.
- **Accessibility:** All animations are disabled if the user has `prefers-reduced-motion` enabled.
