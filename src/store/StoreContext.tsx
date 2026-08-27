import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { CartItem, RestaurantSettings, User, Order } from '../types';
import { getCart, saveCart, clearCart } from '../services/orders';
import { getCustomerSession, setCustomerSession as saveUserSession, clearCustomerSession as removeUserSession } from '../services/auth';
import { getSettings } from '../services/settings';

interface StoreContextType {
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (itemId: string) => void;
  updateCartItemQuantity: (itemId: string, quantity: number) => void;
  emptyCart: () => void;
  cartTotal: number;
  
  user: User | null;
  setUser: (user: User | null) => void;
  logout: () => void;
  
  settings: RestaurantSettings;
  refreshSettings: () => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCartState] = useState<CartItem[]>([]);
  const [user, setUserState] = useState<User | null>(null);
  const [settings, setSettings] = useState<RestaurantSettings>(getSettings());

  useEffect(() => {
    setCartState(getCart());
    setUserState(getCustomerSession());
    
    // Add listener for localstorage changes if needed across tabs
    const handleStorage = (e: StorageEvent) => {
      if (e.key === 'tpp_cart') setCartState(getCart());
      if (e.key === 'tpp_customer_session') setUserState(getCustomerSession());
      if (e.key === 'tpp_settings') setSettings(getSettings());
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const addToCart = (item: CartItem) => {
    const newCart = [...cart, item];
    setCartState(newCart);
    saveCart(newCart);
  };

  const removeFromCart = (itemId: string) => {
    const newCart = cart.filter(i => i.id !== itemId);
    setCartState(newCart);
    saveCart(newCart);
  };

  const updateCartItemQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    const newCart = cart.map(i => i.id === itemId ? { ...i, quantity } : i);
    setCartState(newCart);
    saveCart(newCart);
  };

  const emptyCart = () => {
    setCartState([]);
    clearCart();
  };

  const setUser = (newUser: User | null) => {
    setUserState(newUser);
    if (newUser) {
      saveUserSession(newUser);
    } else {
      removeUserSession();
    }
  };

  const logout = () => {
    setUser(null);
  };
  
  const refreshSettings = () => {
    setSettings(getSettings());
  };

  const cartTotal = cart.reduce((total, item) => total + (item.itemTotal * item.quantity), 0);

  return (
    <StoreContext.Provider value={{
      cart, addToCart, removeFromCart, updateCartItemQuantity, emptyCart, cartTotal,
      user, setUser, logout,
      settings, refreshSettings
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within StoreProvider');
  return context;
};
