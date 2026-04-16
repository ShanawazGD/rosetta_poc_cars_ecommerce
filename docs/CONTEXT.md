# CONTEXT

This file describes the business context and target state of the cars e-commerce application. No technical details, no change log.

## Product

**DriveLuxe** is a premium car e-commerce web application that allows users to browse, filter, and purchase luxury and performance vehicles online. The product targets car enthusiasts and buyers seeking a modern, high-quality digital showroom experience.

## Core User Journeys

1. **Browse** — User lands on the homepage, sees featured/highlighted cars, navigates to the car listing.
2. **Discover** — User filters cars by brand, type, and price range; sorts by featured, price, or rating; searches by name or brand.
3. **Evaluate** — User opens a car detail page to view gallery, full specifications, features, and description.
4. **Save** — User adds cars to wishlist for later comparison.
5. **Purchase Intent** — User adds car(s) to cart, reviews cart with total, and proceeds toward checkout.

## Business Domain

- **Catalog**: Static inventory of premium and luxury cars (Tesla, BMW, Porsche, etc.) with detailed specs, pricing, images, and ratings.
- **Cart**: Users can add one unit of each car; duplicate additions are prevented.
- **Wishlist**: Users can toggle cars in/out of a wishlist for bookmarking interest.
- **No Backend**: Current phase is a frontend proof-of-concept. No authentication, payments, or order management exist.

## Target State

- **This is a proof-of-concept / demo application.** It is not intended for production use in its current form.
- A fully functional frontend SPA demonstrating browsing, filtering, cart, and wishlist flows.
- Premium dark-theme UI reflecting the luxury brand positioning.
- Responsive across desktop and mobile viewports.
- No backend integration, deployment, or production hardening is planned for this phase.

## Constraints

- Frontend only — no server, no database, no external API.
- No user authentication in current scope.
- All car data is static and hardcoded in `src/data/cars.js`.
