import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { StoreProvider } from './store/StoreContext';
import { initializeDB } from './services/db';

import { CustomerLayout } from './layouts/CustomerLayout';
import { AdminLayout } from './layouts/AdminLayout';

import { Home } from './pages/Home';
import { Menu } from './pages/Menu';
import { Cart } from './pages/Cart';
import { Checkout } from './pages/Checkout';
import { Login } from './pages/Login';
import { Profile } from './pages/Profile';
import { OrderTracking } from './pages/OrderTracking';
import { Offers } from './pages/Offers';
import { Combos } from './pages/Combos';
import { Wishlist } from './pages/Wishlist';
import { Help } from './pages/Help';
import { Contact } from './pages/Contact';

import { AdminLogin } from './admin/pages/Login';
import { AdminDashboard } from './admin/pages/Dashboard';
import { AdminOrders } from './admin/pages/Orders';
import { AdminProducts } from './admin/pages/Products';
import { AdminSettings } from './admin/pages/Settings';
import { AdminCustomers } from './admin/pages/Customers';
import { AdminReviews } from './admin/pages/Reviews';
import { AdminCombos } from './admin/pages/Combos';
import { AdminOffers } from './admin/pages/Offers';
import { AdminCategories } from './admin/pages/Categories';
import { AdminSizes } from './admin/pages/Sizes';
import { AdminCrusts } from './admin/pages/Crusts';
import { AdminToppings } from './admin/pages/Toppings';
import { AdminAddOns } from './admin/pages/AddOns';
import { AdminCoupons } from './admin/pages/Coupons';

export default function App() {
  React.useEffect(() => {
    initializeDB();
  }, []);

  return (
    <StoreProvider>
      <BrowserRouter>
        <Routes>
          {/* Admin Routes */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="orders" element={<AdminOrders />} />
            <Route path="products" element={<AdminProducts />} />
            <Route path="categories" element={<AdminCategories />} />
            <Route path="sizes" element={<AdminSizes />} />
            <Route path="crusts" element={<AdminCrusts />} />
            <Route path="toppings" element={<AdminToppings />} />
            <Route path="addons" element={<AdminAddOns />} />
            <Route path="combos" element={<AdminCombos />} />
            <Route path="coupons" element={<AdminCoupons />} />
            <Route path="offers" element={<AdminOffers />} />
            <Route path="customers" element={<AdminCustomers />} />
            <Route path="reviews" element={<AdminReviews />} />
            
            <Route path="settings" element={<AdminSettings />} />
            {/* Fallback for unbuilt admin pages */}
            <Route path="*" element={<div className="p-8 text-center text-stone-500">Page under construction (Demo)</div>} />
          </Route>

          {/* Customer Routes */}
          <Route path="/" element={<CustomerLayout />}>
            <Route index element={<Home />} />
            <Route path="menu" element={<Menu />} />
            <Route path="cart" element={<Cart />} />
            <Route path="checkout" element={<Checkout />} />
            <Route path="login" element={<Login />} />
            <Route path="profile" element={<Profile />} />
            <Route path="offers" element={<Offers />} />
            <Route path="combos" element={<Combos />} />
            <Route path="wishlist" element={<Wishlist />} />
            <Route path="help" element={<Help />} />
            <Route path="contact" element={<Contact />} />
            <Route path="order/:orderId" element={<OrderTracking />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
        
        <Toaster position="bottom-center" toastOptions={{
          style: {
            background: '#18181b',
            color: '#fff',
            borderRadius: '12px',
          },
        }} />
      </BrowserRouter>
    </StoreProvider>
  );
}
