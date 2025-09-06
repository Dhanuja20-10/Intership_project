import React, { createContext, useContext, useMemo, useState } from 'react';

const CartCtx = createContext();

export function CartProvider({ children }){
  const [items, setItems] = useState([]); // {id, title, price, qty, image}

  const addToCart = (product, qty = 1) => {
    setItems(prev => {
      const exists = prev.find(i => i.id === product.id);
      if(exists){
        return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + qty } : i);
      }
      return [...prev, { id: product.id, title: product.title, price: product.price, image: product.images?.[0], qty }];
    });
  };

  const removeFromCart = (id) => setItems(prev => prev.filter(i => i.id !== id));
  const updateQty = (id, qty) => setItems(prev => prev.map(i => i.id === id ? { ...i, qty } : i));

  const total = useMemo(() => items.reduce((sum, i) => sum + i.price * i.qty, 0), [items]);

  return (
    <CartCtx.Provider value={{ items, addToCart, removeFromCart, updateQty, total }}>
      {children}
    </CartCtx.Provider>
  );
}

export const useCart = () => useContext(CartCtx);
