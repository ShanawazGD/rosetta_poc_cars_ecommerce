import { createContext, useContext, useState } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  const addToCart = (car) => {
    setCartItems((prev) => {
      const exists = prev.find((item) => item.id === car.id);
      if (exists) return prev;
      return [...prev, { ...car, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCart = () => setCartItems([]);

  const toggleWishlist = (car) => {
    setWishlist((prev) => {
      const exists = prev.find((item) => item.id === car.id);
      if (exists) return prev.filter((item) => item.id !== car.id);
      return [...prev, car];
    });
  };

  const isInWishlist = (id) => wishlist.some((item) => item.id === id);
  const isInCart = (id) => cartItems.some((item) => item.id === id);
  const cartTotal = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <CartContext.Provider value={{
      cartItems,
      wishlist,
      addToCart,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isInWishlist,
      isInCart,
      cartTotal,
    }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
