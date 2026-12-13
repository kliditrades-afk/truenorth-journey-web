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
  - Dark charcoal + hot coral palette, angled zipper-tear stripe, uppercase display type, giant ghost "OPENMARKET" watermark; labeled "Sponsored."
  - Scoped via styles appended to global CSS (Tailwind site); responsive; doesn't obstruct navigation.
  - **Global "zero animation" policy**: transitions forced to 0s — design must not depend on animation.
- Promo pattern: standalone config-driven component with its own visual identity, hidden until a destination URL exists.

## Decisions, constraints & rationale

- Promo driven by `src/data/openmarket-promo.ts`. **Now activated**: destination URL set to the user-supplied Openmarket link (with ref parameter); badge logo wired to `/lovable-uploads/openmarket_logo.jpeg`; sample copy in place: headline `SAMPLE OPENMARKET HEADLINE`, placeholder description flagged for replacement, CTA `VISIT OPENMARKET`. Link opens in a new tab. Sample copy must be replaced with approved copy — do not invent Openmarket claims.
- Blog post pages: slug routes with cover image, full text, OG-style share/search previews.
- Promo styles appended at end of CSS file to avoid touching existing site styles.
- Framework note: DEFAULT_TO_DEV.

## Open questions & assumptions

- Visual check still needed: promo band (now visible with logo/link) and blog styling.
- Blog content: confirm Supabase `blog posts` table is populated; "no posts yet" state currently shows.
- User must supply approved Openmarket copy to replace the sample placeholders.
- Confirm promo placement (homepage only currently) vs. other pages.
- Confirm mobile drawer placement ("Info" group) for Blog link long-term.