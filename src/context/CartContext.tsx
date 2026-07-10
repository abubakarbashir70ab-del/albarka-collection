import React, { createContext, useContext, useState, useEffect } from 'react';

export interface CartItem {
  id: string;
  name: string;
  category: 'textiles' | 'apparel' | 'home' | 'luggage' | 'rugs';
  priceNaira: number;
  imageUrl: string;
  quantity: number;
}

export interface OrderDetails {
  id: string;
  date: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerAddress: string;
  deliveryMethod: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  luxuryTax: number;
  total: number;
}

interface CartContextType {
  cart: CartItem[];
  isCartOpen: boolean;
  setIsCartOpen: (isOpen: boolean) => void;
  addToCart: (product: { id: string; name: string; category: any; priceNaira: number; imageUrl: string }) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  recentOrder: OrderDetails | null;
  setRecentOrder: (order: OrderDetails | null) => void;
  checkoutStatus: 'idle' | 'checking-out' | 'success';
  setCheckoutStatus: (status: 'idle' | 'checking-out' | 'success') => void;
  cartCount: number;
  cartSubtotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [recentOrder, setRecentOrder] = useState<OrderDetails | null>(null);
  const [checkoutStatus, setCheckoutStatus] = useState<'idle' | 'checking-out' | 'success'>('idle');

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('albarka_cart');
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error('Failed to parse cart', e);
      }
    }
  }, []);

  // Save cart to localStorage on changes
  useEffect(() => {
    localStorage.setItem('albarka_cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product: { id: string; name: string; category: any; priceNaira: number; imageUrl: string }) => {
    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex((item) => item.id === product.id);
      if (existingIndex > -1) {
        const newCart = [...prevCart];
        newCart[existingIndex].quantity += 1;
        return newCart;
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
    // Open cart automatically to show addition
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartSubtotal = cart.reduce((total, item) => total + item.priceNaira * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        recentOrder,
        setRecentOrder,
        checkoutStatus,
        setCheckoutStatus,
        cartCount,
        cartSubtotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
