# Project memory

## Product intent & audience

- **truenorthtradr**: trading-focused site (performance, achievements, skills, prop firms, resources, about/contact, Blog). Audience: traders evaluating performance and prop firm info.
- Blog: posts list + per-post pages backed by a `blog posts` Supabase table.
- Existing prop firm discount codes page is a promotion target from blog content.
- Preview-auth broker exists with trusted-origin checks; Supabase `persistSession`/`autoRefreshToken` remain on.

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
- **Error boundary**: top-level React error boundary around root. Fallback shows error name, message, and first lines of component stack/stack, plus **Copy Error** button (clipboard fallback for Safari) and **Refresh** button. Keep styling/layout unchanged when touching boot-related code.

## Decisions, constraints & rationale

- Blog post-footer promo reduced to minimal form (logo row + code label) per user request for subtlety.
- No hard-coded firm list or logo limit — discount records drive display.
- Promo styles appended at end of CSS file to avoid touching existing styles.
- **Caching strategy**: page shell has explicit revalidation; version-stamped assets cached long-lived — fixes stale-page failures from outdated cached HTML pointing at missing hashed files.
- **Performance optimization (in progress)** — root cause: ~740 KB main app file (~225 KB over network) blocks first paint, plus heavy homepage images:
  - Move animation engine out of initial bundle; split chat widget library and icon collection into on-demand chunks.
  - Serve above-the-fold images (portrait ~137 KB, Trading Pit banner ~162 KB) as webp; lazy-load below-fold images; preload main app file and hero image.
  - Convert homepage stats/achievements charting stack (~510 KB) to on-demand loading (pattern exists for skills/about/contact).
  - Verify via entry-file size and first-paint KB before/after.
- **iOS Safari SecurityError — root cause identified and fixed**: the Supabase session storage adapter (`previewAuthStorage.ts`) probed storage with a read-only check, but on iOS (Private Browsing / blocked storage) reads can succeed while **writes throw "The operation is insecure"**; the Supabase session write during blog-page render crashed the Navigation component. Fix: adapter probes a real write/read-back/removal before trusting browser storage; every operation individually guarded; in-memory fallback preserves the session per-visit when persistence is blocked.
- **Related hardening**: `BlogFieldKit.tsx` logo-strip request now catches network failures explicitly (no unhandled rejections).
- **Storage adapter test suite** (`scripts/test-storage-adapter.mjs`): 12 assertions covering five simulated failure conditions + normal operation; excluded from lint (Node script).
- **Safari/WebKit fixes already applied**: Vite build target `'es2019'` (`@vitejs/plugin-legacy` deliberately skipped — polyfill payload would worsen slowness); three `window.scrollTo({ behavior: "instant" })` calls replaced with universally supported equivalent; startup storage access wrapped in safe try/catch.
- **iOS Safari runtime audit (done, clean)**: all data fetches handle network errors/non-OK responses/empty fields; no risky `new URL()`/`RegExp()`/query-param parsing; date parsing on proper ISO timestamps; browser-API usage guarded; global `unhandledrejection` logger added so background promise failures surface.
- All boot/storage fixes: zero styling/layout/functional change per user instruction.
- No typecheck script in project; standard check added for verification. Remaining ~25 lint errors are pre-existing in untouched files.
- Workspace not connected to GitHub — changes go live on next publish; stale cached pages may require force-refresh before retesting post-deploy.

## Open questions & assumptions

- **Needs real-device verification** (no iPhone in environment): open `/blog` and an article on iOS Safari + iOS Chrome, both by direct URL and via homepage navigation, after publish. Cached pages may show the old error until force-refresh/cache expiry.
- If the storage fix doesn't fully resolve iOS crashes, next step is reading the diagnostic error screen's copied error text.
- Performance: first visit vs. repeat visit slowness? Is permanent removal of the animation library acceptable, or keep for future re-enable?
- Visual check still needed: simplified post-footer logo strip (light/dark), Openmarket compact band, boot fallback screen, diagnostic error screen.
- Confirm Supabase `blog posts` table is populated; "no posts yet" state currently shows.
- Confirm Openmarket promo placement (homepage only) vs. other pages; mobile drawer "Info" placement for Blog long-term.
- Verify discount records return logos for all intended firms; confirm satisfaction with minimal strip.
- Verify caching change works post-deploy (stale-visitor recovery).