const fs = require('fs');

const code = `import React, { useEffect, useState } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, ShoppingCart, Pizza, Grip, Ruler, 
  Settings, Users, LogOut, Tags, Gift, Star, Truck, ArrowLeft, Menu, X
} from 'lucide-react';
import { getAdminSession, clearAdminSession } from '../services/auth';

export const AdminLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const admin = getAdminSession();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!admin) {
      navigate('/admin/login');
    }
  }, [admin, navigate]);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  if (!admin) return null;

  const handleLogout = () => {
    clearAdminSession();
    navigate('/admin/login');
  };

  const navItems = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Orders', path: '/admin/orders', icon: ShoppingCart },
    { name: 'Categories', path: '/admin/categories', icon: Grip },
    { name: 'Products', path: '/admin/products', icon: Pizza },
    { name: 'Sizes', path: '/admin/sizes', icon: Ruler },
    { name: 'Crusts', path: '/admin/crusts', icon: Pizza },
    { name: 'Toppings', path: '/admin/toppings', icon: Pizza },
    { name: 'Add-ons', path: '/admin/addons', icon: Pizza },
    { name: 'Combos', path: '/admin/combos', icon: Gift },
    { name: 'Coupons', path: '/admin/coupons', icon: Tags },
    { name: 'Offers', path: '/admin/offers', icon: Gift },
    { name: 'Customers', path: '/admin/customers', icon: Users },
    { name: 'Reviews', path: '/admin/reviews', icon: Star },
    { name: 'Delivery', path: '/admin/delivery', icon: Truck },
    { name: 'Settings', path: '/admin/settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-red-50 text-stone-900 flex font-sans">
      
      {/* Mobile Drawer Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setIsMobileMenuOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={\`fixed inset-y-0 left-0 z-50 w-64 bg-red-600 text-white flex-shrink-0 flex flex-col h-screen overflow-y-auto transform transition-transform duration-300 lg:relative lg:translate-x-0 \${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}\`}>
        <div className="p-6 flex justify-between items-center">
          <div>
            <span className="font-bold text-xl text-white tracking-tight block">Prince Admin</span>
            <span className="text-xs text-red-200 font-medium">DEMO PLATFORM</span>
          </div>
          <button onClick={() => setIsMobileMenuOpen(false)} className="lg:hidden text-white hover:text-red-200">
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <nav className="flex-1 px-4 pb-4 space-y-1">
          {navItems.map((item) => {
            const isActive = location.pathname.startsWith(item.path);
            const Icon = item.icon;
            return (
              <Link 
                key={item.name} 
                to={item.path}
                className={\`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-sm font-medium \${isActive ? 'bg-white text-red-600 shadow-lg shadow-black/10' : 'hover:bg-red-700 hover:text-white'}\`}
              >
                <Icon className="w-4 h-4" />
                {item.name}
              </Link>
            )
          })}
        </nav>
        
        <div className="p-4 border-t border-red-500 mt-auto">
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 px-3 py-2 w-full rounded-lg text-sm font-medium text-red-100 hover:bg-red-700 hover:text-white transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        {/* Mobile Header */}
        <header className="lg:hidden bg-red-600 text-white p-4 flex justify-between items-center sticky top-0 z-30 shadow-md">
           <div className="flex items-center gap-3">
             <button onClick={() => setIsMobileMenuOpen(true)} className="p-1 -ml-1 text-white hover:text-red-200 transition-colors rounded-full">
               <Menu className="w-6 h-6" />
             </button>
             <span className="font-bold text-lg">Prince Admin</span>
           </div>
           <button onClick={handleLogout} className="text-xs bg-red-700 px-3 py-1.5 rounded text-white hover:bg-red-800">Logout</button>
        </header>
        
        <div className="flex-1 p-4 sm:p-8">
          <div className="hidden lg:flex items-center gap-2 mb-6">
            <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm font-bold text-red-600 hover:text-red-700 transition-colors bg-white px-3 py-1.5 rounded-lg border border-red-100 shadow-sm">
              <ArrowLeft className="w-4 h-4" /> Back
            </button>
          </div>
          <Outlet />
        </div>
      </main>
    </div>
  );
};
\`

fs.writeFileSync('src/layouts/AdminLayout.tsx', code);
