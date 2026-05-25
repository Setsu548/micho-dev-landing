---
name: Technical Precision
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#393939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1b1b1b'
  surface-container: '#1f1f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353535'
  on-surface: '#e2e2e2'
  on-surface-variant: '#bfc8c7'
  inverse-surface: '#e2e2e2'
  inverse-on-surface: '#303030'
  outline: '#899391'
  outline-variant: '#3f4948'
  surface-tint: '#95d1ce'
  primary: '#95d1ce'
  on-primary: '#003735'
  primary-container: '#004b49'
  on-primary-container: '#7ebab7'
  inverse-primary: '#2a6865'
  secondary: '#e9c349'
  on-secondary: '#3c2f00'
  secondary-container: '#af8d11'
  on-secondary-container: '#342800'
  tertiary: '#fab896'
  on-tertiary: '#4e250e'
  tertiary-container: '#64371e'
  on-tertiary-container: '#e1a181'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#b1eeea'
  primary-fixed-dim: '#95d1ce'
  on-primary-fixed: '#00201f'
  on-primary-fixed-variant: '#084f4d'
  secondary-fixed: '#ffe088'
  secondary-fixed-dim: '#e9c349'
  on-secondary-fixed: '#241a00'
  on-secondary-fixed-variant: '#574500'
  tertiary-fixed: '#ffdbcb'
  tertiary-fixed-dim: '#fab896'
  on-tertiary-fixed: '#341100'
  on-tertiary-fixed-variant: '#693b22'
  background: '#131313'
  on-background: '#e2e2e2'
  surface-variant: '#353535'
typography:
  display-lg:
    fontFamily: Hanken Grotesk
    fontSize: 56px
    fontWeight: '700'
    lineHeight: 64px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Hanken Grotesk
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Hanken Grotesk
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Hanken Grotesk
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Hanken Grotesk
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-lg:
    fontFamily: Hanken Grotesk
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.05em
  label-sm:
    fontFamily: Hanken Grotesk
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 8px
  container-max-width: 1280px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 40px
  stack-xs: 4px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
  stack-xl: 64px
---

## Brand & Style

This design system targets high-end technical environments, developer tools, and fintech platforms where precision and authority are paramount. The brand personality is sophisticated, nocturnal, and highly focused, aiming to evoke a sense of "quiet luxury" within a professional context.

The aesthetic follows a **Modern/Minimalist** approach with a heavy emphasis on high-contrast functionality. By utilizing a pure black foundation, the UI eliminates visual noise, allowing the Deep Teal to establish a structured technical atmosphere while Gold accents provide immediate visual hierarchy for critical actions and premium status indicators. The overall feel is "ultra-dark," prioritizing legibility and reduced eye strain for power users.

## Colors

The palette is anchored by a pure **Black (#000000)** background to achieve maximum depth and contrast. 

*   **Primary (Deep Teal):** Used for structural elements, container backgrounds, and subtle branding. Tints of this teal create the "Surface" hierarchy, moving from pure black to increasingly lighter teal-infused grays to signify elevation.
*   **Secondary (Gold):** Reserved strictly for primary Call-to-Actions (CTAs), active states, and "Premium" tier features. It should be used sparingly to maintain its impact.
*   **Contrast Strategy:** Text on pure black surfaces should be pure white or high-tint teal for readability. Text on Gold surfaces must use a dark, near-black teal to ensure AAA accessibility.

## Typography

This design system utilizes **Hanken Grotesk** across all roles to maintain a sharp, contemporary, and technical feel. 

*   **Headlines:** Utilize tighter letter-spacing and heavier weights to command attention against the dark background.
*   **Body Text:** Standardized at 16px for optimal legibility. In ultra-dark mode, avoid pure white for long-form body text; use a slightly muted off-white (Teal-tinted) to prevent "halation" or visual vibration.
*   **Labels:** Labels and captions use increased letter-spacing and semi-bold weights, often presented in Uppercase for a more "instrumental" or "dashboard" aesthetic.

## Layout & Spacing

The layout follows a **Fixed Grid** philosophy for desktop to maintain a sense of controlled, professional density, switching to a fluid model for mobile devices.

*   **Grid:** A 12-column grid is used for desktop (1280px max) with 24px gutters.
*   **Rhythm:** An 8px linear scale governs all padding and margin decisions.
*   **Responsive Behavior:** On mobile, margins reduce to 16px. Elements that occupy 3-4 columns on desktop should reflow to full-width or 2-column stacks on mobile.
*   **Density:** For technical interfaces, use the `stack-sm` (8px) and `stack-md` (16px) units primarily to keep information compact and efficient.

## Elevation & Depth

In an ultra-dark environment, shadows are ineffective. Instead, depth is communicated through **Tonal Layers** and **Low-Contrast Outlines**.

*   **Tonal Tiers:** As an object "rises" in the Z-axis, its surface becomes lighter. The background is pure black, while modals and floating menus use the `surface-highest` Deep Teal tint.
*   **Outlines:** All elevated containers (cards, dropdowns) must use a subtle 1px border. Use a low-opacity Deep Teal for standard elements and a very subtle Gold stroke (10-20% opacity) for "active" or "premium" elevated states.
*   **Inner Glow:** For primary buttons or active indicators, a very subtle top-edge highlight (0.5px) can be used to simulate a technical, backlit glass effect.

## Shapes

The shape language is **Soft (0.25rem)**. This subtle rounding maintains a professional, geometric rigor suitable for technical software while avoiding the harshness of sharp 90-degree corners. 

*   **Small Components:** Buttons, inputs, and tags use the base `rounded` (4px).
*   **Large Components:** Cards and main layout containers use `rounded-lg` (8px).
*   **Interaction:** Do not use pill shapes; maintain the consistent 4px/8px radius to reinforce the structural, grid-based nature of the design.

## Components

*   **Buttons:** Primary buttons are Gold with dark Teal text. Secondary buttons are outlined with Deep Teal and white text. Ghost buttons use white text with no background.
*   **Input Fields:** Surfaces should be `surface-low` with a 1px `surface-high` border. Upon focus, the border transitions to Gold. 
*   **Cards:** Use `surface-mid` backgrounds with no shadows. Distinguish sections within cards using 1px Deep Teal dividers.
*   **Chips/Tags:** Technical tags use a Deep Teal background with light teal text. "Premium" or "Priority" tags use a Gold border and Gold text.
*   **Lists:** Items are separated by subtle `surface-high` lines. Hover states should utilize a slight increase in surface brightness (moving from `surface-low` to `surface-mid`).
*   **Data Visualization:** For charts, use the Deep Teal as the baseline, with Gold for the primary data series. Use secondary Teal tints for comparative data.