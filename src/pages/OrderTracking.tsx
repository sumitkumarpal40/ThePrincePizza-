import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getOrders } from '../services/orders';
import { saveReview, getReviews } from '../services/catalog';
import { Order, OrderStatus } from '../types';
import { formatPrice } from '../lib/utils';
import { CheckCircle2, Clock, MapPin, Package, Bike, Home, AlertCircle, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

const STATUS_STAGES: { status: OrderStatus; label: string; icon: any }[] = [
  { status: 'Order Placed', label: 'Order Placed', icon: Clock },
  { status: 'Order Confirmed', label: 'Confirmed', icon: CheckCircle2 },
  { status: 'Preparing', label: 'Preparing Food', icon: Package },
  { status: 'Ready for Pickup', label: 'Ready', icon: Package },
  { status: 'Out for Delivery', label: 'Out for Delivery', icon: Bike },
  { status: 'Delivered', label: 'Delivered', icon: Home },
];

export const OrderTracking = () => {
  const { orderId } = useParams();
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    // In a real app we'd poll or use websockets. Here we just read local storage.
    // For demo purposes, we'll set up an interval to simulate real-time updates if admin changes it in another tab.
    const fetchOrder = () => {
      const orders = getOrders();
      const found = orders.find(o => o.id === orderId);
      if (found) setOrder(found);
    };
    
    fetchOrder();
    const interval = setInterval(fetchOrder, 2000);
    return () => clearInterval(interval);
  }, [orderId]);

  if (!order) {
    return <div className="text-center py-20">Loading order...</div>;
  }

  const isCancelled = order.status === 'Cancelled' || order.status === 'Rejected';
  
  // Find current stage index (ignore cancelled for the happy path timeline)
  const currentStageIndex = STATUS_STAGES.findIndex(s => s.status === order.status);

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-stone-100 text-center">
        {isCancelled ? (
          <div className="w-20 h-20 bg-red-100 border border-red-200 rounded-full flex items-center justify-center mx-auto mb-4 text-red-600">
            <AlertCircle className="w-10 h-10" />
          </div>
        ) : (
          <div className="w-20 h-20 bg-green-100 border border-green-200 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600">
            <CheckCircle2 className="w-10 h-10" />
          </div>
        )}
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-stone-900 mb-2">
          {isCancelled ? 'Order ' + order.status : 'Order ' + order.status}
        </h1>
        <p className="text-stone-600 font-medium">Order ID: <span className="text-stone-900 font-bold">{order.id}</span></p>
      </div>

      {/* Timeline */}
      {!isCancelled && (
        <div className="bg-white rounded-3xl p-6 md:p-10 shadow-sm border border-stone-100">
          <h3 className="font-bold text-lg mb-8 text-stone-900">Track Your Order</h3>
          
          <div className="relative">
            {/* Connecting line */}
            <div className="absolute left-[23px] top-4 bottom-4 w-1 bg-stone-100 rounded-full z-0" />
            
            <div className="space-y-8 relative z-10">
              {STATUS_STAGES.map((stage, index) => {
                const isCompleted = currentStageIndex >= index;
                const isCurrent = currentStageIndex === index;
                const Icon = stage.icon;
                
                return (
                  <div key={stage.status} className="flex items-center gap-6">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 border-4 border-white transition-colors duration-500 ${
                      isCompleted ? 'bg-orange-600 text-white shadow-lg shadow-orange-600/30' : 'bg-stone-100 text-stone-500'
                    }`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className={`font-bold text-lg ${isCompleted ? 'text-stone-900' : 'text-stone-500'}`}>
                        {stage.label}
                      </h4>
                      {isCurrent && (
                        <p className="text-orange-600 text-sm font-medium mt-1">
                          {stage.status === 'Preparing' ? 'The chef is preparing your meal.' : 
                           stage.status === 'Out for Delivery' ? 'Your rider is on the way.' : ''}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Order Details Summary */}
      <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-stone-100">
        <h3 className="font-bold text-lg mb-6 pb-4 border-b border-stone-200 text-stone-900">Order Summary</h3>
        
        <div className="space-y-4 mb-6">
          {order.items.map(item => (
             <div key={item.id} className="flex justify-between items-start text-sm">
                <div className="flex gap-3 text-stone-900">
                  <span className="font-bold bg-stone-100 w-6 h-6 rounded flex items-center justify-center shrink-0">{item.quantity}x</span>
                  <div>
                    <span className="font-semibold">{item.product.name}</span>
                    <div className="text-stone-500 text-xs mt-1 space-y-0.5">
                      {item.selectedSize && <div>Size: {item.selectedSize.name}</div>}
                      {item.selectedCrust && <div>Crust: {item.selectedCrust.name}</div>}
                      {item.selectedToppings.length > 0 && <div>Toppings: {item.selectedToppings.map(t=>t.name).join(', ')}</div>}
                      {item.selectedAddOns.length > 0 && <div>Add-ons: {item.selectedAddOns.map(a=>a.name).join(', ')}</div>}
                    </div>
                  </div>
                </div>
                <span className="font-bold shrink-0 mt-0.5 text-stone-900">{formatPrice(item.itemTotal * item.quantity)}</span>
              </div>
          ))}
        </div>

        <div className="border-t border-stone-200 pt-4 space-y-3 text-sm text-stone-600">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span className="font-medium text-stone-900">{formatPrice(order.subtotal)}</span>
          </div>
          <div className="flex justify-between">
            <span>Delivery Fee</span>
            <span className="font-medium text-stone-900">{formatPrice(order.deliveryFee)}</span>
          </div>
          <div className="flex justify-between">
            <span>Taxes</span>
            <span className="font-medium text-stone-900">{formatPrice(order.taxes)}</span>
          </div>
          <div className="border-t border-stone-200 pt-4 mt-2 flex justify-between items-center">
            <span className="font-bold text-stone-900 text-lg">Total Paid</span>
            <span className="font-extrabold text-2xl text-orange-600">{formatPrice(order.total)}</span>
          </div>
        </div>
      </div>
      
      {/* Delivery Info */}
      <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-stone-100 flex gap-4 items-start">
        <div className="w-12 h-12 rounded-full bg-orange-50 border border-orange-200 flex items-center justify-center text-orange-600 shrink-0">
          <MapPin className="w-6 h-6" />
        </div>
        <div>
          <h3 className="font-bold text-stone-900 mb-1">Delivering to</h3>
          <p className="text-stone-600 text-sm leading-relaxed max-w-md">
            {order.customerName}<br/>
            {order.address.house}, {order.address.street}<br/>
            {order.address.city}, {order.address.state} - {order.address.pincode}<br/>
            Phone: {order.customerPhone}
          </p>
        </div>
      </div>
      
      <div className="text-center">
        <Link to="/menu" className="inline-flex items-center gap-2 text-orange-600 font-bold hover:underline">
          <ChevronRight className="w-4 h-4 rotate-180" /> Back to Menu
        </Link>
      </div>
    </div>
  );
};
