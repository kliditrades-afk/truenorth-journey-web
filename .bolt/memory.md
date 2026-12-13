# Project memory

## Product intent & audience

- **truenorthtradr**: trading-focused site (performance, achievements, skills, prop firms, resources, about/contact). Audience: traders evaluating performance and prop firm info.
- Now includes a **Blog** (posts list + per-post pages) backed by a `blog posts` Supabase table; data layer and setup SQL existed, pages/routes were added this turn.

## Brand personality & voice

- Main site has a **terminal-style identity** (see header design). Promo work deliberately contrasts with this.
- Blog follows existing list-page conventions (cards with cover image, date, title, excerpt); friendly empty/error states.

## Visual design & UX direction

- **Header**: desktop mega-menu with three dropdown groups (Trading, Prop Firms, Resources) + top-level links (Home, About, Contact, now Blog), mobile drawer (Blog lives under "Info"), command palette, stats button.
- **Footer**: simple link list; Blog added as first link.
- **Openmarket promo** (standalone identity, mounted on homepage between partner banner and stats section):
  - Dark charcoal + hot coral palette, angled zipper-tear stripe, uppercase display type, giant ghost "OPENMARKET" watermark; labeled "Sponsored."
  - Fully scoped via styles appended to the global CSS file (Tailwind site) so its identity stays separate from the terminal look.
  - Responsive (stacks on mobile); does not obstruct content/navigation.
  - **Global "zero animation" policy**: transitions forced to 0s — design features must not depend on animation.
- Promotional design pattern established: standalone config-driven promo component with its own scoped visual identity, hidden until a destination URL is provided.

## Decisions, constraints & rationale

- Promo content driven entirely by one editable file, `src/data/openmarket-promo.ts`, with editable placeholders: logo/image, headline, description, CTA text, destination URL. All values empty/placeholder; promo section stays hidden until a destination URL is set. Do not invent Openmarket claims or URLs.
- Blog post pages use slug routes with cover image, full text, and share/search previews (OG-style).
- Promo styles appended at end of CSS file to avoid touching existing site styles; rest of the site preserved.
- Framework note: DEFAULT_TO_DEV.

## Open questions & assumptions

- Visual preview not possible in build environment — blog page and promo band styling still need a manual visual check by the user.
- Blog content: confirm Supabase `blog posts` table is populated; "no posts yet" state currently shows.
- Openmarket promo awaits user-provided approved copy/logo/URL; confirm placement (currently homepage) and whether it should appear on other pages.
- Confirm mobile drawer placement ("Info" group) for Blog link is preferred long-term vs. top-level in drawer.