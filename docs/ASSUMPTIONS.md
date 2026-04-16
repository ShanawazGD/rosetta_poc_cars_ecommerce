# ASSUMPTIONS

Assumptions, unknowns, and open questions for the DriveLuxe cars e-commerce application.

## Confirmed Assumptions

| # | Assumption | Basis |
|---|---|---|
| A1 | The application is frontend-only with no backend or API. | No server files, no API calls in source. |
| A2 | All car data is static and does not change at runtime. | `src/data/cars.js` is a static export. |
| A3 | No user authentication is required in the current scope. | No auth-related code or routes found. |
| A4 | The UI is dark-theme only; no light mode is planned. | All Tailwind classes use `gray-950/900/800` exclusively. |
| A5 | Cart state is in-memory only; it resets on page refresh. | `useState` in `CartContext`, no `localStorage` persistence. |
| A6 | Each car can only be added to the cart once (no quantity control). | Deduplication logic in `addToCart`. |
| A7 | The target environment is modern browsers (no IE support). | Vite + ESM + React 19. |

## Unknowns / Open Questions

| # | Question | Impact |
|---|---|---|
| U1 | Will a backend / real API replace the static data? | Architecture change: static import → async fetch hook |
| U2 | Is checkout / payment flow in scope? | New route, external provider integration |
| U3 | Is TypeScript migration planned? | All new files would need `.tsx` and type definitions |
| U4 | Are there SEO requirements (SSR / SSG)? | Would require Next.js or similar framework switch |
| U5 | What is the target Node.js version? | Not pinned in `package.json`; Vite 8 requires ≥18 |
| U6 | Will car inventory become dynamic (CMS, database)? | Impacts data layer and state management strategy |
| U7 | Is `localStorage` persistence needed for cart/wishlist? | Add to `CartContext` with `useEffect` |

## Confirmed Decisions (from Phase 7 Q&A — 2026-04-15)

| Decision | Answer |
|---|---|
| Project phase | POC/demo only — no production backend, checkout, or deployment planned |
| Cart/wishlist persistence | Not required — in-memory reset on refresh is acceptable |
| Deployment target | None planned |
| Coding standards | No additional standards beyond existing codebase conventions |
