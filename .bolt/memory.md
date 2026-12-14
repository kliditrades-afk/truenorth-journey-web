# Project memory

## Product intent & audience

- **truenorthtradr**: trading-focused site (performance, achievements, skills, prop firms, resources, about/contact, Blog). Audience: traders evaluating performance and prop firm info.
- Blog: posts list + per-post pages backed by a `blog posts` Supabase table.
- Existing prop firm discount codes page exists and is a promotion target from blog content.

## Brand personality & voice

- Main site has a **terminal-style identity** (header design). Promo work deliberately contrasts with this.
- Blog follows existing list-page conventions (cards with cover image, date, title, excerpt); friendly empty/error states.
- Blog promotional content must feel **editorial, minimal, and understated** — "field kit"-style notes fit the site's research-workflow voice; must not read as marketing.

## Visual design & UX direction

- **Header**: desktop mega-menu with three dropdown groups (Trading, Prop Firms, Resources) + top-level links (Home, About, Contact, Blog), mobile drawer (Blog under "Info"), command palette, stats button.
- **Footer**: simple link list; Blog first link.
- **Blog promo (post-only footer strip)**: promo appears **only at the bottom of individual blog posts — not on the blog index** (user explicitly removed index promo).
  - Shows available **prop firm logos** followed by an understated **"CODE: TRADR"** label.
  - Logos come from the existing discount records (dynamic, not hard-coded), so footer stays current.
  - Compact, responsive, editorial styling consistent with the "not super telling of marketing" requirement.
- **Openmarket promo** (standalone identity, homepage, between partner banner and stats section):
  - Compact vertical height; "borrowed design style blend."
  - Headline and subheadline both read **"THE WORLDS CANVAS"** in all caps (user-approved copy).
  - **Must adapt to light and dark mode** — mode-aware surfaces, readable text, coral accents.
  - Logo (`/lovable-uploads/openmarket_logo.jpeg`) shown in original colors — no color filters.
  - Labeled "Sponsored." Styles scoped via appends to global CSS (Tailwind site).
  - **Global "zero animation" policy**: transitions forced to 0s — design must not depend on animation.

## Decisions, constraints & rationale

- Blog discount promo implemented as a shared post-footer strip (firm logos + code label) linking to the discount codes page; index-level promo was removed per user direction — keep promo inside posts only.
- Openmarket promo driven by `src/data/openmarket-promo.ts`; activated with user-supplied Openmarket destination link (ref param), opens in new tab. Do not invent Openmarket claims.
- Blog post pages: slug routes with cover image, full text, OG-style share/search previews.
- Promo styles appended at end of CSS file to avoid touching existing site styles.
- No typecheck script in project; standard check added for verification. Build and type checks pass after latest promo change.
- Framework note: DEFAULT_TO_DEV.

## Open questions & assumptions

- Visual check still needed: post-footer logo strip (light/dark modes), and Openmarket compact band.
- Blog content: confirm Supabase `blog posts` table is populated; "no posts yet" state currently shows.
- Confirm Openmarket promo placement (homepage only currently) vs. other pages.
- Confirm mobile drawer placement ("Info" group) for Blog link long-term.
- Confirm user is satisfied with post-footer promo styling/logos once reviewed; verify discount records return logos for all intended firms.