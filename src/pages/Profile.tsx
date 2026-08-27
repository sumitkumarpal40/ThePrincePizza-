import React, { useEffect, useState } from 'react';
import { Navigate, Link } from 'react-router-dom';
import { useStore } from '../store/StoreContext';
import { getOrders } from '../services/orders';
import { Order } from '../types';
import { formatPrice } from '../lib/utils';
import { LogOut, User as UserIcon, Package, MapPin, ChevronRight } from 'lucide-react';

export const Profile = () => {
  const { user, logout } = useStore();
  const [userOrders, setUserOrders] = useState<Order[]>([]);

  useEffect(() => {
    if (user) {
      const orders = getOrders().filter(o => o.customerId === user.id);
      setUserOrders(orders);
    }
  }, [user]);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row gap-6 items-center md:items-start justify-between bg-white rounded-3xl p-8 shadow-sm border border-stone-100">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
          <div className="w-24 h-24 bg-orange-50 border border-orange-200 rounded-full flex items-center justify-center text-orange-600 shrink-0">
            <UserIcon className="w-10 h-10" />
          </div>
          <div className="text-center md:text-left">
            <h1 className="text-3xl font-extrabold tracking-tight text-stone-900">{user.name}</h1>
            <p className="text-stone-600 font-medium mt-1">{user.email}</p>
            <p className="text-stone-600">{user.phone}</p>
          </div>
        </div>
        <button 
          onClick={logout}
          className="flex items-center gap-2 text-red-600 font-bold bg-red-100 border border-red-200 hover:bg-red-500/20 px-6 py-3 rounded-xl transition-colors"
        >
          <LogOut className="w-5 h-5" /> Sign Out
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Addresses */}
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-stone-100">
          <div className="flex items-center gap-3 mb-6">
            <MapPin className="w-6 h-6 text-orange-600" />
            <h2 className="text-xl font-bold text-stone-900">Saved Addresses</h2>
          </div>
          
          {user.addresses.length === 0 ? (
            <p className="text-stone-600 text-sm">No saved addresses yet. Add one during checkout.</p>
          ) : (
            <div className="space-y-4">
              {user.addresses.map(addr => (
                <div key={addr.id} className="p-4 bg-stone-100 border border-stone-200 rounded-xl relative">
                  {addr.isDefault && (
                    <span className="absolute top-4 right-4 bg-orange-50 border border-orange-200 text-orange-700 text-xs font-bold px-2 py-1 rounded uppercase">Default</span>
                  )}
                  <p className="font-bold text-stone-900">{addr.fullName}</p>
                  <p className="text-sm text-stone-600 mt-1">{addr.house}, {addr.street}</p>
                  <p className="text-sm text-stone-600">{addr.city}, {addr.state} - {addr.pincode}</p>
                  <p className="text-sm text-stone-600 mt-2">Phone: {addr.phone}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Orders */}
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-stone-100">
          <div className="flex items-center gap-3 mb-6">
            <Package className="w-6 h-6 text-orange-600" />
            <h2 className="text-xl font-bold text-stone-900">Recent Orders</h2>
          </div>

          {userOrders.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-stone-600 text-sm mb-4">You haven't placed any orders yet.</p>
              <Link to="/menu" className="text-orange-600 font-bold hover:underline">Explore Menu</Link>
            </div>
          ) : (
            <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
              {userOrders.map(order => (
                <Link 
                  key={order.id} 
                  to={`/order/${order.id}`}
                  className="block bg-stone-100 p-4 border border-stone-200 hover:border-orange-300 rounded-xl transition-colors group"
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="font-bold text-stone-900">{order.id}</p>
                      <p className="text-xs text-stone-600">{new Date(order.createdAt).toLocaleDateString()}</p>
                    </div>
                    <span className="font-extrabold text-orange-600">{formatPrice(order.total)}</span>
                  </div>
                  <div className="flex justify-between items-center mt-3 pt-3 border-t border-stone-200">
                    <span className={`text-xs font-bold px-2 py-1 rounded-full border ${
                      order.status === 'Delivered' ? 'bg-green-100 text-green-700 border-green-200' :
                      order.status === 'Cancelled' ? 'bg-red-100 text-red-700 border-red-200' :
                      'bg-orange-50 text-orange-700 border-orange-200'
                    }`}>
                      {order.status}
                    </span>
                    <span className="text-xs font-bold text-stone-500 group-hover:text-orange-600 flex items-center gap-1 transition-colors">
                      View <ChevronRight className="w-3 h-3" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
