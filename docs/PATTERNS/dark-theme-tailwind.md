# Pattern: Dark Theme Design System with Tailwind

## Status: Active
## Category: Styling

## Intent

Use a consistent Tailwind color palette across all components to produce a cohesive dark-mode-only UI without custom CSS variables.

## Color Palette

| Role | Tailwind Class | Usage |
|---|---|---|
| Page background | `bg-gray-950` | Root `<div>`, page containers |
| Surface (cards, panels) | `bg-gray-900` | Cards, sidebars, modals |
| Elevated surface | `bg-gray-800` | Input fields, sub-sections, stat pills |
| Borders | `border-gray-800`, `border-gray-700` | Cards, inputs; hover to `border-gray-600/500` |
| Primary text | `text-white` | Headings, prices, important values |
| Secondary text | `text-gray-400` | Labels, subtitles, meta info |
| Muted text | `text-gray-500` | Placeholders, tertiary info |
| Accent (primary) | `bg-blue-600`, `text-blue-400` | CTAs, active states, links |
| Accent (danger/wishlist) | `bg-red-500`, `text-red-400` | Wishlist active, destructive |
| Accent (success) | `bg-green-600`, `text-green-400` | In-cart state |

## Hover & Transition Pattern

```jsx
className="border border-gray-800 hover:border-gray-600 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
```

## Overlay / Backdrop Pattern

```jsx
// Image gradient overlay
className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent to-transparent"

// Glassmorphism badge
className="bg-black/40 backdrop-blur-sm"
```

## Constraints

- Do not mix light-mode background classes (`bg-white`, `bg-gray-100`) — this is a dark-only UI.
- Always pair `transition-colors` or `transition-all` with hover state changes.
- Use `duration-300` for component-level transitions, `duration-500` for image scale effects.
