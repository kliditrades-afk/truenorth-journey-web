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
- **Error boundary**: top-level React error boundary around root. Fallback screen now doubles as a diagnostic tool: clean readable box showing error name, message, and first lines of component stack/stack, plus **Copy Error** button (with clipboard fallback for Safari restrictions, "Copied" confirmation) and **Refresh** button. Keep styling/layout unchanged when touching boot-related code.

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
- **Safari/WebKit compatibility fixes applied** (user report: blank white screen on Safari initial load, Chrome fine):
  - Build target `'es2019'` in Vite config; `@vitejs/plugin-legacy` deliberately skipped (polyfill payload would worsen slowness).
  - Fixed real crasher: three `window.scrollTo({ behavior: "instant" })` calls replaced with universally supported equivalent.
  - Storage access during startup wrapped in safe try/catch (Private Browsing/ITP `SecurityError` can't crash boot).
- **iOS Safari runtime audit (done, clean)**:
  - All data fetches handle network errors, non-OK responses, and empty/null fields — no unguarded `.map()`/`.filter()`/`.length` on fetched data.
  - No risky `new URL()`/`RegExp()`/WhatsApp/query-param parsing; date parsing all on proper ISO timestamps.
  - All browser-API usage (`navigator.share`, `matchMedia`, observers) properly guarded or universally supported.
  - Added global `unhandledrejection` logger so background promise failures surface instead of vanishing silently.
  - All fixes zero styling/layout/functional change per user instruction.
- No typecheck script in project; standard check added for verification.
- Framework note: DEFAULT_TO_DEV.

## Open questions & assumptions

- **iOS Safari crash root cause still unknown** — awaiting copied error text from diagnostic fallback screen after deploy; exact name/message/stack will identify the failing line.
- **Safari white screen**: confirm resolved after deploy; if es2019 target isn't enough, may need legacy plugin or deeper root-cause.
- Performance: first visit vs. repeat visit slowness? Is permanent removal of the animation library acceptable, or keep for future re-enable?
- Visual check still needed: simplified post-footer logo strip (light/dark), Openmarket compact band, boot fallback screen, diagnostic error screen.
- Confirm Supabase `blog posts` table is populated; "no posts yet" state currently shows.
- Confirm Openmarket promo placement (homepage only) vs. other pages; mobile drawer "Info" placement for Blog long-term.
- Verify discount records return logos for all intended firms; confirm satisfaction with minimal strip.
- Verify caching change works post-deploy (stale-visitor recovery).