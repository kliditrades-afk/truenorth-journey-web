

## Faster Detailed Rating Slide on Production (Netlify)

### Problem

The rating panel animates `width`, which triggers **layout reflow** on every frame. In Lovable's dev server (unoptimized, fewer assets), this is fast. On Netlify's production build (heavier bundle, more DOM), the browser struggles to recalculate layout 60 times/second — causing visible jank.

### Solution

Replace the `width` transition with a `transform`-based animation. Transforms are GPU-composited and skip the layout/paint pipeline entirely, making them equally fast in dev and production.

**Change in `src/pages/PropExperience.tsx`:**

- Give the rating panel a fixed width at all times, but use `transform: translateX(-100%)` + `overflow: hidden` on the parent to hide it off-screen
- Slide in with `transform: translateX(0)` — this is purely composited, no layout recalculation
- Keep the spring easing curve and opacity fade
- Use a wrapper div with `overflow: hidden` to clip the translated content

This replaces the current approach of animating `width` from `0px` to `180px/260px`.

### Files Changed

| File | Change |
|------|--------|
| `src/pages/PropExperience.tsx` | Replace width animation with transform-based slide using `translateX` |

