

# Resources Mega Menu Implementation

## Current State
The Resources dropdown uses the same `NavDropdown` component as Trading and Prop Firms — a simple vertical list with icons and descriptions. It only has 2 items (Discounts, Skills).

## Proposed Mega Menu Design

### Layout
A wider panel (~520px) with a two-column layout:
- **Left column**: Featured content card with an image preview (e.g., discount banner or latest promo)
- **Right column**: The existing nav items with enhanced visual treatment

### Visual Features
1. **Featured Card**: Large preview card with image, title, and description — links to primary resource (Discounts page)
2. **Quick Links Grid**: Remaining items displayed in a 2x1 grid with larger icons and better spacing
3. **Gradient accent**: Colored border/glow on the featured card
4. **Staggered animations**: Items animate in sequentially

### Technical Approach

**File: `src/components/Navigation.tsx`**
- Create new `ResourcesMegaMenu` component alongside existing `NavDropdown`
- Conditionally render mega menu when `label === "Resources"`
- Featured card uses an existing asset from `/lovable-uploads/` or `/src/assets/`
- Same hover/leave timing logic as current dropdowns

### Featured Card Content
- **Image**: Use existing discount banner or trading chart asset
- **Title**: "Exclusive Discounts"
- **Description**: "Save up to 50% on top prop firms with verified codes"
- **Link**: `/discounts`

### Structure
```
┌─────────────────────────────────────────────────┐
│  RESOURCES (header)                             │
├─────────────────────────────────────────────────┤
│ ┌─────────────────┐  ┌────────────────────────┐ │
│ │                 │  │ 🏷️ Discounts          │ │
│ │   [Preview      │  │   Exclusive promo     │ │
│ │    Image]       │  │   codes               │ │
│ │                 │  ├────────────────────────┤ │
│ │   Featured:     │  │ 🎯 Skills             │ │
│ │   Discounts     │  │   Trading skillset    │ │
│ └─────────────────┘  └────────────────────────┘ │
└─────────────────────────────────────────────────┘
```

