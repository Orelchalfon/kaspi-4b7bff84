---
name: Kasp
description: Warm, calm, credible family money-education UI — cool-slate surfaces, one brand blue, a gold coin accent, Hebrew RTL.
colors:
  primary: "oklch(0.55 0.2 258)"
  primary-foreground: "oklch(0.99 0.01 258)"
  background: "oklch(0.99 0.004 264)"
  foreground: "oklch(0.22 0.03 264)"
  card: "oklch(1 0 0)"
  secondary: "oklch(0.96 0.006 264)"
  secondary-foreground: "oklch(0.35 0.04 264)"
  muted: "oklch(0.97 0.005 264)"
  muted-foreground: "oklch(0.55 0.02 264)"
  accent: "oklch(0.95 0.022 255)"
  accent-foreground: "oklch(0.4 0.1 258)"
  border: "oklch(0.92 0.006 264)"
  coin: "oklch(0.8 0.15 85)"
  coin-foreground: "oklch(0.28 0.08 85)"
  success: "oklch(0.66 0.15 154)"
  success-text: "oklch(0.5 0.13 154)"
  warning: "oklch(0.8 0.15 80)"
  destructive: "oklch(0.58 0.22 25)"
  navy-deep: "oklch(0.3 0.035 264)"
  viz-tasks: "oklch(0.62 0.19 258)"
  viz-quizzes: "oklch(0.66 0.14 80)"
  viz-gifts: "oklch(0.5 0.14 300)"
typography:
  display:
    fontFamily: "Rubik Variable, Rubik, Heebo, system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.1
  landing-display:
    fontFamily: "Rubik Variable, Rubik, Heebo, system-ui, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  landing-display-mobile:
    fontFamily: "Rubik Variable, Rubik, Heebo, system-ui, sans-serif"
    fontSize: "2.5rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Rubik Variable, Rubik, Heebo, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.2
  body:
    fontFamily: "Rubik Variable, Rubik, Heebo, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Rubik Variable, Rubik, Heebo, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.33
rounded:
  sm: "8px"
  md: "10px"
  lg: "12px"
  xl: "16px"
  "2xl": "20px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  touch: "44px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    rounded: "{rounded.md}"
    height: "36px"
    padding: "8px 16px"
  button-primary-touch:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    rounded: "{rounded.md}"
    height: "{spacing.touch}"
    padding: "8px 16px"
  button-outline:
    backgroundColor: "{colors.background}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.md}"
    height: "36px"
    padding: "8px 16px"
  button-ghost-hover:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-foreground}"
  input:
    backgroundColor: "{colors.background}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.md}"
    height: "{spacing.touch}"
    padding: "4px 12px"
  card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.xl}"
    padding: "24px"
  badge:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.secondary-foreground}"
    rounded: "{rounded.md}"
    padding: "2px 10px"
  nav-link-active:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.primary}"
    rounded: "{rounded.lg}"
---

# Design System: Kasp

## Overview

**Creative North Star: "The Piggy Bank Notebook"** — grounded in the clarity and trust of a family ledger.

Kasp feels warm, optimistic, and family-friendly while staying clean and credible as a financial-education product. The foundation is a cool, near-white slate canvas with a single confident brand blue; the warmth comes from one small gold coin accent and gentle rounded forms. Playful details — coins, savings progress — are used sparingly, as punctuation, never as the surface. The result appeals to parents, and stays appropriate for children and teenagers.

Mood: calm, trustworthy, friendly. Density is comfortable and mobile-first: single-column cards, generous 44px touch targets, numbers set in tabular figures so money lines up. Hebrew and RTL are the native condition: every layout uses logical start/end sides, and directional cues (back, next, progress fill) flip with the reading direction.

Confirmed visual anti-references: neon fintech/crypto gloss, and juvenile cartoon-heavy gamification.

**Key Characteristics:**
- Cool-slate neutrals plus exactly one brand blue; gold is reserved for coins.
- Soft rounded cards (12–16px) with a light lift, never heavy shadows.
- Rubik Variable throughout; Hebrew subset self-hosted.
- Tonal blue tints (not new hues) signal hover, selection, and active navigation.
- Light and dark themes share the same hue structure (blue 258, slate 264).

