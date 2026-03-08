## Plan: Inline Slide Panel for Mobile (Matching Desktop Approach)

Replace the dialog/popup approach on mobile with an inline expandable panel that slides out from the left of each review card -- the same pattern approved for desktop.

### Approach

`**src/pages/PropExperience.tsx**`:

1. **Remove `ResponsiveDialog**` and all dialog-related imports/state (`selectedReview`, `ResponsiveDialog`, `DialogHeader`, etc.)
2. **Add `expandedReviewId` state** (`string | null`) to track which review's rating panel is open.
3. **Restructure each review card** into a flex row:
  - Left side: the detailed rating panel (slides in with CSS transition)
  - Right side: the existing review card content
  - When collapsed: panel has `w-0 overflow-hidden opacity-0`
  - When expanded:  on mobile the entire card layout stacks horozontally with the rating panel appearing left of the review content as a collapsible section
4. **Mobile-specific layout** (since side-by-side won't fit on small screens):
  - The rating panel renders **below the review content** inside the same card
  - Uses `max-h-0 overflow-hidden` → `max-h-[500px]` transition for smooth expand/collapse
  - Full width of the card, compact spacing (reuse existing small sizing classes)
5. **Toggle button** text changes between "View Detailed Rating" and "Hide Rating"
  &nbsp;

### Structure

```text


Mobile (side-by-side):
┌──────────────┬───────────────────┐
│ Rating Panel │  Review Card      │
│ (slides in)  │  (existing)       │
└──────────────┴───────────────────┘
```

### Files Changed

- `**src/pages/PropExperience.tsx**` -- Replace dialog with inline expandable panel per review card