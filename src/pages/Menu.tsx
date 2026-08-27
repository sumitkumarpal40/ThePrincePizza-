import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getCategories, getProducts } from '../services/catalog';
import { Category, Product } from '../types';
import { ProductModal } from '../components/ProductModal';
import { formatPrice } from '../lib/utils';
import { Search, SlidersHorizontal, Leaf, Drumstick, Heart } from 'lucide-react';
import { motion } from 'motion/react';
import toast from 'react-hot-toast';

export const Menu = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category');
  
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  
  const [selectedCategory, setSelectedCategory] = useState<string | null>(initialCat);
  const [searchQuery, setSearchQuery] = useState('');
  const [foodTypeFilter, setFoodTypeFilter] = useState<'all' | 'veg' | 'non-veg'>('all');
  
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [wishlist, setWishlist] = useState<string[]>(JSON.parse(localStorage.getItem('tpp_wishlist') || '[]'));

  const toggleWishlist = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    let newWishlist = [...wishlist];
    if (newWishlist.includes(id)) {
      newWishlist = newWishlist.filter(w => w !== id);
      toast.success('Removed from wishlist');
    } else {
      newWishlist.push(id);
      toast.success('Added to wishlist');
    }
    setWishlist(newWishlist);
    localStorage.setItem('tpp_wishlist', JSON.stringify(newWishlist));
  };


  useEffect(() => {
    setCategories(getCategories().filter(c => c.enabled).sort((a, b) => a.order - b.order));
    setProducts(getProducts().filter(p => p.enabled));
  }, []);
  
  useEffect(() => {
    if (initialCat) setSelectedCategory(initialCat);
  }, [initialCat]);

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      if (selectedCategory && p.categoryId !== selectedCategory) return false;
      if (foodTypeFilter !== 'all' && p.foodType !== foodTypeFilter) return false;
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        return p.name.toLowerCase().includes(query) || p.description.toLowerCase().includes(query);
      }
      return true;
    });
  }, [products, selectedCategory, foodTypeFilter, searchQuery]);

  return (
    <div className="space-y-8">
      {/* Header & Filters */}
      <div className="bg-white rounded-3xl p-6 md:p-8 border border-stone-100 flex flex-col gap-6">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-stone-900 mb-2">Our Menu</h1>
          <p className="text-stone-600">Discover our range of freshly prepared items.</p>
        </div>
        
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-500" />
            <input 
              type="text" 
              placeholder="Search for dishes, ingredients..." 
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-stone-100 text-stone-900 placeholder-zinc-500 border-none rounded-xl focus:ring-2 focus:ring-orange-500 transition-all font-medium"
            />
          </div>
          
          <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
            <button
              onClick={() => setFoodTypeFilter('all')}
              className={`px-4 py-2 rounded-xl font-bold whitespace-nowrap transition-colors ${foodTypeFilter === 'all' ? 'bg-white text-stone-900' : 'bg-stone-100 text-stone-600 hover:bg-stone-200 hover:text-stone-900'}`}
            >
              All
            </button>
            <button
              onClick={() => setFoodTypeFilter('veg')}
              className={`px-4 py-2 rounded-xl font-bold whitespace-nowrap transition-colors flex items-center gap-2 ${foodTypeFilter === 'veg' ? 'bg-green-500/20 text-green-700' : 'bg-stone-100 text-stone-600 hover:bg-stone-200 hover:text-stone-900'}`}
            >
              <Leaf className="w-4 h-4" /> Veg
            </button>
            <button
              onClick={() => setFoodTypeFilter('non-veg')}
              className={`px-4 py-2 rounded-xl font-bold whitespace-nowrap transition-colors flex items-center gap-2 ${foodTypeFilter === 'non-veg' ? 'bg-red-500/20 text-red-700' : 'bg-stone-100 text-stone-600 hover:bg-stone-200 hover:text-stone-900'}`}
            >
              <Drumstick className="w-4 h-4" /> Non-Veg
            </button>
          </div>
        </div>
        
        {/* Categories Tabs */}
        <div className="flex items-center gap-3 overflow-x-auto pb-2 hide-scrollbar">
          <button
            onClick={() => { setSelectedCategory(null); setSearchParams({}); }}
            className={`px-5 py-2.5 rounded-full font-bold whitespace-nowrap transition-colors border-2 ${!selectedCategory ? 'border-orange-300 bg-orange-50 text-orange-600' : 'border-stone-200 text-stone-600 hover:border-stone-300 hover:text-stone-900'}`}
          >
            All Items
          </button>
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => { setSelectedCategory(cat.id); setSearchParams({ category: cat.id }); }}
              className={`px-5 py-2.5 rounded-full font-bold whitespace-nowrap transition-colors border-2 ${selectedCategory === cat.id ? 'border-orange-300 bg-orange-50 text-orange-600' : 'border-stone-200 text-stone-600 hover:border-stone-300 hover:text-stone-900'}`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="bg-white rounded-3xl p-16 text-center border border-stone-100">
          <div className="w-20 h-20 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="w-8 h-8 text-stone-500" />
          </div>
          <h3 className="text-xl font-bold text-stone-900 mb-2">No delicious matches found.</h3>
          <p className="text-stone-600">Try adjusting your filters or search terms.</p>
          <button 
            onClick={() => { setSearchQuery(''); setFoodTypeFilter('all'); setSelectedCategory(null); setSearchParams({}); }}
            className="mt-6 text-orange-600 font-bold hover:underline"
          >
            Clear all filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map(prod => (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              key={prod.id} 
              className="bg-white rounded-2xl overflow-hidden border border-stone-100 hover:border-orange-300 transition-all flex flex-col group cursor-pointer"
              onClick={() => setSelectedProduct(prod)}
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-stone-50 flex-shrink-0">
                <img 
                  src={prod.image} 
                  alt={prod.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1544982503-9f984c14501a?w=400&q=60'; }}
                />
                <button onClick={(e) => toggleWishlist(e, prod.id)} className="absolute top-2 left-2 bg-white/80 p-2 rounded-full shadow-sm z-10 hover:bg-white">
                  <Heart className={`w-4 h-4 ${wishlist.includes(prod.id) ? 'fill-red-500 text-red-500' : 'text-stone-400'}`} />
                </button>
                <div className="absolute top-2 right-2 flex flex-col gap-2 items-end">
                  {prod.isBestseller && (
                    <div className="bg-white/80 px-2 py-0.5 rounded text-[10px] font-bold text-stone-900 uppercase">
                      Bestseller
                    </div>
                  )}
                  {prod.isNew && (
                    <div className="bg-orange-500/90 backdrop-blur-sm text-stone-900 px-2 py-0.5 rounded text-[10px] font-bold uppercase">
                      New
                    </div>
                  )}
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-lg text-stone-900 group-hover:text-orange-600 transition-colors leading-tight">{prod.name}</h3>
                  <div className={`w-4 h-4 rounded-sm flex items-center justify-center border ${prod.foodType === 'veg' ? 'border-green-500' : 'border-red-500'} shrink-0 ml-2 mt-1`}>
                    <div className={`w-2 h-2 rounded-full ${prod.foodType === 'veg' ? 'bg-green-500' : 'bg-red-500'}`} />
                  </div>
                </div>
                <p className="text-sm text-stone-500 line-clamp-2 mb-4 flex-1">{prod.description}</p>
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-stone-100">
                  <div>
                    {prod.sizes.length > 0 && <span className="text-xs text-stone-500 block">Starting from</span>}
                    <span className="text-sm font-bold text-stone-700">{formatPrice(prod.basePrice)}</span>
                  </div>
                  <button className="bg-orange-600 text-white px-3 py-1 rounded text-xs font-black hover:bg-white hover:text-stone-900 transition-colors">
                    ADD
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Modal */}
      {selectedProduct && (
        <ProductModal 
          product={selectedProduct} 
          onClose={() => setSelectedProduct(null)} 
        />
      )}
    </div>
  );
};
