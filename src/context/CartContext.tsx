import React, { createContext, useContext, useState, useEffect } from 'react';

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  cartId?: string;
}

interface Order {
  id: number;
  date: string;
  items: Product[];
  total: number;
  status: string;
}

interface CartContextType {
  cart: Product[];
  orders: Order[];
  addToCart: (product: Product) => Promise<void>;
  removeFromCart: (cartId: string | number) => Promise<void>;
  checkout: (details: { address: string, phone: string }) => Promise<void>;
  total: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);

  const fetchCart = async () => {
    try {
      const res = await fetch('/api/cart');
      const data = await res.json();
      setCart(data);
    } catch (err) {
      console.error("Cart fetch failed", err);
    }
  };

  const fetchOrders = async () => {
    try {
      const res = await fetch('/api/orders');
      const data = await res.json();
      setOrders(data);
    } catch (err) {
      console.error("Orders fetch failed", err);
    }
  };

  useEffect(() => {
    fetchCart();
    fetchOrders();
  }, []);

  const addToCart = async (product: Product) => {
    try {
      const res = await fetch('/api/cart', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId: product.id }),
      });
      const data = await res.json();
      setCart(data);
    } catch (err) {
      console.error("Add to cart failed", err);
    }
  };

  const removeFromCart = async (cartId: string | number) => {
    try {
      const res = await fetch(`/api/cart/${cartId}`, { method: 'DELETE' });
      const data = await res.json();
      setCart(data);
    } catch (err) {
      console.error("Remove from cart failed", err);
    }
  };

  const checkout = async (details: { address: string, phone: string }) => {
    try {
      const res = await fetch('/api/orders', { 
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(details)
      });
      if (res.ok) {
        setCart([]);
        fetchOrders();
      }
    } catch (err) {
      console.error("Checkout failed", err);
    }
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <CartContext.Provider value={{ cart, orders, addToCart, removeFromCart, checkout, total }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
};
