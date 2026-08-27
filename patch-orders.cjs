const fs = require('fs');
const code = `import React, { useState, useEffect } from 'react';
import { getOrders, saveOrder } from '../../services/orders';
import { Order, OrderStatus } from '../../types';
import { formatPrice } from '../../lib/utils';
import toast from 'react-hot-toast';
import { X, Eye, Clock, MapPin, Receipt, CheckCircle, Truck, Package } from 'lucide-react';

export const AdminOrders = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [viewing, setViewing] = useState<Order | null>(null);

  const loadData = () => {
    setOrders(getOrders().sort((a,b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
  };

  useEffect(() => {
    loadData();
  }, []);

  const updateStatus = (order: Order, newStatus: OrderStatus) => {
    const updated = { ...order, status: newStatus };
    saveOrder(updated);
    loadData();
    toast.success(\`Order \${order.id} status updated to \${newStatus}\`);
    if (viewing?.id === order.id) {
      setViewing(updated);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Delivered': return 'bg-green-100 text-green-700 border-green-200';
      case 'Cancelled': case 'Rejected': return 'bg-red-100 text-red-700 border-red-200';
      case 'Order Placed': return 'bg-stone-100 text-stone-700 border-stone-200';
      case 'Out for Delivery': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Ready for Pickup': return 'bg-purple-100 text-purple-700 border-purple-200';
      default: return 'bg-orange-100 text-orange-700 border-orange-200';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold tracking-tight text-stone-900">Orders Management</h1>
      </div>

      <div className="bg-white rounded-2xl border border-stone-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-stone-50 border-b border-stone-200 text-stone-600 font-medium">
              <tr>
                <th className="px-6 py-4">Order ID</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Total</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {orders.length === 0 ? (
                <tr><td colSpan={6} className="px-6 py-12 text-center text-stone-500">No orders found.</td></tr>
              ) : orders.map(order => (
                <tr key={order.id} className="hover:bg-stone-50/50 transition-colors cursor-pointer" onClick={(e) => { if ((e.target as HTMLElement).tagName !== 'SELECT') setViewing(order); }}>
                  <td className="px-6 py-4 font-bold text-stone-900">{order.id}</td>
                  <td className="px-6 py-4 text-stone-600">{new Date(order.createdAt).toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <div className="font-bold text-stone-900">{order.customerName}</div>
                    <div className="text-xs text-stone-500">{order.customerPhone}</div>
                  </td>
                  <td className="px-6 py-4 font-bold text-stone-900">{formatPrice(order.total)}</td>
                  <td className="px-6 py-4">
                    <span className={\`px-2.5 py-1 text-xs font-bold rounded-full border \${getStatusColor(order.status)}\`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right" onClick={e => e.stopPropagation()}>
                    <div className="flex items-center justify-end gap-2">
                      <select 
                        value={order.status}
                        onChange={(e) => updateStatus(order, e.target.value as OrderStatus)}
                        className="bg-stone-50 border border-stone-200 text-stone-900 text-xs font-bold rounded-lg focus:ring-2 focus:ring-orange-500 outline-none px-2 py-1.5"
                      >
                        <option value="Order Placed">Order Placed</option>
                        <option value="Order Confirmed">Order Confirmed</option>
                        <option value="Preparing">Preparing</option>
                        <option value="Ready for Pickup">Ready for Pickup</option>
                        <option value="Out for Delivery">Out for Delivery</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Cancelled">Cancelled</option>
                        <option value="Rejected">Rejected</option>
                      </select>
                      <button onClick={() => setViewing(order)} className="p-1.5 text-stone-400 hover:text-orange-600 hover:bg-orange-50 rounded-md transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                    </div>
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
                <h2 className="text-xl font-bold text-stone-900">{viewing.id}</h2>
                <div className="text-sm text-stone-500 mt-1 flex items-center gap-2">
                  <Clock className="w-4 h-4" /> {new Date(viewing.createdAt).toLocaleString()}
                </div>
              </div>
              <button onClick={() => setViewing(null)} className="p-2 text-stone-400 hover:text-stone-900 hover:bg-stone-200 rounded-full transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 space-y-8 bg-stone-50/30">
              
              <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-stone-100 shadow-sm">
                <span className="font-bold text-stone-700">Current Status:</span>
                <select 
                  value={viewing.status}
                  onChange={(e) => updateStatus(viewing, e.target.value as OrderStatus)}
                  className="bg-orange-50 border border-orange-200 text-orange-800 text-sm font-bold rounded-lg focus:ring-2 focus:ring-orange-500 outline-none px-3 py-2"
                >
                  <option value="Order Placed">Order Placed</option>
                  <option value="Order Confirmed">Order Confirmed</option>
                  <option value="Preparing">Preparing</option>
                  <option value="Ready for Pickup">Ready for Pickup</option>
                  <option value="Out for Delivery">Out for Delivery</option>
                  <option value="Delivered">Delivered</option>
                  <option value="Cancelled">Cancelled</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>

              <div className="bg-white p-5 rounded-xl border border-stone-100 shadow-sm space-y-4">
                <h3 className="font-bold text-stone-900 flex items-center gap-2"><MapPin className="w-5 h-5 text-orange-600" /> Customer Details</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="text-stone-500 mb-1">Name</div>
                    <div className="font-bold text-stone-900">{viewing.customerName}</div>
                  </div>
                  <div>
                    <div className="text-stone-500 mb-1">Phone</div>
                    <div className="font-bold text-stone-900">{viewing.customerPhone}</div>
                  </div>
                </div>
                <div className="pt-2 border-t border-stone-100">
                  <div className="text-stone-500 mb-1 text-sm">Delivery Address</div>
                  <div className="font-medium text-stone-900 text-sm leading-relaxed">
                    {viewing.address.house}, {viewing.address.street}
                    {viewing.address.landmark && <><br/>Landmark: {viewing.address.landmark}</>}
                    <br/>{viewing.address.city}, {viewing.address.state} {viewing.address.pincode}
                  </div>
                  <div className="mt-2 text-xs font-bold text-blue-600 bg-blue-50 inline-block px-2 py-1 rounded">
                    Distance: {viewing.deliveryDistance.toFixed(1)} km
                  </div>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl border border-stone-100 shadow-sm">
                <h3 className="font-bold text-stone-900 flex items-center gap-2 mb-4"><Package className="w-5 h-5 text-orange-600" /> Order Items</h3>
                <div className="space-y-4">
                  {viewing.items.map((item, i) => (
                    <div key={i} className="flex justify-between items-start pb-4 border-b border-stone-100 last:border-0 last:pb-0">
                      <div>
                        <div className="font-bold text-stone-900">{item.quantity}x {item.product.name}</div>
                        <div className="text-xs text-stone-500 mt-1 space-y-0.5">
                          {item.selectedSize && <div>Size: {item.selectedSize.name}</div>}
                          {item.selectedCrust && <div>Crust: {item.selectedCrust.name}</div>}
                          {item.selectedToppings.length > 0 && <div>Toppings: {item.selectedToppings.map(t=>t.name).join(', ')}</div>}
                          {item.selectedAddOns.length > 0 && <div>Add-Ons: {item.selectedAddOns.map(a=>a.name).join(', ')}</div>}
                        </div>
                      </div>
                      <div className="font-bold text-stone-900">{formatPrice(item.itemTotal)}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl border border-stone-100 shadow-sm">
                <h3 className="font-bold text-stone-900 flex items-center gap-2 mb-4"><Receipt className="w-5 h-5 text-orange-600" /> Payment Summary</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-stone-600">
                    <span>Subtotal</span>
                    <span className="font-medium text-stone-900">{formatPrice(viewing.subtotal)}</span>
                  </div>
                  {viewing.discount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Discount</span>
                      <span className="font-bold">-{formatPrice(viewing.discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-stone-600">
                    <span>Delivery Fee</span>
                    <span className="font-medium text-stone-900">{viewing.deliveryFee === 0 ? 'FREE' : formatPrice(viewing.deliveryFee)}</span>
                  </div>
                  <div className="flex justify-between text-stone-600">
                    <span>Taxes</span>
                    <span className="font-medium text-stone-900">{formatPrice(viewing.taxes)}</span>
                  </div>
                  <div className="pt-3 border-t border-stone-100 flex justify-between items-center">
                    <span className="font-bold text-stone-900">Total</span>
                    <span className="text-xl font-black text-orange-600">{formatPrice(viewing.total)}</span>
                  </div>
                  <div className="pt-3 flex justify-between items-center text-xs">
                    <span className="text-stone-500">Payment Method</span>
                    <span className="font-bold text-stone-900 bg-stone-100 px-2 py-1 rounded">{viewing.paymentMethod}</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}
    </div>
  );
};
`;
fs.writeFileSync('src/admin/pages/Orders.tsx', code);
