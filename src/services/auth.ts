import { User } from '../types';
import { getStorage, setStorage, removeStorage } from './storage';
import { generateId } from '../lib/utils';

export const getCustomers = (): User[] => getStorage('tpp_customers', []);
export const saveCustomer = (user: User) => {
  const users = getCustomers();
  const exists = users.find(u => u.id === user.id);
  setStorage('tpp_customers', exists ? users.map(u => u.id === user.id ? user : u) : [...users, user]);
};

export const getCustomerSession = (): User | null => getStorage('tpp_customer_session', null);
export const setCustomerSession = (user: User) => setStorage('tpp_customer_session', user);
export const clearCustomerSession = () => removeStorage('tpp_customer_session');

export const getAdminSession = (): User | null => getStorage('tpp_admin_session', null);
export const setAdminSession = (user: User) => setStorage('tpp_admin_session', user);
export const clearAdminSession = () => removeStorage('tpp_admin_session');

export const loginAdmin = (email: string, pass: string): boolean => {
  if (email === 'admin@theprincepizza.demo' && pass === 'admin123') {
    const adminUser = getCustomers().find(u => u.email === email && u.role === 'admin');
    if (adminUser) {
      setAdminSession(adminUser);
      return true;
    }
  }
  return false;
};

export const loginCustomer = (email: string, pass: string): User | null => {
  // Demo only: any password works if user exists.
  const user = getCustomers().find(u => u.email === email && u.role === 'customer');
  if (user) {
    setCustomerSession(user);
    return user;
  }
  return null;
};

export const registerCustomer = (name: string, email: string, phone: string): User => {
  const newUser: User = {
    id: generateId('usr'),
    name,
    email,
    phone,
    role: 'customer',
    addresses: []
  };
  saveCustomer(newUser);
  setCustomerSession(newUser);
  return newUser;
};
