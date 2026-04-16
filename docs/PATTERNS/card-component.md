# Pattern: Reusable Product Card Component

## Status: Active
## Category: UI Component

## Intent

A self-contained card component that receives a data object as a prop, reads global cart/wishlist state via context, and renders image, specs, and action buttons.

## Structure

```
<Card car={car}>
  ├── Image section    — image, gradient overlay, badge, wishlist toggle button
  ├── Specs section    — stat pills (HP, transmission, seats)
  ├── Rating section   — star + numeric rating + review count
  └── Footer section   — price + Details link + Add to Cart button
```

## Key Decisions

- **Context, not props** for cart/wishlist state — the card does not require parent to thread state down.
- **`e.preventDefault()` on wishlist button** — wrapped inside a `<Link>`, so the click must not navigate.
- **Disabled state for Add to Cart** — button becomes `cursor-default` + green success state when `isInCart(car.id)` is true.
- **`Intl.NumberFormat`** for price formatting — avoids manual string manipulation.

## Example

```jsx
export default function CarCard({ car }) {
  const { addToCart, toggleWishlist, isInWishlist, isInCart } = useCart();

  return (
    <div className="bg-gray-900 rounded-2xl overflow-hidden ...">
      {/* image + badge + wishlist */}
      {/* specs grid */}
      {/* rating row */}
      {/* price + CTA */}
    </div>
  );
}
```

## Constraints

- Card receives a single `car` prop — all car fields are accessed from it (no individual prop spreading).
- Navigation to detail page uses `<Link to={/cars/${car.id}}>` — do not use `useNavigate` inside a card.
- Do not add local state to the card beyond what is derived from context.
