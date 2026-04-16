# CODEMAP

This file maps the structure and responsibility of every significant file and directory in the workspace.

## Directory Tree

```
rosetta_poc_cars_ecommerce/
├── public/                         # Static assets served as-is
├── src/
│   ├── assets/                     # Bundled static assets
│   │   ├── hero.png                # Hero image for Home page
│   │   ├── react.svg
│   │   └── vite.svg
│   ├── components/                 # Reusable UI components
│   │   ├── CarCard.jsx             # Car listing card with image, price, rating, add-to-cart
│   │   └── Navbar.jsx              # Top navigation bar with cart/wishlist counters
│   ├── context/
│   │   └── CartContext.jsx         # Global state: cart items, wishlist, add/remove/toggle actions
│   ├── data/
│   │   └── cars.js                 # Static car catalogue (id, name, brand, price, specs, images)
│   ├── pages/                      # Route-level page components
│   │   ├── Home.jsx                # Landing page with hero section and featured cars
│   │   ├── CarListing.jsx          # Browsable car grid with filter/sort UI
│   │   ├── CarDetail.jsx           # Single car detail page with gallery and purchase CTA
│   │   ├── Cart.jsx                # Shopping cart page with item list and total
│   │   └── Wishlist.jsx            # Saved wishlist page
│   ├── App.css                     # App-level CSS overrides
│   ├── App.jsx                     # Root component: BrowserRouter + CartProvider + route definitions
│   ├── index.css                   # Tailwind CSS entry point (global styles)
│   └── main.jsx                    # React DOM entry point (mounts App into #root)
├── .cursor/
│   ├── rules/
│   │   └── agents.mdc              # Rosetta bootstrap rule for Cursor IDE
│   └── agents/                     # Rosetta subagent shells (architect, engineer, planner, etc.)
├── .claude/
│   └── skills/                     # Rosetta skill and workflow shells (coding, debugging, flows, etc.)
├── agents/
│   ├── IMPLEMENTATION.md           # Current implementation status (Rosetta)
│   ├── MEMORY.md                   # Agent learning memory (Rosetta)
│   └── TEMP/                       # Temporary working files (excluded from SCM)
├── docs/
│   ├── CONTEXT.md                  # Business context and product description
│   ├── ARCHITECTURE.md             # Technical architecture and design decisions
│   ├── TECHSTACK.md                # Technology stack (this file's sibling)
│   ├── CODEMAP.md                  # This file
│   ├── DEPENDENCIES.md             # Dependency inventory
│   ├── ASSUMPTIONS.md              # Assumptions and unknowns
│   ├── PATTERNS/                   # Coding and architectural patterns
│   └── REQUIREMENTS/               # Requirements documents
├── CLAUDE.md                       # Rosetta bootstrap rule for Claude Code
├── index.html                      # Vite HTML entry point
├── vite.config.js                  # Vite configuration (React + Tailwind plugins)
├── eslint.config.js                # ESLint flat config (JS/JSX + react-hooks + react-refresh)
├── package.json                    # Project manifest and dependency definitions
└── package-lock.json               # Locked dependency tree
```

## Key Routing Map

| Route | Component | Description |
|---|---|---|
| `/` | `Home` | Landing page |
| `/cars` | `CarListing` | Browse all cars |
| `/cars/:id` | `CarDetail` | Single car details |
| `/cart` | `Cart` | Shopping cart |
| `/wishlist` | `Wishlist` | Wishlist |

## Data Flow

```
src/data/cars.js  →  CarListing / Home / CarDetail  (read-only, static)
CartContext       →  Navbar / CarDetail / CarListing / Cart / Wishlist  (cart + wishlist state)
```
