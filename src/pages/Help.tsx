import React from 'react';
import { useStore } from '../store/StoreContext';
import { Phone, MapPin, Clock, Mail } from 'lucide-react';

export const Help = () => {
  const { settings } = useStore();

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="bg-white rounded-3xl p-6 md:p-8 border border-stone-100 text-center">
        <h1 className="text-3xl font-extrabold tracking-tight text-stone-900 mb-2">Help & Support</h1>
        <p className="text-stone-600">We're here to help! Get in touch with us.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 border border-stone-100 flex items-start gap-4 hover:border-orange-300 transition-colors">
          <div className="w-12 h-12 rounded-full bg-orange-50 flex items-center justify-center text-orange-600 shrink-0">
            <Phone className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-stone-900 text-lg mb-1">Call Us</h3>
            <p className="text-stone-600 mb-3">{settings.phone}</p>
            <a href={`tel:${settings.phone}`} className="inline-block bg-orange-600 text-white font-bold px-4 py-2 rounded-lg text-sm hover:bg-orange-500">
              Call Now
            </a>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-stone-100 flex items-start gap-4 hover:border-orange-300 transition-colors">
          <div className="w-12 h-12 rounded-full bg-orange-50 flex items-center justify-center text-orange-600 shrink-0">
            <MapPin className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-stone-900 text-lg mb-1">Visit Us</h3>
            <p className="text-stone-600 mb-3 text-sm">{settings.address}</p>
            <a href={settings.mapsLink} target="_blank" rel="noreferrer" className="inline-block border border-orange-600 text-orange-600 font-bold px-4 py-2 rounded-lg text-sm hover:bg-orange-50">
              Get Directions
            </a>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-6 md:p-8 border border-stone-100">
        <h2 className="text-xl font-bold text-stone-900 mb-6">Frequently Asked Questions</h2>
        
        <div className="space-y-6">
          <div>
            <h4 className="font-bold text-stone-900 flex items-center gap-2"><Clock className="w-4 h-4 text-orange-600" /> What are your opening hours?</h4>
            <p className="text-stone-600 text-sm mt-1">We are open from {settings.openTime} to {settings.closeTime}.</p>
          </div>
          <div className="h-px w-full bg-stone-100" />
          <div>
            <h4 className="font-bold text-stone-900 flex items-center gap-2"><MapPin className="w-4 h-4 text-orange-600" /> What is your delivery area?</h4>
            <p className="text-stone-600 text-sm mt-1">We deliver within {settings.deliverySettings.maxRadius} KM. Delivery is free within {settings.deliverySettings.freeRadius} KM!</p>
          </div>
          <div className="h-px w-full bg-stone-100" />
          <div>
            <h4 className="font-bold text-stone-900">What is the minimum order for delivery?</h4>
            <p className="text-stone-600 text-sm mt-1">Our minimum order value for delivery is ₹{settings.deliverySettings.minOrder}.</p>
          </div>
          <div className="h-px w-full bg-stone-100" />
          <div>
            <h4 className="font-bold text-stone-900">How do I track my order?</h4>
            <p className="text-stone-600 text-sm mt-1">Once you place an order, you can track it via the "Track Order" link or in your Profile &gt; Recent Orders.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
