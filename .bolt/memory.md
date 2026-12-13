# Project memory

## Product intent & audience

- **truenorthtradr**: trading-focused site (performance, achievements, skills, prop firms, resources, about/contact, Blog). Audience: traders evaluating performance and prop firm info.
- Blog: posts list + per-post pages backed by a `blog posts` Supabase table.

## Brand personality & voice

- Main site has a **terminal-style identity** (header design). Promo work deliberately contrasts with this.
- Blog follows existing list-page conventions (cards with cover image, date, title, excerpt); friendly empty/error states.

## Visual design & UX direction

- **Header**: desktop mega-menu with three dropdown groups (Trading, Prop Firms, Resources) + top-level links (Home, About, Contact, Blog), mobile drawer (Blog under "Info"), command palette, stats button.
- **Footer**: simple link list; Blog first link.
- **Openmarket promo** (standalone identity, homepage, between partner banner and stats section):
  - Compact vertical height (user found original too tall); "borrowed design style blend" per user's direction.
  - Headline and subheadline both read **"THE WORLDS CANVAS"** in all caps (user-approved copy replacing earlier sample placeholders).
  - **Must adapt to light and dark mode** — user rejected fixed dark-only palette (charcoal + coral). Now uses mode-aware surfaces, readable text, coral accents.
  - Logo (`/lovable-uploads/openmarket_logo.jpeg`) shown in original colors — a prior white-inversion filter hid it; do not apply color filters to it.
  - Labeled "Sponsored." Scoped via styles appended to global CSS (Tailwind site); responsive; doesn't obstruct navigation.
  - **Global "zero animation" policy**: transitions forced to 0s — design must not depend on animation.

## Decisions, constraints & rationale

- Promo driven by `src/data/openmarket-promo.ts`; activated with user-supplied Openmarket destination link (ref param), opens in new tab. Do not invent Openmarket claims.
- Blog post pages: slug routes with cover image, full text, OG-style share/search previews.
- Promo styles appended at end of CSS file to avoid touching existing site styles.
- No typecheck script in project; standard check was added for verification.
- Framework note: DEFAULT_TO_DEV.

## Open questions & assumptions

- Visual check still needed: compact promo band (light/dark modes) and blog styling.
- Blog content: confirm Supabase `blog posts` table is populated; "no posts yet" state currently shows.
- Confirm promo placement (homepage only currently) vs. other pages.
- Confirm mobile drawer placement ("Info" group) for Blog link long-term.