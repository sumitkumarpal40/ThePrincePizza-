import React from 'react';
import { useStore } from '../store/StoreContext';
import { Phone, MapPin, Clock } from 'lucide-react';

export const Contact = () => {
  const { settings } = useStore();

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="bg-white rounded-3xl p-6 md:p-8 border border-stone-100 text-center">
        <h1 className="text-3xl font-extrabold tracking-tight text-stone-900 mb-2">Contact Us</h1>
        <p className="text-stone-600">Get in touch with THE Prince Pizza.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-3xl p-8 border border-stone-100 flex flex-col items-center text-center">
          <div className="w-16 h-16 rounded-full bg-orange-50 flex items-center justify-center text-orange-600 mb-4">
            <Phone className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-stone-900 mb-2">Phone</h3>
          <p className="text-stone-600 mb-4">{settings.phone}</p>
          <a href={`tel:${settings.phone}`} className="bg-orange-600 text-white font-bold px-6 py-3 rounded-xl hover:bg-orange-500 w-full">
            Call Now
          </a>
        </div>

        <div className="bg-white rounded-3xl p-8 border border-stone-100 flex flex-col items-center text-center">
          <div className="w-16 h-16 rounded-full bg-orange-50 flex items-center justify-center text-orange-600 mb-4">
            <MapPin className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-stone-900 mb-2">Location</h3>
          <p className="text-stone-600 mb-4 text-sm">{settings.address}</p>
          <a href={settings.mapsLink} target="_blank" rel="noreferrer" className="bg-stone-900 text-white font-bold px-6 py-3 rounded-xl hover:bg-stone-800 w-full">
            Get Directions
          </a>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-8 border border-stone-100">
        <h2 className="text-xl font-bold text-stone-900 mb-6 flex items-center gap-2"><Clock className="w-6 h-6 text-orange-600" /> Operating Information</h2>
        <div className="space-y-4">
          <div className="flex justify-between items-center py-2 border-b border-stone-100">
            <span className="text-stone-600">Opening Hours</span>
            <span className="font-bold text-stone-900">{settings.openTime} - {settings.closeTime}</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-stone-100">
            <span className="text-stone-600">Free Delivery Area</span>
            <span className="font-bold text-stone-900">Up to {settings.deliverySettings.freeRadius} KM</span>
          </div>
          <div className="flex justify-between items-center py-2">
            <span className="text-stone-600">Max Delivery Range</span>
            <span className="font-bold text-stone-900">Up to {settings.deliverySettings.maxRadius} KM</span>
          </div>
        </div>
      </div>
    </div>
  );
};
