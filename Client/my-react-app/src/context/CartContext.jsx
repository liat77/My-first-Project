import { createContext, useContext, useMemo, useState } from 'react';
const CartContext = createContext(null);
export const useCart = () => useContext(CartContext);

export default function CartProvider({ children }) {
  const [items, setItems] = useState([]);

  
  const add = (product, qty = 1) => {
    setItems(prev => {
      const exist = prev.find(i => i.product._id === product._id);
      if (exist) return prev.map(i => i.product._id === product._id ? { ...i, qty: i.qty + qty } : i);
      return [...prev, { product, qty }];
    });
  };
  const updateQty = (id, qty) => {
  setItems(prev =>
    prev.map(i =>
      i.product._id === id ? { ...i, qty: Math.max(1, qty) } : i
    )
  );
};

  const remove = (id) => setItems(prev => prev.filter(i => i.product._id !== id));
  const clear = () => setItems([]);
  const total = useMemo(() => items.reduce((s, i) => s + i.product.price * i.qty, 0), [items]);

  return <CartContext.Provider value={{ items, add, remove, clear, total, updateQty }}>{children}</CartContext.Provider>;
}
