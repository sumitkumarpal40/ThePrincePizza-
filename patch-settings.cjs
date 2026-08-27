const fs = require('fs');
const code = `import React, { useState, useEffect } from 'react';
import { getSettings, saveSettings } from '../../services/settings';
import { RestaurantSettings, DeliverySettings } from '../../types';
import toast from 'react-hot-toast';
import { Store, Truck, Clock, MapPin, Save, Image as ImageIcon } from 'lucide-react';

export const AdminSettings = () => {
  const [settings, setSettings] = useState<RestaurantSettings | null>(null);

  useEffect(() => {
    setSettings(getSettings());
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (settings) {
      saveSettings(settings);
      toast.success('Settings saved successfully. Changes are now live on the customer website.');
    }
  };

  if (!settings) return null;

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold tracking-tight text-stone-900">Platform Settings</h1>
        <button onClick={handleSave} className="bg-orange-600 hover:bg-orange-500 text-white px-6 py-2.5 rounded-xl font-bold text-sm transition-colors flex items-center gap-2 shadow-lg shadow-orange-600/30">
          <Save className="w-4 h-4" /> Save All Changes
        </button>
      </div>

      <form id="settings-form" onSubmit={handleSave} className="space-y-8">
        
        {/* Restaurant Status */}
        <div className="bg-white p-6 rounded-2xl border border-stone-100 shadow-sm">
          <h2 className="text-lg font-bold text-stone-900 mb-4 flex items-center gap-2"><Store className="w-5 h-5 text-orange-600" /> Operational Status</h2>
          <div className="p-4 bg-stone-50 rounded-xl border border-stone-200">
            <label className="flex items-center gap-3 cursor-pointer">
              <input 
                type="checkbox" 
                checked={settings.isManuallyClosed} 
                onChange={e => setSettings({...settings, isManuallyClosed: e.target.checked})}
                className="w-5 h-5 text-red-600 rounded focus:ring-red-500"
              />
              <div>
                <div className="font-bold text-stone-900">Force Close Restaurant</div>
                <div className="text-sm text-stone-500">If checked, customers cannot place orders even during working hours.</div>
              </div>
            </label>
          </div>
        </div>

        {/* Basic Info */}
        <div className="bg-white p-6 rounded-2xl border border-stone-100 shadow-sm space-y-4">
          <h2 className="text-lg font-bold text-stone-900 mb-4 flex items-center gap-2"><Store className="w-5 h-5 text-orange-600" /> Restaurant Profile</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-stone-700 mb-1">Restaurant Name</label>
              <input required type="text" value={settings.name} onChange={e => setSettings({...settings, name: e.target.value})} className="w-full px-4 py-2 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-bold text-stone-700 mb-1">Contact Phone</label>
              <input required type="text" value={settings.phone} onChange={e => setSettings({...settings, phone: e.target.value})} className="w-full px-4 py-2 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-bold text-stone-700 mb-1">About / Description</label>
              <textarea rows={3} value={settings.about} onChange={e => setSettings({...settings, about: e.target.value})} className="w-full px-4 py-2 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none" />
            </div>
          </div>
        </div>

        {/* Timing & Location */}
        <div className="bg-white p-6 rounded-2xl border border-stone-100 shadow-sm space-y-4">
          <h2 className="text-lg font-bold text-stone-900 mb-4 flex items-center gap-2"><Clock className="w-5 h-5 text-orange-600" /> Timing & Location</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-stone-700 mb-1">Opening Time</label>
              <input required type="time" value={settings.openTime} onChange={e => setSettings({...settings, openTime: e.target.value})} className="w-full px-4 py-2 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-bold text-stone-700 mb-1">Closing Time</label>
              <input required type="time" value={settings.closeTime} onChange={e => setSettings({...settings, closeTime: e.target.value})} className="w-full px-4 py-2 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-bold text-stone-700 mb-1">Physical Address</label>
              <input required type="text" value={settings.address} onChange={e => setSettings({...settings, address: e.target.value})} className="w-full px-4 py-2 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-bold text-stone-700 mb-1 flex items-center gap-1"><MapPin className="w-4 h-4 text-blue-500"/> Google Maps URL</label>
              <input required type="url" value={settings.mapsLink} onChange={e => setSettings({...settings, mapsLink: e.target.value})} className="w-full px-4 py-2 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none" />
            </div>
          </div>
        </div>

        {/* Delivery Settings */}
        <div className="bg-white p-6 rounded-2xl border border-stone-100 shadow-sm space-y-4">
          <h2 className="text-lg font-bold text-stone-900 mb-4 flex items-center gap-2"><Truck className="w-5 h-5 text-orange-600" /> Delivery Settings</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-stone-50 p-5 rounded-xl border border-stone-200">
            <div>
              <label className="block text-sm font-bold text-stone-700 mb-1">Minimum Order Amount (₹)</label>
              <input required type="number" min="0" value={settings.deliverySettings.minOrder} onChange={e => setSettings({...settings, deliverySettings: {...settings.deliverySettings, minOrder: Number(e.target.value)}})} className="w-full px-4 py-2 bg-white border border-stone-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-bold text-stone-700 mb-1">Free Delivery Radius (KM)</label>
              <input required type="number" min="0" step="0.1" value={settings.deliverySettings.freeRadius} onChange={e => setSettings({...settings, deliverySettings: {...settings.deliverySettings, freeRadius: Number(e.target.value)}})} className="w-full px-4 py-2 bg-white border border-stone-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-bold text-stone-700 mb-1">Maximum Delivery Radius (KM)</label>
              <input required type="number" min="0" step="0.1" value={settings.deliverySettings.maxRadius} onChange={e => setSettings({...settings, deliverySettings: {...settings.deliverySettings, maxRadius: Number(e.target.value)}})} className="w-full px-4 py-2 bg-white border border-stone-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-bold text-stone-700 mb-1">Charge After Free Radius (₹ per KM)</label>
              <input required type="number" min="0" value={settings.deliverySettings.perKmCharge} onChange={e => setSettings({...settings, deliverySettings: {...settings.deliverySettings, perKmCharge: Number(e.target.value)}})} className="w-full px-4 py-2 bg-white border border-stone-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none" />
            </div>
          </div>
        </div>

        {/* Visuals */}
        <div className="bg-white p-6 rounded-2xl border border-stone-100 shadow-sm space-y-4">
          <h2 className="text-lg font-bold text-stone-900 mb-4 flex items-center gap-2"><ImageIcon className="w-5 h-5 text-orange-600" /> Branding / Visuals</h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-stone-700 mb-1">Logo URL</label>
              <input type="text" value={settings.logo} onChange={e => setSettings({...settings, logo: e.target.value})} className="w-full px-4 py-2 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-bold text-stone-700 mb-1">Banner URL</label>
              <input type="text" value={settings.banner} onChange={e => setSettings({...settings, banner: e.target.value})} className="w-full px-4 py-2 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none" />
            </div>
          </div>
        </div>

      </form>
    </div>
  );
};
`;
fs.writeFileSync('src/admin/pages/Settings.tsx', code);
