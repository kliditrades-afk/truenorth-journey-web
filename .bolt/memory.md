# Project memory

## Product intent & audience

- **truenorthtradr**: trading-focused site (performance, achievements, skills, prop firms, resources, about/contact, Blog). Audience: traders evaluating performance and prop firm info.
- Blog: posts list + per-post pages backed by a `blog posts` Supabase table.
- Existing prop firm discount codes page exists and is a promotion target from blog content.

## Brand personality & voice

- Main site has a **terminal-style identity** (header design). Promo work deliberately contrasts with this.
- Blog follows existing list-page conventions (cards with cover image, date, title, excerpt); friendly empty/error states.
- Blog promo must feel **subtle and understated** — no marketing copy, just logos + code label.

## Visual design & UX direction

- **Header**: desktop mega-menu with three dropdown groups (Trading, Prop Firms, Resources) + top-level links (Home, About, Contact, Blog), mobile drawer (Blog under "Info"), command palette, stats button.
- **Footer**: simple link list; Blog first link.
- **Blog promo (post-only footer strip)**: appears **only at the bottom of individual blog posts — not on the blog index**. Final form: row of prop firm logos + understated code label; no headline, description, or CTA link. Logos fully dynamic from discount records, no display cap. Compact, responsive.
- **Openmarket promo** (standalone identity, homepage, between partner banner and stats section): compact vertical height; headline and subheadline both read "THE WORLDS CANVAS" (user-approved); must adapt to light/dark mode with coral accents; logo shown in original colors, no filters; labeled "Sponsored"; styles scoped via appends to global CSS.
- **Global "zero animation" policy**: transitions forced to 0s — design must not depend on animation.
- **Boot fallback UI**: small "truenorthtradr — Loading…" screen inside the page container while the app starts; if startup doesn't complete within a few seconds, a "Still stuck? Refresh the page" link appears. No blank white page even on load failure.

## Decisions, constraints & rationale

- Blog post-footer promo reduced to its most minimal form (logo row + code label) per user request for subtlety.
- No hard-coded firm list or logo limit — discount records drive display.
- Promo styles appended at end of CSS file to avoid touching existing styles.
- **Caching strategy**: hosting rules set explicit revalidation for the page shell (browsers always re-check the HTML file before reuse) while version-stamped assets keep long-lived caching — fixes stale-page loading failures (e.g., UK visitor with outdated cached HTML pointing at missing hashed files).
- **Resilience rationale**: loading/stuck fallback ensures failed loads are user-recoverable (one-click refresh) rather than a blank page; deployed fix takes effect for previously-cached visitors after one manual refresh.
- No typecheck script in project; standard check added for verification. Build and type checks pass.
- Framework note: DEFAULT_TO_DEV.

## Open questions & assumptions

- Visual check still needed: simplified post-footer logo strip (light/dark), Openmarket compact band, and new boot fallback screen.
- Confirm Supabase `blog posts` table is populated; "no posts yet" state currently shows.
- Confirm Openmarket promo placement (homepage only currently) vs. other pages.
- Confirm mobile drawer placement ("Info" group) for Blog link long-term.
- Verify discount records return logos for all intended firms; confirm user satisfaction with minimal strip.
- Confirm caching change works as expected after deploy (stale-visitor recovery).