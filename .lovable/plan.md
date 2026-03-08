# Design Improvement Suggestions

Here are several design upgrades that would elevate the site's visual polish and user experience, grouped by impact level.

---

## High Impact

### 1. Smooth page transitions

Currently, navigating between pages is an abrupt cut. Adding a fade/slide transition between routes would make the site feel much more polished and app-like. This uses `framer-motion`'s `AnimatePresence` wrapping the route outlet.

### 2. Scroll-to-top on navigation

When clicking internal links to other pages, the browser sometimes lands mid-page. Adding automatic scroll-to-top on route change ensures a clean entry point for every page.

---

## Medium Impact

### 4. Navigation — active route indicator animation

The nav currently swaps classes for the active state. Adding a sliding underline/pill indicator that animates between items (like a tab indicator) would feel more refined.

### 5. Section headers — consistent visual treatment

Some sections use `Badge + h2 + p`, others skip the badge or use different spacing. Standardizing all section intros with a shared `SectionHeader` component would create visual rhythm across the page.



### 7. Back-to-top button

On long pages (home, prop experience, detailed stats), a floating "back to top" button that appears after scrolling down would improve navigation, especially on mobile.

---

## Low Impact (Polish)

### 8. Skeleton loading states

The `Suspense` fallbacks currently show a spinner. Replacing with skeleton placeholders that match the layout shape (e.g., skeleton cards, skeleton stat boxes) would eliminate layout shift and feel more modern.

### 10. Image lazy loading with blur-up

Achievement certificate images and partner banners could use a blur-up placeholder effect (tiny base64 → full image) for smoother perceived loading.