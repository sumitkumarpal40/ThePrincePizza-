import React, { useState, useEffect } from 'react';
import { Product } from '../types';
import { getProducts } from '../services/catalog';
import { Heart, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatPrice } from '../lib/utils';

export const Wishlist = () => {
  const [wishlist, setWishlist] = useState<Product[]>([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('tpp_wishlist') || '[]');
    const products = getProducts().filter(p => saved.includes(p.id));
    setWishlist(products);
  }, []);

  const removeWishlist = (id: string) => {
    const saved = JSON.parse(localStorage.getItem('tpp_wishlist') || '[]');
    const newSaved = saved.filter((i: string) => i !== id);
    localStorage.setItem('tpp_wishlist', JSON.stringify(newSaved));
    setWishlist(wishlist.filter(p => p.id !== id));
  };

  if (wishlist.length === 0) {
    return (
      <div className="bg-white rounded-3xl p-16 text-center border border-stone-100 max-w-2xl mx-auto mt-8">
        <div className="w-20 h-20 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-4 text-orange-600">
          <Heart className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-bold text-stone-900 mb-2">No favourites yet.</h3>
        <p className="text-stone-600 mb-6">Explore our menu and heart your favourites.</p>
        <Link to="/menu" className="bg-orange-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-orange-500 transition-colors">
          Explore Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-3xl p-6 md:p-8 border border-stone-100">
        <div className="flex items-center gap-3">
          <Heart className="w-8 h-8 text-orange-600" />
          <h1 className="text-3xl font-extrabold tracking-tight text-stone-900">My Wishlist</h1>
        </div>
        <p className="text-stone-600 mt-2">Your favourite items, all in one place.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {wishlist.map(prod => (
          <div key={prod.id} className="bg-white rounded-2xl overflow-hidden border border-stone-100 hover:border-orange-300 transition-all flex flex-col relative group">
            <button 
              onClick={() => removeWishlist(prod.id)}
              className="absolute top-2 right-2 bg-white/90 p-2 rounded-full shadow-sm z-10 hover:text-red-600"
            >
              <Heart className="w-4 h-4 fill-red-500 text-red-500" />
            </button>
            <div className="relative aspect-[4/3] overflow-hidden bg-stone-50 flex-shrink-0">
              <img 
                src={prod.image} 
                alt={prod.name} 
                className="w-full h-full object-cover"
                onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1544982503-9f984c14501a?w=400&q=60'; }}
              />
            </div>
            <div className="p-5 flex-1 flex flex-col">
              <h3 className="font-bold text-lg text-stone-900 mb-1 leading-tight">{prod.name}</h3>
              <p className="text-sm text-stone-500 line-clamp-2 mb-4 flex-1">{prod.description}</p>
              <div className="flex items-center justify-between mt-auto pt-4 border-t border-stone-100">
                <span className="text-sm font-bold text-stone-700">{formatPrice(prod.basePrice)}</span>
                <Link to={`/menu?product=${prod.id}`} className="bg-orange-600 text-white px-3 py-1 rounded text-xs font-black hover:bg-orange-500 transition-colors">
                  VIEW
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
