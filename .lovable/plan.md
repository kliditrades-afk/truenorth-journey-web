# Navigation Header Redesign

## Current State

The nav is functional but visually flat — plain text links, basic hover states, a simple glass-morphism bar, and a utilitarian CTA button. The dropdowns are minimal popover boxes with no visual hierarchy or personality.

## Proposed Improvements

### 1. Logo polish

- Add a subtle rich silver metallic animated gradient shimmer on hover and a small logo icon/mark before the wordmark for brand recognition at small sizes.

### 2. Desktop nav link styling

- Replace flat text links with pill-shaped hover backgrounds that have a smooth sliding active indicator (an animated underline bar that moves between active items using `framer-motion`'s `layoutId`).
- Add subtle icon dots or colored indicators for active dropdown groups.

### 3. Dropdown panels — richer design

- Wider dropdown panels with item descriptions shown below each label (the `description` field already exists in the interface but is unused).
- Add subtle left-border accent color on hover for each item.
- Add a soft gradient header inside each dropdown showing the group name.
- Slightly staggered entrance animation for dropdown items.

### 4. CTA button upgrade

- Replace the flat primary button with a gradient button that has a glow effect on hover (`shadow-glow`), making it the clear visual focal point of the nav.
- Add a subtle pulse animation to draw attention.

### 5. Navbar itself

- Add a very subtle bottom gradient line (1-2px) using the primary color instead of the plain border, giving the header a premium edge.
- Increase height slightly from `h-16` to `h-[68px]` for more breathing room.

### 6. Mobile menu upgrade

- Add grouped sections with subtle dividers and group labels (Trading, Prop Firms, Resources) instead of a flat list.
- Add a gradient header area with the logo and close button.
- Subtle slide-in animation from the right (sheet-style) instead of accordion-drop.

---

## Technical Approach

### Files modified

- `**src/components/Navigation.tsx**` — Main redesign: richer dropdowns with descriptions, animated active indicator, gradient CTA, grouped mobile menu using Sheet component, gradient bottom border.
- `**src/index.css**` — Add a `.nav-glow-border` utility class for the gradient bottom line and a `.btn-glow` class for the CTA hover glow.

### Dependencies

- Uses existing `framer-motion` for the `layoutId` active indicator animation and mobile menu entrance.
- Uses existing Sheet component for the mobile slide-in menu.