
## Fix: Share Popup Too Large on Mobile

The share dialog on the Detailed Stats page currently appears oversized on mobile because the base dialog takes up 92% of the viewport width and the content inside (QR code, buttons, padding) isn't scaled down enough for small screens.

### Changes

**1. Reduce share dialog width on mobile (`src/pages/DetailedStats.tsx`)**
- Change the DialogContent class from `sm:max-w-md` to `max-w-[85vw] sm:max-w-md` so it caps at 85% viewport width on mobile instead of inheriting the base 92vw.
- Shrink the QR code on mobile: reduce the `size` prop to `120` and update classes to `w-[100px] h-[100px] sm:w-[180px] sm:h-[180px]`.
- Reduce QR container padding on mobile from `p-3` to `p-2 sm:p-4`.
- Tighten vertical spacing: change outer `space-y-4` to `space-y-3 sm:space-y-6` and `py-2` to `py-1 sm:py-4`.

**2. Refine base dialog for smaller mobile footprint (`src/components/ui/dialog.tsx`)**
- Adjust the mobile width from `w-[92vw]` to `w-[90vw]` for slightly more breathing room on edges.
- Keep all other responsive breakpoints and centering logic intact.

### Result
The share popup will appear compact and centered on mobile screens, with a smaller QR code and tighter spacing, while remaining unchanged on tablet and desktop.
