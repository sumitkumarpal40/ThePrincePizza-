import React, { useState, useEffect } from 'react';
import { Combo } from '../types';
import { getCombos } from '../services/catalog';
import { Gift } from 'lucide-react';
import { formatPrice } from '../lib/utils';
import { useStore } from '../store/StoreContext';
import toast from 'react-hot-toast';

export const Combos = () => {
  const [combos, setCombos] = useState<Combo[]>([]);
  const { addToCart } = useStore();

  useEffect(() => {
    setCombos(getCombos().filter(c => c.enabled));
  }, []);

  const handleAddCombo = (combo: Combo) => {
    addToCart({
      id: Date.now().toString(),
      productId: combo.id,
      name: combo.name,
      basePrice: combo.price,
      itemTotal: combo.price,
      quantity: 1,
      size: '',
      crust: '',
      toppings: [],
      addOns: [],
      isCombo: true
    } as any);
    toast.success('Combo added to cart');
  };

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-3xl p-6 md:p-8 border border-stone-100 text-center md:text-left">
        <h1 className="text-3xl font-extrabold tracking-tight text-stone-900 mb-2">Combo Meals</h1>
        <p className="text-stone-600">Perfectly paired meals for a complete feast at a discount.</p>
      </div>

      {combos.length === 0 ? (
        <div className="bg-white rounded-3xl p-16 text-center border border-stone-100">
          <div className="w-20 h-20 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Gift className="w-8 h-8 text-stone-500" />
          </div>
          <h3 className="text-xl font-bold text-stone-900 mb-2">No combos right now.</h3>
          <p className="text-stone-600">Check back later for exciting meal deals!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {combos.map(combo => (
            <div key={combo.id} className="bg-white rounded-2xl overflow-hidden border border-stone-100 hover:border-orange-300 transition-all flex flex-col">
              <div className="relative aspect-[4/3] overflow-hidden bg-stone-50 shrink-0">
                <img 
                  src={combo.image || 'https://images.unsplash.com/photo-1544982503-9f984c14501a?w=400&q=60'} 
                  alt={combo.name} 
                  className="w-full h-full object-cover"
                  onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1544982503-9f984c14501a?w=400&q=60'; }}
                />
                <div className="absolute top-2 right-2 bg-orange-600 text-white px-3 py-1 rounded-full text-xs font-bold uppercase shadow-lg shadow-orange-600/30">
                  Save {formatPrice(combo.originalPrice - combo.price)}
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-bold text-stone-900 mb-2">{combo.name}</h3>
                <p className="text-stone-600 text-sm mb-4 flex-1">{combo.description}</p>
                <div className="flex items-center justify-between pt-4 border-t border-stone-100">
                  <div>
                    <span className="text-sm text-stone-400 line-through mr-2">{formatPrice(combo.originalPrice)}</span>
                    <span className="text-lg font-bold text-stone-900">{formatPrice(combo.price)}</span>
                  </div>
                  <button 
                    onClick={() => handleAddCombo(combo)}
                    className="bg-orange-600 text-white font-bold px-4 py-2 rounded-xl text-sm hover:bg-orange-500 transition-colors"
                  >
                    ADD
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
