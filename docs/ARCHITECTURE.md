# ARCHITECTURE

This file describes the technical architecture, module structure, design decisions, and constraints.

## Application Type

Single-Page Application (SPA) — client-side rendered, no SSR, no backend.

## Module Structure

```
src/
├── components/   # Reusable, stateless-ish UI components (CarCard, Navbar)
├── context/      # Global state via React Context (CartContext)
├── data/         # Static data layer (cars.js with catalogue + filter arrays)
├── pages/        # Route-level components (Home, CarListing, CarDetail, Cart, Wishlist)
└── assets/       # Bundled images and SVGs
```

## Routing

React Router DOM v7 with `BrowserRouter`. Routes defined in `App.jsx`:

| Route | Component |
|---|---|
| `/` | Home |
| `/cars` | CarListing |
| `/cars/:id` | CarDetail |
| `/cart` | Cart |
| `/wishlist` | Wishlist |

## State Architecture

| State | Location | Scope |
|---|---|---|
| Cart items | `CartContext` | Global |
| Wishlist items | `CartContext` | Global |
| Filter/search state | `CarListing` local state | Page-local |
| Mobile menu open | `Navbar` local state | Component-local |

`CartContext` is the only global state layer. It is provided at the root in `App.jsx` wrapping all routes.

## Data Flow

```
src/data/cars.js  →  (read-only)  →  Pages and Components
CartContext        →  (read/write) →  Navbar, CarCard, CarDetail, Cart, Wishlist
```

- Data does not flow upward from components to `cars.js`.
- Components derive UI state from context + local `useState`.
- Expensive derivations (filtering, sorting) use `useMemo`.

## Styling

- Tailwind CSS v4 configured via the `@tailwindcss/vite` Vite plugin (no `tailwind.config.js` or PostCSS).
- Dark-only design; consistent palette: `gray-950` (page), `gray-900` (surfaces), `gray-800` (inputs).
- Hover animations: `transition-all duration-300`, `hover:-translate-y-1`, `group-hover:scale-105`.

## Build

- Vite 8 as dev server and bundler.
- React Fast Refresh via `@vitejs/plugin-react`.
- Output: static HTML/JS/CSS bundle (`dist/` folder).
- ESM module type throughout.

## Testing Architecture

- No test framework configured. Vitest is the natural choice to add given Vite usage.
- Recommended: unit tests for filter logic in `CarListing`, context actions in `CartContext`.

## Extension Points

- **Backend integration**: Replace static `cars.js` exports with API calls; wrap in a custom `useCars()` hook.
- **Auth**: Add an `AuthContext` and protected route wrapper.
- **Checkout**: Add a `/checkout` route and integrate a payment provider (Stripe).
- **TypeScript**: Migrate `.jsx` → `.tsx`; add `tsconfig.json`.
- **Testing**: Add Vitest + React Testing Library.

## Key Constraints

- No TypeScript — plain JS/JSX only.
- No external state management library — React Context is the ceiling.
- No backend calls — all data is static.
- Mobile responsiveness is required; responsive breakpoints use Tailwind's `sm:`, `md:`, `lg:` prefixes.