## Colors

A restrained cool-slate palette with one brand blue and one warm coin accent; semantic green and red appear only for money state.

### Primary
- **Kasp Blue** (oklch(0.55 0.2 258)): primary buttons, links, focus ring, active navigation, progress fills. Darkened from a lighter blue so white text on it meets AA (4.8:1). In dark mode it lifts to oklch(0.7 0.16 258).

### Secondary
- **Coin Gold** (oklch(0.8 0.15 85)): the coin icon and coin-related fills only. Its text partner **Coin Ink** (oklch(0.28 0.08 85)) is used for amounts on gold surfaces.

### Tertiary
- **Ledger Green** (oklch(0.66 0.15 154)): positive money state as icons and fills; for small text use **Ledger Green Text** (oklch(0.5 0.13 154), 5.4:1) since the fill alone is only 2.9:1.
- **Alert Red** (oklch(0.58 0.22 25)): destructive actions and errors.
- **Amber Notice** (oklch(0.8 0.15 80)): warnings.

### Neutral
- **Paper Slate** (oklch(0.99 0.004 264)): page background. **Card White** (oklch(1 0 0)) for cards and popovers.
- **Ink Slate** (oklch(0.22 0.03 264)): primary text. **Quiet Slate** (oklch(0.55 0.02 264)): secondary text.
- **Mist** (oklch(0.96 0.006 264)) secondary fills and muted surfaces; **Hairline** (oklch(0.92 0.006 264)) borders and inputs.
- **Blue Tint** (oklch(0.95 0.022 255)) with **Blue Tint Ink** (oklch(0.4 0.1 258)): hover and selected states.
- **Deep Navy** (oklch(0.3 0.035 264)): rare deep emphasis surfaces.
- Dark theme: near-black violet-slate (oklch(0.18 0.012 286)) background, cards at oklch(0.21 0.013 286), borders as white at 12%.

### Data visualization
Categorical series are theme tokens, in fixed order: Tasks = brand blue (oklch(0.62 0.19 258)), Quizzes = deep coin amber (oklch(0.66 0.14 80)), Gifts = violet (oklch(0.5 0.14 300)). Text never wears a series color.

### Named Rules
**The One Voice Rule.** Brand blue is the only interactive accent. Do not introduce a second action color.
**The Coin Rarity Rule.** Gold appears only where coins are meant. If a screen has more than a few gold elements, the coin has stopped meaning anything.
**The AA Text Rule.** Small colored text uses the `-text`/foreground variants; fill colors are for icons and surfaces.

## Typography

**Display / Body / Label Font:** Rubik Variable (fallback Rubik, Heebo, system-ui, sans-serif), self-hosted via `@fontsource-variable/rubik`; the Hebrew subset is preloaded.

**Character:** Rubik's softly rounded geometry reads friendly in both Hebrew and Latin without becoming childish; weight does the hierarchy work.

### Hierarchy
- **Display** (700, 2.25rem / 36px, ~1.1): large coin balances (`CoinAmount` xl) with tabular numerals.
- **Landing Display** (700, 2.5rem / 40px below `md`, 3.75rem / 60px from `md` up, line-height 1.1 then 1.08, tracking -0.025em, balanced wrapping): the public landing page's single `h1` only. It is a marketing headline, so it is deliberately larger than Display and never used inside the signed-in app.
- **Title** (600, 1.25rem / 20px, tight tracking): page `h1`s and card titles.
- **Body** (400, 0.875rem / 14px, 1.5): default UI text; inputs use 16px below `md` to prevent iOS zoom.
- **Label** (600, 0.75rem / 12px): badges, chips, secondary metadata.

### Named Rules
**The Tabular Money Rule.** Every amount uses `tabular-nums` so columns of coins align.

## Layout

Mobile-first single column inside a centered container (headers cap at `max-w-4xl`). Spacing follows Tailwind's 4px base: 8px inside compact controls, 16px between related items, 24px card padding. Page chrome is a sticky floating pill header below `md` collapsing into an animated menu. Lists use staggered entry. Minimum tappable size is 44×44px (`size="touch"`, `icon-touch`). All horizontal placement uses logical properties (`ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`); never `left`/`right`. Skeletons render inside the same container as loaded content so width never jumps.

