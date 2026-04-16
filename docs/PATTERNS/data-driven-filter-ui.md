# Pattern: Data-Driven Filter / Sort UI

## Status: Active
## Category: UI

## Intent

Export filter option arrays alongside the primary data so filter UI and filtering logic share a single source of truth.

## When to Use

- The set of valid filter values is derived from the data (e.g., unique brands, vehicle types).
- Filter buttons/selects are rendered by mapping over these arrays.

## Example (`src/data/cars.js`)

```js
export const brands = ['All', 'Tesla', 'BMW', 'Porsche', ...];
export const types  = ['All', 'Electric', 'Sports', 'SUV', ...];
export const priceRanges = [
  { label: 'All Prices', min: 0, max: Infinity },
  { label: 'Under $50K',  min: 0, max: 50000 },
  ...
];
```

```jsx
// Consumer renders filter buttons by mapping:
{brands.map((brand) => (
  <button key={brand} onClick={() => setSelectedBrand(brand)}>{brand}</button>
))}
```

## Constraints

- Always include an "All" sentinel as the first option that maps to no-filter logic.
- Price ranges use `{ label, min, max }` objects so both UI label and filter bounds live together.
- If data becomes dynamic (API-driven), these arrays should be derived from the API response.
