import React, { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { loginAdmin, getAdminSession } from '../../services/auth';
import toast from 'react-hot-toast';

export const AdminLogin = () => {
  const navigate = useNavigate();
  const admin = getAdminSession();
  
  const [email, setEmail] = useState('admin@theprincepizza.demo');
  const [password, setPassword] = useState('admin123');

  if (admin) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const success = loginAdmin(email, password);
    if (success) {
      toast.success('Admin login successful');
      navigate('/admin/dashboard');
    } else {
      toast.error('Invalid admin credentials');
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col justify-center items-center p-4 selection:bg-red-500 selection:text-white">
      <div className="w-full max-w-md bg-white rounded-3xl p-8 border border-stone-100 shadow-2xl">
        <div className="text-center mb-8">
          <span className="font-bold text-3xl tracking-tighter text-stone-900 block">
            THE <span className="text-red-600">Prince</span> Pizza
          </span>
          <span className="text-stone-500 font-medium text-sm tracking-widest uppercase mt-2 block">Admin Portal</span>
        </div>

        <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl text-sm mb-6 leading-relaxed">
          <strong>Demo Mode:</strong> Use <code className="bg-stone-50 border border-stone-200 px-1.5 py-0.5 rounded text-red-600">admin@theprincepizza.demo</code> and <code className="bg-stone-50 border border-stone-200 px-1.5 py-0.5 rounded text-red-600">admin123</code> to login.
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-stone-600 mb-1">Admin Email</label>
            <input 
              type="email" 
              value={email} onChange={e => setEmail(e.target.value)}
              className="w-full px-4 py-3 bg-stone-100 border border-stone-200 text-stone-900 rounded-xl focus:ring-2 focus:ring-red-500 outline-none"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-stone-600 mb-1">Password</label>
            <input 
              type="password" 
              value={password} onChange={e => setPassword(e.target.value)}
              className="w-full px-4 py-3 bg-stone-100 border border-stone-200 text-stone-900 rounded-xl focus:ring-2 focus:ring-red-500 outline-none"
              required
            />
          </div>
          <button 
            type="submit"
            className="w-full bg-red-600 hover:bg-red-500 text-white py-4 rounded-xl font-bold transition-all mt-4"
          >
            Access Dashboard
          </button>
        </form>
      </div>
    </div>
  );
};
