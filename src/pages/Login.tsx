import React, { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useStore } from '../store/StoreContext';
import { loginCustomer, registerCustomer } from '../services/auth';
import toast from 'react-hot-toast';

export const Login = () => {
  const navigate = useNavigate();
  const { user, setUser } = useStore();
  
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState(''); // Just for demo UI

  if (user) {
    return <Navigate to="/profile" replace />;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLogin) {
      const loggedIn = loginCustomer(email, password);
      if (loggedIn) {
        setUser(loggedIn);
        toast.success('Signed in successfully');
        navigate(-1); // Go back to where they were
      } else {
        toast.error('Invalid credentials or user does not exist.');
      }
    } else {
      if (!name || !email || !phone) {
        toast.error('Please fill all fields');
        return;
      }
      const newUser = registerCustomer(name, email, phone);
      setUser(newUser);
      toast.success('Account created successfully');
      navigate('/profile');
    }
  };

  return (
    <div className="max-w-md mx-auto py-12">
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-stone-100">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-extrabold tracking-tight text-stone-900 mb-2">
            {isLogin ? 'Welcome Back' : 'Create Account'}
          </h1>
          <p className="text-stone-600">
            {isLogin ? 'Sign in to access your saved addresses and orders.' : 'Join us for a faster checkout experience.'}
          </p>
        </div>

        <div className="bg-blue-100 border border-blue-200 text-blue-800 p-4 rounded-xl text-sm mb-6">
          <strong>Demo Note:</strong> This is a local-only authentication system. Firebase Auth should be integrated before production.
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div>
              <label className="block text-sm font-medium text-stone-600 mb-1">Full Name</label>
              <input 
                type="text" 
                value={name} onChange={e => setName(e.target.value)}
                className="w-full px-4 py-3 bg-stone-100 border border-stone-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none text-stone-900"
                required={!isLogin}
              />
            </div>
          )}
          
          <div>
            <label className="block text-sm font-medium text-stone-600 mb-1">Email Address</label>
            <input 
              type="email" 
              value={email} onChange={e => setEmail(e.target.value)}
              className="w-full px-4 py-3 bg-stone-100 border border-stone-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none text-stone-900"
              required
            />
          </div>
          
          {!isLogin && (
            <div>
              <label className="block text-sm font-medium text-stone-600 mb-1">Phone Number</label>
              <input 
                type="tel" 
                value={phone} onChange={e => setPhone(e.target.value)}
                className="w-full px-4 py-3 bg-stone-100 border border-stone-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none text-stone-900"
                required={!isLogin}
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-stone-600 mb-1">Password</label>
            <input 
              type="password" 
              value={password} onChange={e => setPassword(e.target.value)}
              className="w-full px-4 py-3 bg-stone-100 border border-stone-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none text-stone-900"
              required
            />
          </div>

          <button 
            type="submit"
            className="w-full bg-orange-600 hover:bg-orange-500 text-white py-4 rounded-xl font-bold transition-all shadow-lg shadow-orange-600/30 mt-4"
          >
            {isLogin ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <div className="mt-8 text-center">
          <button 
            onClick={() => setIsLogin(!isLogin)}
            className="text-stone-500 hover:text-orange-600 font-medium transition-colors"
          >
            {isLogin ? "Don't have an account? Sign up" : "Already have an account? Sign in"}
          </button>
        </div>
      </div>
    </div>
  );
};
