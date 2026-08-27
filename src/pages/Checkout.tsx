import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/StoreContext';
import { formatPrice, generateId } from '../lib/utils';
import { saveOrder } from '../services/orders';
import { getCoupons } from '../services/catalog';
import { Order, Address } from '../types';
import toast from 'react-hot-toast';
import { MapPin, Truck, CreditCard, ChevronRight } from 'lucide-react';

export const Checkout = () => {
  const navigate = useNavigate();
  const { cart, cartTotal, emptyCart, user, settings } = useStore();

  const [deliveryDistance, setDeliveryDistance] = useState<number>(2);
  const [paymentMethod, setPaymentMethod] = useState<'Cash on Delivery' | 'Online Payment - Demo'>('Cash on Delivery');
  
  // Quick demo address state
  const [address, setAddress] = useState<Address>({
    id: generateId('addr'),
    fullName: user?.name || '',
    phone: user?.phone || '',
    house: '123 Demo St',
    street: 'Test Road',
    city: 'Demo City',
    state: 'DS',
    pincode: '123456',
    isDefault: true
  });

  useEffect(() => {
    if (cart.length === 0) {
      navigate('/cart');
    }
  }, [cart, navigate]);

  // Delivery fee logic
  const { maxRadius, freeRadius, perKmCharge, minOrder } = settings.deliverySettings;
  let deliveryFee = 0;
  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [couponApplied, setCouponApplied] = useState(false);

  const applyCoupon = () => {
    if (!couponCode) return;
    const coupons = getCoupons().filter(c => c.enabled);
    const coupon = coupons.find(c => c.code.toUpperCase() === couponCode.toUpperCase());
    if (!coupon) {
      toast.error('Invalid coupon code');
      return;
    }
    if (cartTotal < coupon.minOrder) {
      toast.error(`Minimum order of ₹${coupon.minOrder} required`);
      return;
    }
    setDiscount(coupon.discountType === 'percentage' ? (cartTotal * coupon.discountValue) / 100 : coupon.discountValue);
    setCouponApplied(true);
    toast.success('Coupon applied successfully!');
  };

  const removeCoupon = () => {
    setCouponCode('');
    setDiscount(0);
    setCouponApplied(false);
  };

  
  let distanceError = '';
  if (subtotal < minOrder) {
    distanceError = `Minimum order amount is ₹${minOrder}. Please add more items.`;
  } else 

  if (deliveryDistance > maxRadius) {
    distanceError = `Sorry, delivery is currently available only within ${maxRadius} KM.`;
  } else if (deliveryDistance > freeRadius) {
    deliveryFee = Math.ceil(deliveryDistance - freeRadius) * perKmCharge;
  }

  const taxes = cartTotal * 0.05; // 5% demo tax
  const grandTotal = cartTotal + deliveryFee + taxes;

  const handlePlaceOrder = () => {
    if (distanceError) {
      toast.error('Cannot place order: ' + distanceError);
      return;
    }
    if (!user) {
      // Allow guest checkout for demo by creating a dummy customer ID
      toast.success('Proceeding as Guest (Demo)');
    }

    const orderId = `TPP-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    
    const newOrder: Order = {
      id: orderId,
      customerId: user?.id || generateId('guest'),
      customerName: address.fullName,
      customerPhone: address.phone,
      address,
      items: cart,
      subtotal: cartTotal,
      discount: 0,
      deliveryFee,
      taxes,
      total: grandTotal,
      paymentMethod,
      status: 'Order Placed',
      deliveryDistance,
      createdAt: new Date().toISOString()
    };

    saveOrder(newOrder);
    emptyCart();
    toast.success('Order Placed Successfully!');
    navigate(`/order/${newOrder.id}`);
  };

  return (
    <div className="max-w-5xl mx-auto pb-16">
      <h1 className="text-3xl font-extrabold tracking-tight text-stone-900 mb-8">Checkout</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Checkout Forms */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Guest Warning */}
          {!user && (
            <div className="bg-orange-50 border border-orange-200 p-6 rounded-2xl flex items-start gap-4">
              <div className="flex-1">
                <h3 className="font-bold text-orange-700 text-lg mb-1">Checking out as Guest</h3>
                <p className="text-orange-600/80 text-sm">Sign in to earn rewards, save your addresses, and track orders easily.</p>
              </div>
              <button onClick={() => navigate('/login')} className="bg-orange-600 text-white px-4 py-2 rounded-xl text-sm font-bold shrink-0 hover:bg-orange-500 transition-colors">
                Sign In
              </button>
            </div>
          )}

          {/* Delivery Details */}
          <section className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-stone-200">
              <div className="w-10 h-10 rounded-full bg-orange-50 border border-orange-200 flex items-center justify-center text-orange-600">
                <MapPin className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-bold text-stone-900">Delivery Details</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-stone-600 mb-1">Full Name</label>
                <input 
                  type="text" 
                  value={address.fullName} 
                  onChange={e => setAddress({...address, fullName: e.target.value})}
                  className="w-full px-4 py-2 bg-stone-100 border border-stone-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-stone-900"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-600 mb-1">Phone Number</label>
                <input 
                  type="tel" 
                  value={address.phone} 
                  onChange={e => setAddress({...address, phone: e.target.value})}
                  className="w-full px-4 py-2 bg-stone-100 border border-stone-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-stone-900"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-stone-600 mb-1">House / Flat / Street</label>
                <textarea 
                  value={`${address.house}, ${address.street}`} 
                  onChange={e => {
                    const parts = e.target.value.split(',');
                    setAddress({...address, house: parts[0]?.trim() || '', street: parts.slice(1).join(',')?.trim() || ''});
                  }}
                  rows={2}
                  className="w-full px-4 py-2 bg-stone-100 border border-stone-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-stone-900"
                />
              </div>
            </div>
          </section>

          {/* Demo Distance Calculator */}
          <section className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100">
             <div className="flex items-center gap-3 mb-6 pb-4 border-b border-stone-200">
              <div className="w-10 h-10 rounded-full bg-orange-50 border border-orange-200 flex items-center justify-center text-orange-600">
                <Truck className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-stone-900">Demo Distance Calculator</h2>
                <p className="text-sm text-stone-500">Google Maps not connected for demo. Set distance manually.</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-end">
                <label className="font-medium text-stone-600">Delivery Distance (KM)</label>
                <span className="font-bold text-xl text-orange-600">{deliveryDistance} KM</span>
              </div>
              <input 
                type="range" 
                min="0" max="15" step="0.5"
                value={deliveryDistance} 
                onChange={e => setDeliveryDistance(parseFloat(e.target.value))}
                className="w-full accent-orange-600"
              />
              
              {distanceError ? (
                <div className="p-4 bg-red-100 text-red-700 rounded-xl font-medium border border-red-200">
                  {distanceError}
                </div>
              ) : (
                <div className="p-4 bg-green-100 text-green-700 rounded-xl font-medium border border-green-200 flex justify-between">
                  <span>Delivery Fee</span>
                  <span>{deliveryFee === 0 ? 'FREE' : formatPrice(deliveryFee)}</span>
                </div>
              )}
            </div>
          </section>

          {/* Payment Method */}
          <section className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-stone-200">
              <div className="w-10 h-10 rounded-full bg-orange-50 border border-orange-200 flex items-center justify-center text-orange-600">
                <CreditCard className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-bold text-stone-900">Payment Method</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {['Cash on Delivery', 'Online Payment - Demo'].map(method => (
                <label 
                  key={method}
                  className={`flex items-center gap-3 p-4 border-2 rounded-xl cursor-pointer transition-all ${paymentMethod === method ? 'border-orange-300 bg-orange-50' : 'border-stone-100 bg-stone-100 hover:border-orange-300'}`}
                >
                  <input 
                    type="radio" 
                    name="payment" 
                    checked={paymentMethod === method}
                    onChange={() => setPaymentMethod(method as any)}
                    className="w-5 h-5 text-orange-600 bg-stone-200 border-stone-300 focus:ring-orange-500 focus:ring-offset-white"
                  />
                  <span className={`font-bold ${paymentMethod === method ? 'text-stone-900' : 'text-stone-600'}`}>{method}</span>
                </label>
              ))}
            </div>
          </section>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100 sticky top-24">
            <h3 className="font-bold text-xl mb-4 text-stone-900">Order Summary</h3>
            
            <div className="space-y-4 mb-6 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
              {cart.map(item => (
                <div key={item.id} className="flex justify-between text-sm">
                  <div className="flex gap-2 text-stone-700">
                    <span className="font-bold text-stone-900">{item.quantity}x</span>
                    <span className="line-clamp-1">{item.product.name}</span>
                  </div>
                  <span className="font-medium shrink-0 text-stone-900">{formatPrice(item.itemTotal * item.quantity)}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-stone-200 pt-4 space-y-3 text-sm mb-6">
              <div className="flex justify-between text-stone-600">
                <span>Subtotal</span>
                <span className="font-medium text-stone-700">{formatPrice(cartTotal)}</span>
              </div>
              <div className="flex justify-between text-stone-600">
                <span>Delivery Fee</span>
                <span className="font-medium text-orange-600">{deliveryFee === 0 ? 'FREE' : formatPrice(deliveryFee)}</span>
              </div>
              <div className="flex justify-between text-stone-600">
                <span>Taxes (Demo)</span>
                <span className="font-medium text-stone-700">{formatPrice(taxes)}</span>
              </div>
              <div className="border-t border-stone-200 pt-3 mt-3 flex justify-between items-end">
                <span className="font-bold text-stone-900">Grand Total</span>
                <span className="font-extrabold text-2xl text-stone-900">{formatPrice(grandTotal)}</span>
              </div>
            </div>

            <button
              disabled={!!distanceError}
              onClick={handlePlaceOrder}
              className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${
                !distanceError 
                ? 'bg-orange-600 hover:bg-orange-500 text-white shadow-lg shadow-orange-600/30' 
                : 'bg-stone-100 text-stone-500 cursor-not-allowed'
              }`}
            >
              Place Order <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
