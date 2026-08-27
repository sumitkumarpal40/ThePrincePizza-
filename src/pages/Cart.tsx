import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../store/StoreContext';
import { formatPrice } from '../lib/utils';
import { Minus, Plus, Trash2, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export const Cart = () => {
  const { cart, removeFromCart, updateCartItemQuantity, cartTotal, settings } = useStore();
  const navigate = useNavigate();

  const minOrder = settings.deliverySettings.minOrder;
  const isMinOrderReached = cartTotal >= minOrder;

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
        <div className="w-24 h-24 bg-orange-50 rounded-full flex items-center justify-center text-orange-600 mb-6 border border-orange-200">
          <Trash2 className="w-10 h-10" />
        </div>
        <h2 className="text-3xl font-bold text-stone-900 mb-4">Your cart is waiting for something delicious.</h2>
        <p className="text-stone-600 max-w-md mb-8">
          Looks like you haven't added anything to your cart yet. Browse our menu to find something delicious!
        </p>
        <Link to="/menu" className="bg-orange-600 hover:bg-orange-500 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg shadow-orange-600/30">
          Explore Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-3xl font-extrabold tracking-tight text-stone-900 mb-8">Your Cart</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {cart.map(item => (
            <motion.div 
              layout
              key={item.id} 
              className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-stone-100 flex flex-col sm:flex-row gap-4 sm:gap-6"
            >
              <div className="w-full sm:w-24 h-32 sm:h-24 rounded-xl overflow-hidden shrink-0 bg-stone-50">
                <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
              </div>
              
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start">
                    <h3 className="font-bold text-lg text-stone-900">{item.product.name}</h3>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-stone-500 hover:text-red-600 p-1 transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                  
                  <div className="text-sm text-stone-500 mt-1 space-y-1">
                    {item.selectedSize && <div>Size: <span className="font-medium text-stone-700">{item.selectedSize.name}</span></div>}
                    {item.selectedCrust && <div>Crust: <span className="font-medium text-stone-700">{item.selectedCrust.name}</span></div>}
                    {item.selectedToppings.length > 0 && (
                      <div>Toppings: <span className="font-medium text-stone-700">{item.selectedToppings.map(t => t.name).join(', ')}</span></div>
                    )}
                    {item.selectedAddOns.length > 0 && (
                      <div>Add-ons: <span className="font-medium text-stone-700">{item.selectedAddOns.map(a => a.name).join(', ')}</span></div>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center justify-between mt-4">
                  <div className="font-extrabold text-lg text-stone-900">
                    {formatPrice(item.itemTotal * item.quantity)}
                  </div>
                  
                  <div className="flex items-center gap-3 bg-stone-100 border border-stone-200 rounded-lg p-1">
                    <button 
                      onClick={() => updateCartItemQuantity(item.id, item.quantity - 1)}
                      className="p-1 hover:bg-stone-200 rounded text-stone-600 hover:text-stone-900 transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="font-bold w-6 text-center text-sm text-stone-900">{item.quantity}</span>
                    <button 
                      onClick={() => updateCartItemQuantity(item.id, item.quantity + 1)}
                      className="p-1 hover:bg-stone-200 rounded text-stone-600 hover:text-stone-900 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100 sticky top-24">
            <h3 className="font-bold text-xl text-stone-900 mb-6">Order Summary</h3>
            
            <div className="space-y-4 text-sm mb-6">
              <div className="flex justify-between text-stone-600">
                <span>Subtotal</span>
                <span className="font-medium text-stone-700">{formatPrice(cartTotal)}</span>
              </div>
              <div className="flex justify-between text-stone-600">
                <span>Taxes (Demo)</span>
                <span className="font-medium text-stone-700">{formatPrice(cartTotal * 0.05)}</span>
              </div>
              <div className="border-t border-stone-200 pt-4 mt-4 flex justify-between items-end">
                <span className="font-bold text-stone-900">Total</span>
                <span className="font-extrabold text-2xl text-stone-900">{formatPrice(cartTotal * 1.05)}</span>
              </div>
            </div>

            {!isMinOrderReached && (
              <div className="bg-orange-50 border border-orange-200 text-orange-700 p-4 rounded-xl text-sm mb-6 font-medium">
                Minimum order value is {formatPrice(minOrder)}. Add items worth {formatPrice(minOrder - cartTotal)} more to checkout.
              </div>
            )}

            <button
              disabled={!isMinOrderReached}
              onClick={() => navigate('/checkout')}
              className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${
                isMinOrderReached 
                ? 'bg-orange-600 hover:bg-orange-500 text-white shadow-lg shadow-orange-600/30' 
                : 'bg-stone-100 text-stone-500 cursor-not-allowed'
              }`}
            >
              Proceed to Checkout <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
