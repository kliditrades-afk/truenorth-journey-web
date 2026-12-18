# truenorthtradr — iOS Blog Storage SecurityError Fix (Transfer Package)

This package transfers the audited fix for the iOS `SecurityError: The operation is insecure.`
crash on `/blog` and `/blog/:slug` into the repository:

    https://github.com/kliditrades-afk/truenorth-journey-web

The code in this package is the exact audited implementation. Do not regenerate or simplify it.

## Package contents

| File | Destination in the repository |
| --- | --- |
| `previewAuthStorage.ts` | `src/integrations/supabase/previewAuthStorage.ts` (replaces existing file) |
| `BlogFieldKit.tsx` | `src/components/BlogFieldKit.tsx` (replaces existing file) |
| `scripts/test-storage-adapter.mjs` | `scripts/test-storage-adapter.mjs` (new file) |
| `ios-storage-fix.patch` | Reference only — unified diff of the two modified files |

## Transfer steps

1. Clone the repository and base the work on the latest main branch:

   ```bash
   git clone https://github.com/kliditrades-afk/truenorth-journey-web.git
   cd truenorth-journey-web
   git checkout main
   git pull origin main
   ```

2. Create the dedicated fix branch:

   ```bash
   git checkout -b fix/ios-blog-storage-security
   ```

3. Copy the package files into their exact locations:

   ```bash
   cp previewAuthStorage.ts src/integrations/supabase/previewAuthStorage.ts
   cp BlogFieldKit.tsx src/components/BlogFieldKit.tsx
   mkdir -p scripts
   cp scripts/test-storage-adapter.mjs scripts/test-storage-adapter.mjs
   ```

   Alternatively apply the diff (it only touches the two modified files):

   ```bash
   git apply ios-storage-fix.patch
   cp scripts/test-storage-adapter.mjs scripts/test-storage-adapter.mjs
   ```

4. Install dependencies if needed, then run the storage adapter tests:

   ```bash
   node scripts/test-storage-adapter.mjs
   ```

   All 17 assertions must pass, ending with `ALL TESTS PASSED`.

5. Run the verification commands:

   ```bash
   npm run typecheck   # must pass with no errors
   npm run lint        # no NEW errors; ~34 pre-existing problems in untouched files
   npm run build       # must complete successfully
   ```

6. Review the git diff before committing:

   ```bash
   git diff
   git status
   ```

   Expected: exactly two modified files
   (`src/integrations/supabase/previewAuthStorage.ts`, `src/components/BlogFieldKit.tsx`)
   and one added file (`scripts/test-storage-adapter.mjs`).
   `src/integrations/supabase/client.ts` must show NO changes.

7. Commit and push the branch:

   ```bash
   git add src/integrations/supabase/previewAuthStorage.ts src/components/BlogFieldKit.tsx scripts/test-storage-adapter.mjs
   git commit -m "Fix iOS browser storage SecurityError on blog routes"
   git push -u origin fix/ios-blog-storage-security
   ```

8. Open the pull request on GitHub:
   `https://github.com/kliditrades-afk/truenorth-journey-web/compare/main...fix/ios-blog-storage-security`
   Do not merge or deploy without review.

## Change control confirmation

- `src/integrations/supabase/client.ts` is unchanged: same Supabase project URL and
  publishable (anon) key, `persistSession: true`, `autoRefreshToken: true`, and the
  `brokeredPreviewStorage()` wiring intact.
- The Lovable preview authentication broker (postMessage to trusted editor origins,
  trusted-origin validation) is preserved exactly.
- No service-role credentials, new auth providers, or database providers are introduced.
- No unrelated pages, components, styling, or dependencies are included in this package.

## Post-deploy verification (requires a physical iPhone)

After the branch is merged and deployed:

1. Open `https://truenorthtradr.com/blog` in iOS Safari — normally and in Private Browsing
   mode (Private Browsing is the strictest storage-restricted test).
2. Open an individual article by direct URL and by navigating from the homepage.
3. Repeat both in Chrome on iOS.
4. Confirm no error screen appears; if one ever does, use the Copy Error button and send
   the copied text.
