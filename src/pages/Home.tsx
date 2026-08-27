import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Star, Clock, MapPin, Search } from 'lucide-react';
import { useStore } from '../store/StoreContext';
import { getCategories, getProducts } from '../services/catalog';
import { Category, Product } from '../types';
import { formatPrice } from '../lib/utils';
import { motion } from 'motion/react';

export const Home = () => {
  const { settings } = useStore();
  const [categories, setCategories] = useState<Category[]>([]);
  const [bestsellers, setBestsellers] = useState<Product[]>([]);

  useEffect(() => {
    const cats = getCategories().filter(c => c.enabled).sort((a, b) => a.order - b.order);
    const prods = getProducts().filter(p => p.enabled && p.isBestseller);
    setCategories(cats);
    setBestsellers(prods);
  }, []);

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="relative rounded-3xl overflow-hidden bg-[#FFF5F5] text-stone-900 min-h-[500px] flex items-center">
        <div className="absolute inset-0">
          <img 
            src={settings.banner} 
            alt="Delicious Pizza" 
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#FFF5F5] via-[#FFF5F5]/90 to-transparent" />
        </div>
        
        <div className="relative z-10 p-8 md:p-16 max-w-2xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="inline-block py-1 px-3 rounded-full bg-orange-50 text-orange-700 text-sm font-bold tracking-wider mb-6 border border-orange-200">
              {settings.about}
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
              Freshly Made.<br/>
              <span className="text-orange-600">Seriously Delicious.</span>
            </h1>
            <p className="text-lg text-stone-700 mb-8 max-w-lg leading-relaxed">
              Your favourite pizzas, meals and sides — delivered fresh to your doorstep within minutes.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/menu" className="bg-orange-600 hover:bg-orange-500 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg shadow-orange-600/30 flex items-center gap-2">
                Order Now <ChevronRight className="w-5 h-5" />
              </Link>
              <Link to="/menu" className="bg-white hover:bg-stone-50 border border-stone-200 text-stone-900 px-8 py-4 rounded-xl font-bold transition-all">
                Explore Menu
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Info Bar */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-stone-100 flex items-start gap-4 hover:border-orange-300 transition-colors">
          <div className="w-12 h-12 rounded-full bg-orange-50 flex items-center justify-center text-orange-600 shrink-0">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-stone-900">Opening Hours</h3>
            <p className="text-stone-600 text-sm mt-1">{settings.openTime} - {settings.closeTime}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-stone-100 flex items-start gap-4 hover:border-orange-300 transition-colors">
          <div className="w-12 h-12 rounded-full bg-orange-50 flex items-center justify-center text-orange-600 shrink-0">
            <MapPin className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-stone-900">Delivery Area</h3>
            <p className="text-stone-600 text-sm mt-1">Up to {settings.deliverySettings.maxRadius} KM. Free up to {settings.deliverySettings.freeRadius} KM.</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-stone-100 flex items-start gap-4 hover:border-orange-300 transition-colors">
          <div className="w-12 h-12 rounded-full bg-orange-50 flex items-center justify-center text-orange-600 shrink-0">
            <Search className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-stone-900">Minimum Order</h3>
            <p className="text-stone-600 text-sm mt-1">{formatPrice(settings.deliverySettings.minOrder)} for delivery.</p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section>
        <div className="flex justify-between items-end mb-8">
          <h2 className="text-3xl font-bold tracking-tight text-stone-900">Explore Categories</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {categories.map((cat, i) => (
            <Link key={cat.id} to={`/menu?category=${cat.id}`}>
              <motion.div 
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                className="group cursor-pointer text-center"
              >
                <div className="w-full aspect-square rounded-2xl overflow-hidden mb-3 bg-white border border-stone-100 group-hover:border-orange-300 transition-colors">
                  <img 
                    src={cat.image} 
                    alt={cat.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1544982503-9f984c14501a?w=400&q=60'; }}
                  />
                </div>
                <h3 className="font-bold text-stone-900 group-hover:text-orange-600 transition-colors">{cat.name}</h3>
              </motion.div>
            </Link>
          ))}
        </div>
      </section>

      {/* Bestsellers */}
      <section>
        <div className="flex justify-between items-end mb-8">
          <h2 className="text-3xl font-bold tracking-tight text-stone-900">Our Bestsellers</h2>
          <Link to="/menu" className="text-orange-600 text-xs font-bold uppercase tracking-widest hover:underline hidden sm:block">View All</Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {bestsellers.slice(0, 4).map(prod => (
            <div key={prod.id} className="bg-white rounded-2xl overflow-hidden border border-stone-100 hover:border-orange-300 transition-all group">
              <div className="relative aspect-[4/3] overflow-hidden bg-[#FFF5F5] flex-shrink-0">
                <img 
                  src={prod.image} 
                  alt={prod.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1544982503-9f984c14501a?w=400&q=60'; }}
                />
                <div className="absolute bottom-2 right-2 bg-[#FFF5F5]/60 px-2 py-0.5 rounded text-[10px] font-bold text-stone-900 uppercase">
                  Bestseller
                </div>
              </div>
              <div className="p-5 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-bold text-stone-900 group-hover:text-orange-600 transition-colors">{prod.name}</h3>
                    <div className={`w-4 h-4 rounded-sm flex items-center justify-center border ${prod.foodType === 'veg' ? 'border-green-500' : 'border-red-500'} shrink-0 ml-2`}>
                      <div className={`w-2 h-2 rounded-full ${prod.foodType === 'veg' ? 'bg-green-500' : 'bg-red-500'}`} />
                    </div>
                  </div>
                  <p className="text-xs text-stone-500 line-clamp-2 mb-4 h-8">{prod.description}</p>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-stone-700">Starts {formatPrice(prod.basePrice)}</span>
                  <Link to={`/menu?product=${prod.id}`} className="bg-orange-600 text-white px-3 py-1 rounded text-xs font-black hover:bg-white hover:text-stone-900 transition-colors">
                    ADD
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
