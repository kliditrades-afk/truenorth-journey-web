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
- **Blog promo (post-only footer strip)**: row of prop firm logos + understated code label; appears **only at the bottom of individual blog posts, not on the index**. No headline, description, or CTA. Logos fully dynamic from discount records, no display cap. Compact, responsive.
- **Openmarket promo** (standalone identity, homepage, between partner banner and stats section): compact vertical height; headline and subheadline both read "THE WORLDS CANVAS" (user-approved); adapts to light/dark mode with coral accents; logo in original colors, no filters; labeled "Sponsored"; styles scoped via appends to global CSS.
- **Global "zero animation" policy**: transitions forced to 0s — design must not depend on animation.
- **Boot fallback UI**: small "truenorthtradr — Loading…" screen inside the page container; if startup stalls, a "Still stuck? Refresh the page" link appears. No blank white page on load failure.

## Decisions, constraints & rationale

- Blog post-footer promo reduced to minimal form (logo row + code label) per user request for subtlety.
- No hard-coded firm list or logo limit — discount records drive display.
- Promo styles appended at end of CSS file to avoid touching existing styles.
- **Caching strategy**: hosting rules set explicit revalidation for the page shell (browsers always re-check HTML before reuse) while version-stamped assets keep long-lived caching — fixes stale-page loading failures (e.g., UK visitor with outdated cached HTML pointing at missing hashed files).
- **Performance optimization (in progress)** — root cause: ~740 KB main app file (~225 KB over network) must fully download before first paint, plus heavy homepage images:
  - Move animation engine out of initial bundle (mostly dead due to zero-animation policy); split chat widget library and icon collection into on-demand chunks.
  - Homepage above-the-fold images (portrait ~137 KB, Trading Pit banner ~162 KB) to be served as right-sized modern-format versions (webp twins already exist in upload folder but unused); lazy-loading for below-fold images.
  - Preload main app file and hero image in the page shell for faster perceived start.
  - Homepage stats/achievements sections pull ~510 KB charting stack into the entry file; convert to on-demand loading (pattern already used for skills/about/contact sections).
  - Verify via entry-file size and first-paint KB before/after, plus type checks and build.
- No typecheck script in project; standard check added for verification.
- Framework note: DEFAULT_TO_DEV.

## Open questions & assumptions

- Performance: user's perceived slowness — first visit vs. repeat visits (affects whether repeat-visit payload also needs trimming)? Is permanent removal of the animation library acceptable, or should it stay available for future re-enable?
- Visual check still needed: simplified post-footer logo strip (light/dark), Openmarket compact band, boot fallback screen.
- Confirm Supabase `blog posts` table is populated; "no posts yet" state currently shows.
- Confirm Openmarket promo placement (homepage only currently) vs. other pages.
- Confirm mobile drawer placement ("Info" group) for Blog link long-term.
- Verify discount records return logos for all intended firms; confirm user satisfaction with minimal strip.
- Confirm caching change works as expected after deploy (stale-visitor recovery).