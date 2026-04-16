# DEPENDENCIES

This file inventories all runtime and development dependencies for the cars e-commerce application.

## Runtime Dependencies

| Package | Version | Purpose |
|---|---|---|
| `react` | ^19.2.4 | Core UI library |
| `react-dom` | ^19.2.4 | DOM rendering for React |
| `react-router-dom` | ^7.14.1 | Client-side routing (BrowserRouter, Routes, Route, Link, useParams, useNavigate) |
| `tailwindcss` | ^4.2.2 | Utility-first CSS framework |
| `@tailwindcss/vite` | ^4.2.2 | Tailwind CSS v4 Vite plugin (replaces postcss config) |
| `lucide-react` | ^1.8.0 | Icon library (SVG icon components) |

## Development Dependencies

| Package | Version | Purpose |
|---|---|---|
| `vite` | ^8.0.4 | Build tool and dev server |
| `@vitejs/plugin-react` | ^6.0.1 | React Fast Refresh + JSX transform via Babel |
| `eslint` | ^9.39.4 | JavaScript linter |
| `@eslint/js` | ^9.39.4 | ESLint core JS ruleset |
| `eslint-plugin-react-hooks` | ^7.0.1 | Enforces React Hooks rules |
| `eslint-plugin-react-refresh` | ^0.5.2 | Validates Fast Refresh compatibility |
| `globals` | ^17.4.0 | Global variable definitions for ESLint |
| `@types/react` | ^19.2.14 | TypeScript type definitions for React (editor hints only) |
| `@types/react-dom` | ^19.2.3 | TypeScript type definitions for React DOM (editor hints only) |

## Dependency Notes

- **No backend dependencies** — the project is a pure frontend SPA with no server-side rendering.
- **No test runner** — Jest, Vitest, or similar has not been configured.
- **No state management library** — React Context API is used instead of Redux/Zustand/Jotai.
- **No form library** — no react-hook-form or similar.
- **No HTTP client** — no axios or fetch wrapper; all data is static.
- **Tailwind v4** uses the Vite plugin directly; there is no `tailwind.config.js` or `postcss.config.js`.
- **ESLint flat config** (`eslint.config.js`) — uses the new ESLint v9 flat config format.

## Update Strategy

- Keep `react` and `react-dom` in sync.
- Keep `@tailwindcss/vite` and `tailwindcss` in sync (same major version).
- Vite major upgrades may require plugin compatibility checks.
