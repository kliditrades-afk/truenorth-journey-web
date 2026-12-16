# Project memory

## Product intent & audience

- **truenorthtradr**: trading-focused site (performance, achievements, skills, prop firms, resources, about/contact, Blog). Audience: traders evaluating performance and prop firm info.
- Blog: posts list + per-post pages backed by a `blog posts` Supabase table.
- Existing prop firm discount codes page is a promotion target from blog content.

## Brand personality & voice

- Main site has a **terminal-style identity** (header design). Promo work deliberately contrasts with this.
- Blog follows existing list-page conventions (cards with cover image, date, title, excerpt); friendly empty/error states.
- Blog promo must feel **subtle and understated** — no marketing copy, just logos + code label.

## Visual design & UX direction

- **Header**: desktop mega-menu with three dropdown groups (Trading, Prop Firms, Resources) + top-level links (Home, About, Contact, Blog), mobile drawer (Blog under "Info"), command palette, stats button.
- **Footer**: simple link list; Blog first link.
- **Blog promo (post-only footer strip)**: row of prop firm logos + understated code label; only at bottom of individual posts, not index. No headline/CTA; logos fully dynamic from discount records; compact, responsive.
- **Openmarket promo** (standalone identity, homepage, between partner banner and stats): compact vertical band; headline and subheadline both "THE WORLDS CANVAS" (user-approved); light/dark adaptive with coral accents; logos in original colors, no filters; labeled "Sponsored"; styles scoped via appends to global CSS.
- **Global "zero animation" policy**: transitions forced to 0s — design must not depend on animation.
- **Boot fallback UI**: small "truenorthtradr — Loading…" screen inside page container; on stall, "Still stuck? Refresh the page" link. No blank white page on load failure.
- **Error boundary**: top-level React error boundary around root shows "Something went wrong" screen with refresh button instead of white screen. Keep styling/layout unchanged when touching boot-related code.

## Decisions, constraints & rationale

- Blog post-footer promo reduced to minimal form (logo row + code label) per user request for subtlety.
- No hard-coded firm list or logo limit — discount records drive display.
- Promo styles appended at end of CSS file to avoid touching existing styles.
- **Caching strategy**: page shell has explicit revalidation (browsers re-check HTML before reuse); version-stamped assets cached long-lived — fixes stale-page failures from outdated cached HTML pointing at missing hashed files.
- **Performance optimization (in progress)** — root cause: ~740 KB main app file (~225 KB over network) blocks first paint, plus heavy homepage images:
  - Move animation engine out of initial bundle; split chat widget library and icon collection into on-demand chunks.
  - Serve above-the-fold images (portrait ~137 KB, Trading Pit banner ~162 KB) as right-sized modern-format versions (webp twins exist but unused); lazy-load below-fold images.
  - Preload main app file and hero image in page shell.
  - Convert homepage stats/achievements charting stack (~510 KB) to on-demand loading (pattern exists for skills/about/contact).
  - Verify via entry-file size and first-paint KB before/after.
- **Safari/WebKit compatibility fixes applied** (user report: blank white screen on Safari initial load, Chrome fine):
  - Build target set to `'es2019'` in Vite config. `@vitejs/plugin-legacy` deliberately skipped — polyfill payload would worsen known slowness; target covers recent Safari versions.
  - Fixed real crasher: three `window.scrollTo({ behavior: "instant" })` calls replaced with universally supported equivalent.
  - Storage access during startup (scroll position hook) wrapped in safe try/catch so Private Browsing/ITP `SecurityError` can't crash boot; Supabase client was already storage-safe.
  - Audit cleared: no regex lookbehinds, no `.at()`/`.toSorted()`/`structuredClone`-style APIs, all dates parsed from proper ISO timestamps.
  - All fixes applied with zero styling/layout/functional changes per user instruction.
- No typecheck script in project; standard check added for verification.
- Framework note: DEFAULT_TO_DEV.

## Open questions & assumptions

- **Safari**: confirm white screen resolved after deploy; if it persists, es2019 target may not be enough (may need legacy plugin or deeper root-cause — possible remaining culprit is unparseable bundle syntax).
- Performance: user's perceived slowness — first visit vs. repeat visits (does repeat-visit payload need trimming)? Is permanent removal of the animation library acceptable, or keep available for future re-enable?
- Visual check still needed: simplified post-footer logo strip (light/dark), Openmarket compact band, boot fallback screen, error boundary screen.
- Confirm Supabase `blog posts` table is populated; "no posts yet" state currently shows.
- Confirm Openmarket promo placement (homepage only) vs. other pages; mobile drawer "Info" placement for Blog long-term.
- Verify discount records return logos for all intended firms; confirm satisfaction with minimal strip.
- Verify caching change works post-deploy (stale-visitor recovery).