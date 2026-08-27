import React, { useState, useEffect } from 'react';
import { Offer } from '../types';
import { getOffers } from '../services/catalog';
import { Tag } from 'lucide-react';

export const Offers = () => {
  const [offers, setOffers] = useState<Offer[]>([]);

  useEffect(() => {
    setOffers(getOffers().filter(o => o.enabled));
  }, []);

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-3xl p-6 md:p-8 border border-stone-100 text-center md:text-left">
        <h1 className="text-3xl font-extrabold tracking-tight text-stone-900 mb-2">Exclusive Offers</h1>
        <p className="text-stone-600">Discover our latest deals and combos.</p>
      </div>

      {offers.length === 0 ? (
        <div className="bg-white rounded-3xl p-16 text-center border border-stone-100">
          <div className="w-20 h-20 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Tag className="w-8 h-8 text-stone-500" />
          </div>
          <h3 className="text-xl font-bold text-stone-900 mb-2">No active offers right now.</h3>
          <p className="text-stone-600">Check back later for exciting deals!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {offers.map(offer => (
            <div key={offer.id} className="bg-white rounded-2xl overflow-hidden border border-stone-100 hover:border-orange-300 transition-all flex flex-col">
              {offer.image && (
                <div className="relative aspect-[21/9] overflow-hidden bg-stone-50 shrink-0">
                  <img 
                    src={offer.image} 
                    alt={offer.name} 
                    className="w-full h-full object-cover"
                    onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1544982503-9f984c14501a?w=400&q=60'; }}
                  />
                </div>
              )}
              <div className="p-6">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-xl font-bold text-stone-900">{offer.name}</h3>
                  <span className="bg-green-100 text-green-700 font-bold px-3 py-1 rounded-full text-xs shrink-0">
                    {offer.discountValue}{offer.discountType === 'percentage' ? '%' : '₹'} OFF
                  </span>
                </div>
                <p className="text-stone-600 text-sm mb-4">{offer.description}</p>
                <div className="bg-orange-50 border border-orange-100 text-orange-800 p-3 rounded-lg text-sm font-medium flex items-center justify-center">
                  Use Code: <span className="font-black text-lg ml-2">{offer.code || 'AUTO-APPLIED'}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
