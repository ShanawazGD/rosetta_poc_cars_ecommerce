# TODO

Improvements, suggestions, and large TODOs for the DriveLuxe cars e-commerce application.

## High Priority

- [ ] Add `localStorage` persistence for cart and wishlist (survives page refresh)
- [ ] Add a real checkout / payment flow (Stripe integration)
- [ ] Configure a test framework (Vitest + React Testing Library)

## Medium Priority

- [ ] Migrate to TypeScript (`.jsx` → `.tsx`, add `tsconfig.json`)
- [ ] Add loading and error states for any future API calls
- [ ] Implement car comparison feature (compare 2–3 selected cars side by side)
- [ ] Add pagination or infinite scroll to `CarListing` for larger catalogues
- [ ] Pin Node.js version (`engines` field in `package.json` or `.nvmrc`)
- [ ] Add `<meta>` tags and SEO basics to `index.html`

## Low Priority

- [ ] Add image lazy loading and `srcset` for responsive images
- [ ] Add keyboard navigation and ARIA labels for accessibility
- [ ] Add a CI/CD pipeline (GitHub Actions: lint → build → deploy)
- [ ] Explore Next.js migration if SSR/SSG is needed for SEO
- [ ] Add dark/light mode toggle (currently dark-only)
