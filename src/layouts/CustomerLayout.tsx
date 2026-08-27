import React from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingBag, User as UserIcon, MapPin, Menu, X, Settings, ArrowLeft } from 'lucide-react';
import { useStore } from '../store/StoreContext';
import { checkIsOpen } from '../services/settings';
import { motion, AnimatePresence } from 'motion/react';

export const CustomerLayout = () => {
  const { cart, user, settings } = useStore();
  const navigate = useNavigate();
  const location = useLocation();
  const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const isOpen = checkIsOpen();

  return (
    <div className="min-h-screen bg-[#FFF5F5] text-stone-900 font-sans selection:bg-orange-500 selection:text-white flex flex-col">
      {/* Top Banner (Status) */}
      {!isOpen && (
        <div className="bg-red-600 text-stone-900 text-center py-2 text-sm font-medium">
          We're currently closed. You can still explore the menu.
        </div>
      )}

      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 md:h-20 items-center">
            
            {/* Logo */}
            <div className="flex items-center gap-2 md:gap-4">
              {location.pathname !== '/' && (
                <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-stone-500 hover:text-orange-600 transition-colors rounded-full hover:bg-orange-50">
                  <ArrowLeft className="w-5 h-5 md:w-6 md:h-6" />
                </button>
              )}
              <Link to="/" className="flex items-center gap-2">
              <span className="font-black tracking-tighter text-2xl text-stone-900">
                <span className="text-orange-600 underline decoration-4 underline-offset-4">THE</span> PRINCE PIZZA
              </span>
            </Link>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-6 font-medium text-sm text-stone-600">
              <Link to="/" className="text-stone-900">Home</Link>
              <Link to="/menu" className="hover:text-stone-900 transition-colors">Menu</Link>
              <Link to="/offers" className="hover:text-stone-900 transition-colors">Offers</Link>
              <Link to="/track" className="hover:text-stone-900 transition-colors">Track Order</Link>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-4">
              <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 bg-white border border-stone-100 rounded-full text-xs font-mono text-orange-600 mr-2">
                <span className="w-2 h-2 rounded-full bg-green-500"></span> OPEN NOW • 09:00 - 23:00
              </div>
              <Link to="/cart" className="relative p-2 hover:bg-white/5 rounded-full transition-colors">
                <ShoppingBag className="w-6 h-6" />
                {cartItemCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-orange-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border-2 border-stone-50">
                    {cartItemCount}
                  </span>
                )}
              </Link>
              <Link to={user ? "/profile" : "/login"} className="hidden md:flex p-2 hover:bg-white/5 rounded-full transition-colors">
                <UserIcon className="w-6 h-6" />
              </Link>
              
              <button 
                className="md:hidden p-2 hover:bg-white/5 rounded-full"
                onClick={() => setIsMobileMenuOpen(true)}
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </nav>
      {/* Mobile Bottom Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-red-600 border-t border-red-700 flex justify-around items-center py-3 z-50 pb-safe shadow-[0_-4px_10px_rgba(0,0,0,0.15)]">
        <Link to="/" className="flex flex-col items-center text-red-100 hover:text-yellow-400">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
          <span className="text-[10px] font-bold mt-1">Home</span>
        </Link>
        <Link to="/menu" className="flex flex-col items-center text-red-100 hover:text-yellow-400">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M12 2v20"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
          <span className="text-[10px] font-bold mt-1">Menu</span>
        </Link>
        <Link to="/menu" className="flex flex-col items-center text-red-100 hover:text-yellow-400">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          <span className="text-[10px] font-bold mt-1">Search</span>
        </Link>
        <Link to={user ? "/profile" : "/login"} className="flex flex-col items-center text-red-100 hover:text-yellow-400">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          <span className="text-[10px] font-bold mt-1">Profile</span>
        </Link>
        <Link to="/cart" className="flex flex-col items-center text-red-100 hover:text-yellow-400 relative">
          <ShoppingBag className="w-6 h-6" />
          <span className="text-[10px] font-bold mt-1">Cart</span>
          {cartItemCount > 0 && (
            <span className="absolute -top-1 -right-2 bg-yellow-400 text-red-900 text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
              {cartItemCount}
            </span>
          )}
        </Link>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-[#FFF5F5]/80 z-50 md:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div 
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-4/5 max-w-sm bg-white border-l border-stone-200 z-50 shadow-2xl flex flex-col"
            >
              <div className="p-4 flex justify-end border-b border-stone-200">
                <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 hover:bg-white/5 rounded-full">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex flex-col p-6 gap-6 text-lg font-medium">
                <Link to="/" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
                <Link to="/menu" onClick={() => setIsMobileMenuOpen(false)}>Menu</Link>
                <Link to="/offers" onClick={() => setIsMobileMenuOpen(false)}>Offers</Link>
                <Link to="/wishlist" onClick={() => setIsMobileMenuOpen(false)}>Wishlist</Link>
                <Link to="/track" onClick={() => setIsMobileMenuOpen(false)}>Track Order</Link>
                <div className="h-px bg-white/10 my-2" />
                <Link to={user ? "/profile" : "/login"} onClick={() => setIsMobileMenuOpen(false)}>
                  {user ? "My Profile" : "Sign In"}
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Closed Banner */}
      {!settings.isOpen && (
        <div className="bg-red-600 text-white text-center py-2 px-4 text-sm font-bold">
          We are currently closed for new orders. You can still browse our menu.
        </div>
      )}
      {/* Main Content */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-white text-stone-600 py-12 mt-auto border-t border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <span className="font-black text-2xl tracking-tighter text-stone-900 block mb-4">
              <span className="text-orange-600 underline decoration-4 underline-offset-4">THE</span> PRINCE PIZZA
            </span>
            <p className="text-sm text-stone-500 mb-4">{settings.about}</p>
            <p className="text-sm flex items-center gap-2">
              <MapPin className="w-4 h-4 text-orange-600" />
              {settings.address}
            </p>
          </div>
          <div>
            <h4 className="text-stone-900 font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/menu" className="hover:text-stone-900 transition-colors">Menu</Link></li>
              <li><Link to="/offers" className="hover:text-stone-900 transition-colors">Offers</Link></li>
              <li><Link to="/combos" className="hover:text-stone-900 transition-colors">Combos</Link></li>
              <li><Link to="/track" className="hover:text-stone-900 transition-colors">Track Order</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-stone-900 font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/contact" className="hover:text-stone-900 transition-colors">Contact Us</Link></li>
              <li><Link to="/help" className="hover:text-stone-900 transition-colors">Help & FAQ</Link></li>
              <li><a href={settings.mapsLink} target="_blank" rel="noreferrer" className="hover:text-stone-900 transition-colors">Get Directions</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-stone-900 font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/terms" className="hover:text-stone-900 transition-colors">Terms of Service</Link></li>
              <li><Link to="/privacy" className="hover:text-stone-900 transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-stone-200 text-[10px] uppercase font-bold tracking-[0.2em] text-stone-400 text-center flex flex-col md:flex-row justify-between items-center gap-4">
          <div>&copy; {new Date().getFullYear()} THE Prince Pizza • All Rights Reserved</div>
          <div className="flex gap-8">
            <Link to="/terms" className="hover:text-stone-900">Terms</Link>
            <Link to="/privacy" className="hover:text-stone-900">Privacy</Link>
            <Link to="/help" className="hover:text-stone-900">Help & Support</Link>
            <Link to="/admin" className="text-orange-600 hover:text-orange-700 font-bold border-l border-stone-300 pl-8">Admin Panel</Link>
          </div>
        </div>
      </footer>
      {/* Floating Admin Button for Demo */}
      <Link to="/admin" className="fixed bottom-20 right-4 md:bottom-8 md:right-8 bg-stone-900 text-white px-4 py-2 rounded-full font-bold text-xs shadow-xl z-50 flex items-center gap-2 border-2 border-white/20 hover:scale-105 transition-transform">
        <Settings className="w-3 h-3" />
        Admin Demo
      </Link>
    </div>
  );
};
