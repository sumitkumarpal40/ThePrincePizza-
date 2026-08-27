const fs = require('fs');

const code = `import React, { useEffect, useState } from 'react';
import { getOrders } from '../../services/orders';
import { getProducts, getCategories } from '../../services/catalog';
import { getUsers } from '../../services/auth';
import { Order, Product, Category, User } from '../../types';
import { formatPrice } from '../../lib/utils';
import { DollarSign, ShoppingCart, Pizza, Users, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';

export const AdminDashboard = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [customers, setCustomers] = useState<User[]>([]);

  useEffect(() => {
    setOrders(getOrders().sort((a,b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
    setProducts(getProducts());
    setCustomers(getUsers().filter(u => u.role === 'customer'));
  }, []);

  const todayStr = new Date().toDateString();
  const todayOrders = orders.filter(o => new Date(o.createdAt).toDateString() === todayStr);
  const todayRevenue = todayOrders.reduce((sum, o) => sum + o.total, 0);
  const pendingOrders = orders.filter(o => !['Delivered', 'Cancelled', 'Rejected'].includes(o.status));
  
  // Charts Data
  const statusCounts = orders.reduce((acc, o) => {
    acc[o.status] = (acc[o.status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const pieData = Object.keys(statusCounts).map(key => ({
    name: key, value: statusCounts[key]
  }));

  const COLORS = ['#f97316', '#3b82f6', '#8b5cf6', '#22c55e', '#ef4444', '#64748b'];

  const last7Days = [...Array(7)].map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - i);
    d.setHours(0,0,0,0);
    return d;
  }).reverse();

  const barData = last7Days.map(date => {
    const dayOrders = orders.filter(o => new Date(o.createdAt).toDateString() === date.toDateString());
    return {
      name: date.toLocaleDateString('en-US', { weekday: 'short' }),
      Revenue: dayOrders.reduce((sum, o) => sum + o.total, 0)
    };
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-stone-900">Dashboard Overview</h1>
        <p className="text-stone-600 text-sm mt-1">Welcome back to THE Prince Pizza admin control panel.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="bg-white p-6 rounded-2xl border border-stone-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center shrink-0">
            <DollarSign className="w-6 h-6" />
          </div>
          <div>
            <p className="text-stone-500 text-sm font-medium">Today's Revenue</p>
            <p className="text-2xl font-black text-stone-900">{formatPrice(todayRevenue)}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-stone-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center shrink-0">
            <ShoppingCart className="w-6 h-6" />
          </div>
          <div>
            <p className="text-stone-500 text-sm font-medium">Today's Orders</p>
            <p className="text-2xl font-black text-stone-900">{todayOrders.length}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-stone-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center shrink-0">
            <Pizza className="w-6 h-6" />
          </div>
          <div>
            <p className="text-stone-500 text-sm font-medium">Active Products</p>
            <p className="text-2xl font-black text-stone-900">{products.filter(p=>p.enabled).length}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-stone-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center shrink-0">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <p className="text-stone-500 text-sm font-medium">Total Customers</p>
            <p className="text-2xl font-black text-stone-900">{customers.length}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Charts: Revenue */}
        <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-6">
          <h2 className="font-bold text-stone-900 mb-6 flex items-center gap-2"><TrendingUp className="w-5 h-5 text-orange-600" /> Revenue (Last 7 Days)</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f5f5f4" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#78716c', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#78716c', fontSize: 12}} tickFormatter={v => '₹'+v} />
                <Tooltip cursor={{fill: '#f5f5f4'}} contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                <Bar dataKey="Revenue" fill="#ea580c" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Charts: Order Status */}
        <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-6">
          <h2 className="font-bold text-stone-900 mb-6">Order Status Distribution</h2>
          <div className="h-64 flex items-center justify-center">
            {orders.length === 0 ? (
              <div className="text-stone-500 text-sm">No order data yet.</div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={pieData} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                    {pieData.map((entry, index) => <Cell key={\`cell-\${index}\`} fill={COLORS[index % COLORS.length]} />)}
                  </Pie>
                  <Tooltip contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
          <div className="flex flex-wrap gap-3 justify-center mt-2">
            {pieData.map((entry, idx) => (
              <div key={idx} className="flex items-center gap-1.5 text-xs text-stone-600">
                <div className="w-3 h-3 rounded-full" style={{backgroundColor: COLORS[idx % COLORS.length]}}></div>
                {entry.name} ({entry.value})
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pending Orders List */}
        <div className="bg-white rounded-2xl border border-stone-100 shadow-sm overflow-hidden flex flex-col">
          <div className="p-6 border-b border-stone-100 flex justify-between items-center bg-stone-50/50">
            <h2 className="font-bold text-stone-900">Pending Orders ({pendingOrders.length})</h2>
            <Link to="/admin/orders" className="text-orange-600 text-sm font-bold hover:underline">View All</Link>
          </div>
          <div className="flex-1 overflow-y-auto max-h-[400px]">
            {pendingOrders.length === 0 ? (
               <div className="p-12 text-center text-stone-500 text-sm">No pending orders.</div>
            ) : (
              <ul className="divide-y divide-stone-100">
                {pendingOrders.slice(0, 10).map(order => (
                  <li key={order.id} className="p-4 hover:bg-stone-50/50 transition-colors">
                    <div className="flex justify-between items-start mb-1">
                      <Link to={\`/admin/orders\`} className="font-bold text-stone-900 hover:text-orange-600 transition-colors">{order.id}</Link>
                      <span className="text-[10px] font-bold px-2 py-1 bg-orange-100 text-orange-700 rounded-full">{order.status.toUpperCase()}</span>
                    </div>
                    <div className="flex justify-between items-end mt-2">
                      <div className="text-sm text-stone-600">
                        {order.customerName} &bull; {order.items.length} items
                      </div>
                      <span className="font-black text-stone-900">{formatPrice(order.total)}</span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Recent Orders List */}
        <div className="bg-white rounded-2xl border border-stone-100 shadow-sm overflow-hidden flex flex-col">
          <div className="p-6 border-b border-stone-100 flex justify-between items-center bg-stone-50/50">
            <h2 className="font-bold text-stone-900">Recent Orders</h2>
          </div>
          <div className="flex-1 overflow-y-auto max-h-[400px]">
            {orders.length === 0 ? (
               <div className="p-12 text-center text-stone-500 text-sm">No orders placed yet.</div>
            ) : (
              <ul className="divide-y divide-stone-100">
                {orders.slice(0, 10).map(order => (
                  <li key={order.id} className="p-4 hover:bg-stone-50/50 transition-colors">
                    <div className="flex justify-between items-start mb-1">
                      <div className="font-bold text-stone-900">{order.id}</div>
                      <span className="text-xs text-stone-500">{new Date(order.createdAt).toLocaleDateString()}</span>
                    </div>
                    <div className="flex justify-between items-end mt-2">
                      <div className="text-sm text-stone-600">{order.customerName}</div>
                      <span className="font-black text-stone-900">{formatPrice(order.total)}</span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};
`
fs.writeFileSync('src/admin/pages/Dashboard.tsx', code);
