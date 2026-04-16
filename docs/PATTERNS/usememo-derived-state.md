# Pattern: useMemo for Derived / Filtered State

## Status: Active
## Category: React

## Intent

Compute expensive derived values (filtered + sorted lists) inside `useMemo`, listing all source state as dependencies, so the computation only reruns when inputs change.

## When to Use

- A list is filtered or sorted by multiple user-controlled criteria.
- The source data array is large enough that re-filtering on every render would be noticeable.

## Example (`CarListing.jsx`)

```jsx
const filtered = useMemo(() => {
  let result = [...cars];
  if (search) result = result.filter((c) => c.name.toLowerCase().includes(search.toLowerCase()));
  if (selectedBrand !== 'All') result = result.filter((c) => c.brand === selectedBrand);
  if (sortBy === 'price-asc') result.sort((a, b) => a.price - b.price);
  return result;
}, [search, selectedBrand, selectedType, selectedPrice, sortBy]);
```

## Constraints

- Spread the source array (`[...cars]`) before sorting — `.sort()` mutates in place.
- Include every filter/sort state variable in the dependency array.
- Do not put side-effect logic inside `useMemo`.
