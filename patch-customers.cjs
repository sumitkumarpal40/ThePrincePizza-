const fs = require('fs');
const code = `import React, { useState, useEffect } from 'react';
import { getUsers } from '../../services/auth';
import { getOrders } from '../../services/orders';
import { User, Order } from '../../types';
import { formatPrice } from '../../lib/utils';
import { Eye, X, MapPin, Receipt } from 'lucide-react';

export const AdminCustomers = () => {
  const [customers, setCustomers] = useState<(User & { totalOrders: number, totalSpent: number, lastOrder?: string })[]>([]);
  const [viewing, setViewing] = useState<(User & { orders: Order[] }) | null>(null);

  useEffect(() => {
    const allUsers = getUsers().filter(u => u.role === 'customer');
    const allOrders = getOrders();
    
    const enriched = allUsers.map(u => {
      const uOrders = allOrders.filter(o => o.customerId === u.id);
      return {
        ...u,
        totalOrders: uOrders.length,
        totalSpent: uOrders.reduce((sum, o) => sum + o.total, 0),
        lastOrder: uOrders.length > 0 ? uOrders[0].createdAt : undefined
      };
    });
    setCustomers(enriched.sort((a,b) => b.totalSpent - a.totalSpent));
  }, []);

  const viewCustomer = (id: string) => {
    const user = getUsers().find(u => u.id === id);
    if (!user) return;
    const uOrders = getOrders().filter(o => o.customerId === id).sort((a,b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    setViewing({ ...user, orders: uOrders });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold tracking-tight text-stone-900">Customers</h1>
      </div>

      <div className="bg-white rounded-2xl border border-stone-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-stone-50 border-b border-stone-200 text-stone-600 font-medium">
              <tr>
                <th className="px-6 py-4">Name</th>
                <th className="px-6 py-4">Contact</th>
                <th className="px-6 py-4">Orders</th>
                <th className="px-6 py-4">Total Spent</th>
                <th className="px-6 py-4">Last Order</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {customers.length === 0 ? (
                <tr><td colSpan={6} className="px-6 py-12 text-center text-stone-500">No customers found.</td></tr>
              ) : customers.map(c => (
                <tr key={c.id} className="hover:bg-stone-50 transition-colors">
                  <td className="px-6 py-4 font-bold text-stone-900">{c.name}</td>
                  <td className="px-6 py-4">
                    <div className="text-stone-900">{c.email}</div>
                    <div className="text-xs text-stone-500">{c.phone}</div>
                  </td>
                  <td className="px-6 py-4 font-bold text-stone-900">{c.totalOrders}</td>
                  <td className="px-6 py-4 font-bold text-orange-600">{formatPrice(c.totalSpent)}</td>
                  <td className="px-6 py-4 text-stone-600">{c.lastOrder ? new Date(c.lastOrder).toLocaleDateString() : 'Never'}</td>
                  <td className="px-6 py-4 text-right">
                    <button onClick={() => viewCustomer(c.id)} className="p-2 text-stone-400 hover:text-orange-600 hover:bg-orange-50 rounded-lg transition-colors">
                      <Eye className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {viewing && (
        <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex justify-end">
          <div className="bg-white w-full max-w-xl h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-200">
            <div className="p-6 border-b border-stone-100 flex justify-between items-center bg-stone-50 shrink-0">
              <div>
                <h2 className="text-xl font-bold text-stone-900">Customer Profile</h2>
              </div>
              <button onClick={() => setViewing(null)} className="p-2 text-stone-400 hover:text-stone-900 hover:bg-stone-200 rounded-full transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 space-y-8 bg-stone-50/30">
              
              <div className="bg-white p-5 rounded-xl border border-stone-100 shadow-sm space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center font-bold text-2xl">
                    {viewing.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h3 className="font-bold text-stone-900 text-lg">{viewing.name}</h3>
                    <div className="text-sm text-stone-500">{viewing.email} &bull; {viewing.phone}</div>
                  </div>
                </div>
              </div>

              {viewing.addresses.length > 0 && (
                <div className="bg-white p-5 rounded-xl border border-stone-100 shadow-sm space-y-4">
                  <h3 className="font-bold text-stone-900 flex items-center gap-2"><MapPin className="w-5 h-5 text-orange-600" /> Saved Addresses</h3>
                  <div className="space-y-3">
                    {viewing.addresses.map(a => (
                      <div key={a.id} className="p-3 bg-stone-50 border border-stone-100 rounded-lg text-sm">
                        <span className="font-bold text-stone-900 block mb-1">{a.fullName} {a.isDefault && <span className="ml-2 text-[10px] bg-orange-100 text-orange-600 px-1.5 py-0.5 rounded">DEFAULT</span>}</span>
                        <div className="text-stone-600">{a.house}, {a.street}, {a.city}, {a.state} {a.pincode}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="bg-white p-5 rounded-xl border border-stone-100 shadow-sm space-y-4">
                <h3 className="font-bold text-stone-900 flex items-center gap-2"><Receipt className="w-5 h-5 text-orange-600" /> Order History ({viewing.orders.length})</h3>
                {viewing.orders.length === 0 ? (
                  <div className="text-sm text-stone-500 pb-2">No orders placed yet.</div>
                ) : (
                  <div className="space-y-3">
                    {viewing.orders.map(o => (
                      <div key={o.id} className="p-4 bg-stone-50 border border-stone-100 rounded-lg flex justify-between items-center">
                        <div>
                          <div className="font-bold text-stone-900">{o.id}</div>
                          <div className="text-xs text-stone-500 mt-1">{new Date(o.createdAt).toLocaleString()}</div>
                        </div>
                        <div className="text-right">
                          <div className="font-black text-stone-900">{formatPrice(o.total)}</div>
                          <div className={\`text-[10px] font-bold mt-1 px-1.5 py-0.5 rounded inline-block \${o.status === 'Delivered' ? 'bg-green-100 text-green-700' : 'bg-stone-200 text-stone-700'}\`}>
                            {o.status.toUpperCase()}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>
          </div>
        </div>
      )}
    </div>
  );
};
`;
fs.writeFileSync('src/admin/pages/Customers.tsx', code);
