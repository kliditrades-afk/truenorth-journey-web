

## Why the Homepage Loads Slowly

The raw HTML you see (the screenshot) is pre-rendered SEO content inside `index.html`. It stays visible until React finishes downloading and executing all JavaScript. The problem: **all 7 page routes are eagerly imported in `App.tsx`**, meaning the browser must download code for every page before React can replace that raw HTML with the actual app.

This is purely a bundle size issue, not internet speed.

## What Changes

### 1. Lazy-load page routes in `App.tsx`
Convert the 6 non-homepage page imports to `React.lazy()` with a `Suspense` wrapper. The homepage (`Index`) stays eager since it's the landing page. This removes hundreds of KB from the initial load.

**Before:** All pages downloaded upfront
**After:** Only `Index` page code loads initially; other pages load on navigation

### 2. Add loading fallback
Wrap routes in `<Suspense>` with a lightweight spinner/skeleton so users see a clean loading state instead of a blank screen when navigating to lazy-loaded pages.

## Files Changed
- **`src/App.tsx`** — Replace eager imports of `MoreAchievements`, `TradingPlatforms`, `Discounts`, `PropExperience`, `BadPropRules`, `DetailedStats` with `React.lazy()`. Add `Suspense` boundary around routes.

## Impact
- Initial JS payload reduced significantly (DetailedStats alone is ~71KB + recharts ~219KB)
- The pre-rendered HTML gets replaced faster because React boots sooner
- No visual or functional changes to the site

