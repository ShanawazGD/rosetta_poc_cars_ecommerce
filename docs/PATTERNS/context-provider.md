# Pattern: React Context Provider for Global State

## Status: Active
## Category: Architecture

## Intent

Centralise shared state (cart items, wishlist) in a single React Context so any component in the tree can read or mutate it without prop drilling.

## When to Use

- State is needed by multiple unrelated components (e.g., Navbar badge counts + Cart page + CarCard action buttons).
- The state is simple enough that a dedicated state management library (Redux, Zustand) is not warranted.

## Structure

```
src/context/<FeatureName>Context.jsx
  └── createContext()
  └── <FeatureName>Provider  — holds state, exposes actions
  └── use<FeatureName>()     — consumer custom hook
```

## Example (`CartContext.jsx`)

```jsx
const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  // actions...

  return (
    <CartContext.Provider value={{ cartItems, wishlist, addToCart, ... }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
```

## Constraints

- Provider must wrap the subtree that needs the state (in `App.jsx`).
- Do not put rapidly-changing, component-local state in context (causes unnecessary re-renders).
- Split contexts when concerns diverge (e.g., a separate `UserContext` for auth).
