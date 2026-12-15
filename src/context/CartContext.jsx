import { createContext, useContext, useState, useCallback, useEffect } from 'react';

const CartContext = createContext({
  isOpen: false,
  items: [],
  openCart: () => {},
  closeCart: () => {},
});

export function CartProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [items] = useState([]);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, closeCart]);

  return (
    <CartContext.Provider value={{ isOpen, items, openCart, closeCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
