import { Order, CartItem } from '../types';
import { getStorage, setStorage } from './storage';

export const getOrders = (): Order[] => getStorage('tpp_orders', []);
export const saveOrder = (order: Order) => {
  const orders = getOrders();
  const exists = orders.find(o => o.id === order.id);
  setStorage('tpp_orders', exists ? orders.map(o => o.id === order.id ? order : o) : [order, ...orders]);
};

export const getCart = (): CartItem[] => getStorage('tpp_cart', []);
export const saveCart = (cart: CartItem[]) => setStorage('tpp_cart', cart);
export const clearCart = () => setStorage('tpp_cart', []);
