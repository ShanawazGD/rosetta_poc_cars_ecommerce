# Pattern: Custom Hook as Context Consumer Interface

## Status: Active
## Category: React

## Intent

Export a named custom hook (`use<Feature>`) that wraps `useContext`, keeping context internals private and the consumer API clean.

## When to Use

- Any component that needs global state — import the hook, not the context object directly.
- Provides a single point to add validation (e.g., throw if used outside provider).

## Example

```jsx
// Definition (in context file)
export const useCart = () => useContext(CartContext);

// Consumer (in any component)
const { addToCart, isInCart } = useCart();
```

## Constraints

- Never import `CartContext` directly in consumers — always use `useCart()`.
- The hook should be defined in the same file as the context to keep them co-located.