## Elevation & Depth

A hybrid: hairline borders define surfaces, with a light lift for emphasis. Cards carry `shadow` (a soft, small drop); the floating header uses `shadow-lg` with `backdrop-blur` over `background/85`. Primary buttons use a faint `shadow`. Dark mode relies on tonal layering (card slightly lighter than page) rather than shadow.

### Named Rules
**The Light Lift Rule.** Elevation is subtle and constant; hover changes color, not height.

## Shapes

Soft, confident rounding from a single `--radius` of 0.75rem (12px): buttons and inputs 10px, cards 16px, header and hero containers 16–20px, badges 10px. Avatars and coin icons are circular. The landing CTA uses an animated conic gradient border (grey → silver → brand blue) and is the one decorative exception.

## Components

### Buttons
- **Shape:** gently rounded (10px).
- **Primary:** Kasp Blue fill, near-white text, faint shadow, 36px high (44px `touch` variant for primary mobile taps); hover darkens to 90% opacity.
- **Outline / Secondary / Ghost:** outline uses a hairline border on page background; secondary is Mist; ghost reveals Blue Tint on hover. Destructive uses Alert Red.
- **Focus:** visible ring in brand blue (`focus-visible:ring`).

### Cards / Containers
- **Corner Style:** 16px. **Background:** Card White over Paper Slate. **Border:** 1px hairline. **Shadow:** light lift. **Padding:** 24px header/content.

### Inputs / Fields
- **Style:** hairline border, transparent fill, 10px radius, 44px high on touch surfaces. **Focus:** 1px brand-blue ring. **Error:** `Alert` below the field, `aria-invalid` plus `aria-describedby`.

### Chips / Badges
- Small 10px-radius labels in Mist, brand blue, or red; semibold 12px.

### Navigation
- Floating pill header: logo mark on a Blue Tint tile, links as rounded-lg with muted text; active link in Blue Tint with brand-blue semibold text. Mobile: animated menu toggle, every link has a leading icon. Back arrows point right, forward arrows point left.

### Coin Amount (signature)
- Gold coin icon beside a bold tabular number; tone variants for default, success, muted, primary, destructive; optional animated count.

### Approve and Split (landing signature)
- `components/landing/ApproveDemo.tsx`: the visitor sets a savings percentage and approves a task; ten coins travel from the tray to the wallet and savings pots. The one authored motion on the landing page, so the sections around it do not animate in. Amounts come from `lib/split-reward.ts` (savings round down, like the backend). A brand-blue ring marks a coin bound for savings. Reduced motion: coins change place without travelling.

### Tutor Avatar
- `components/tutor-avatar.tsx`: a matte Kasp Blue ball with two white pill eyes, its face held in a pocket rim echoing the Kasp mark. The same face on the landing page and the child call screen. Its eyes slide over the ball to follow the pointer and glance around on their own without one; slow blue light drifts inside, faint rings pulse outward, and it blinks. All still under reduced motion. Speaking and thinking cues come from the glow around it. Re-render with `tools/tutor-avatar/render.py` (Blender).

### Progress
- Directional bars use a plain-width div or `origin-right` + `scaleX` so they fill from the start edge in RTL.

## Do's and Don'ts

### Do:
- **Do** keep brand blue as the only action color and gold only for coins.
- **Do** use logical sides (`ms-`, `pe-`, `start-`) everywhere; flip arrow directions for RTL.
- **Do** give every tappable element at least 44×44px and a visible focus ring.
- **Do** use `text-success-text` for small green text and confirm every money move before it happens.
- **Do** respect `prefers-reduced-motion`; motion stays brief and purposeful.

### Don't:
- **Don't** use neon gradients, glassy fintech gloss, or crypto-style glow.
- **Don't** use cartoon mascots, confetti-heavy gamification, or childish illustration styling.
- **Don't** use `left`/`right`/`ml-`/`mr-`, or the shadcn `Progress` for directional fills in RTL.
- **Don't** put series colors on text or add a second interactive accent.
- **Don't** show "Kaspi" or "KidCoin" in visible branding; the public name is Kasp.
