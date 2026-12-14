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
- **Blog promo (post-only footer strip)**: promo appears **only at the bottom of individual blog posts — not on the blog index**.
  - Final form (user-simplified): just a row of available **prop firm logos** followed by the understated **"CODE: TRADR"** label. All prior editorial copy and linking removed — no headline, no description, no CTA link.
  - Logos are fully **dynamic from discount records** with **no display cap** — any newly added firm with a logo appears automatically.
  - Compact, responsive, consistent with "more subtle" requirement.
- **Openmarket promo** (standalone identity, homepage, between partner banner and stats section):
  - Compact vertical height; "borrowed design style blend."
  - Headline and subheadline both read **"THE WORLDS CANVAS"** in all caps (user-approved copy).
  - **Must adapt to light and dark mode** — mode-aware surfaces, readable text, coral accents.
  - Logo (`/lovable-uploads/openmarket_logo.jpeg`) shown in original colors — no color filters.
  - Labeled "Sponsored." Styles scoped via appends to global CSS (Tailwind site).
  - **Global "zero animation" policy**: transitions forced to 0s — design must not depend on animation.

## Decisions, constraints & rationale

- Blog post-footer promo reduced to its most minimal form: logo row + code label only; copy and destination link stripped per user request for subtlety.
- No hard-coded firm list or logo limit — discount records drive the display, so new firms auto-appear.
- Blog post pages: slug routes with cover image, full text, OG-style share/search previews.
- Promo styles appended at end of CSS file to avoid touching existing site styles.
- No typecheck script in project; standard check added for verification. Build and type checks pass after latest promo change.
- Framework note: DEFAULT_TO_DEV.

## Open questions & assumptions

- Visual check still needed: simplified post-footer logo strip (light/dark modes), and Openmarket compact band.
- Blog content: confirm Supabase `blog posts` table is populated; "no posts yet" state currently shows.
- Confirm Openmarket promo placement (homepage only currently) vs. other pages.
- Confirm mobile drawer placement ("Info" group) for Blog link long-term.
- Verify discount records return logos for all intended firms; confirm user is satisfied with the minimal strip once reviewed.