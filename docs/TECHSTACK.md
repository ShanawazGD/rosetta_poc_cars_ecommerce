# TECHSTACK

This file describes the technology stack for the cars e-commerce frontend application.

## Core

| Layer | Technology | Version |
|---|---|---|
| Language | JavaScript (JSX) | ES2020+ |
| UI Framework | React | ^19.2.4 |
| Build Tool | Vite | ^8.0.4 |
| Styling | Tailwind CSS | ^4.2.2 |
| Routing | React Router DOM | ^7.14.1 |
| Icons | Lucide React | ^1.8.0 |

## State Management

| Concern | Approach |
|---|---|
| Cart & Wishlist | React Context API (`CartContext`) |
| UI State | Local `useState` hooks per component |
| Data | Static in-memory (`src/data/cars.js`) |

## Build & Tooling

| Tool | Version | Purpose |
|---|---|---|
| Vite | ^8.0.4 | Dev server, bundler, HMR |
| @vitejs/plugin-react | ^6.0.1 | Babel/React Fast Refresh |
| @tailwindcss/vite | ^4.2.2 | Tailwind CSS v4 Vite plugin |
| ESLint | ^9.39.4 | Linting |
| eslint-plugin-react-hooks | ^7.0.1 | Hooks linting rules |
| eslint-plugin-react-refresh | ^0.5.2 | Fast Refresh safety |

## Type Safety

- No TypeScript — plain JavaScript/JSX
- `@types/react` and `@types/react-dom` are present as devDependencies (for tooling hints only)

## Testing

- No test framework currently configured

## Backend / API

- No backend — all data is static in `src/data/cars.js`
- No API calls, no authentication, no database

## Environment

- Node.js (version not pinned; Vite 8 requires Node ≥18)
- Package manager: npm (package-lock.json present)
- Module type: ESM (`"type": "module"`)
