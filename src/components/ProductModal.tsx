import React, { useState, useEffect } from 'react';
import { X, Minus, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Product, Size, Crust, Topping, AddOn, CartItem } from '../types';
import { getSizes, getCrusts, getToppings, getAddOns } from '../services/catalog';
import { useStore } from '../store/StoreContext';
import { formatPrice, generateId } from '../lib/utils';
import toast from 'react-hot-toast';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export const ProductModal = ({ product, onClose }: ProductModalProps) => {
  const { addToCart } = useStore();
  
  const [allSizes, setAllSizes] = useState<Size[]>([]);
  const [allCrusts, setAllCrusts] = useState<Crust[]>([]);
  const [allToppings, setAllToppings] = useState<Topping[]>([]);
  const [allAddOns, setAllAddOns] = useState<AddOn[]>([]);

  // Selected state
  const [selectedSizeId, setSelectedSizeId] = useState<string | null>(null);
  const [selectedCrustId, setSelectedCrustId] = useState<string | null>(null);
  const [selectedToppings, setSelectedToppings] = useState<string[]>([]);
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setAllSizes(getSizes().filter(s => s.enabled));
    setAllCrusts(getCrusts().filter(c => c.enabled));
    setAllToppings(getToppings().filter(t => t.enabled));
    setAllAddOns(getAddOns().filter(a => a.enabled));
  }, []);

  useEffect(() => {
    if (product) {
      if (product.sizes.length > 0) {
        setSelectedSizeId(product.sizes[0].sizeId);
      } else {
        setSelectedSizeId(null);
      }
      
      if (product.crustIds.length > 0) {
        setSelectedCrustId(product.crustIds[0]);
      } else {
        setSelectedCrustId(null);
      }
      
      setSelectedToppings([]);
      setSelectedAddOns([]);
      setQuantity(1);
    }
  }, [product]);

  if (!product) return null;

  // Filter available options for this product
  const availableSizes = allSizes.filter(s => product.sizes.some(ps => ps.sizeId === s.id));
  const availableCrusts = allCrusts.filter(c => product.crustIds.includes(c.id));
  const availableToppings = allToppings.filter(t => product.toppingIds.includes(t.id));
  const availableAddOns = allAddOns.filter(a => product.addOnIds.includes(a.id));

  const toggleTopping = (id: string) => {
    setSelectedToppings(prev => prev.includes(id) ? prev.filter(t => t !== id) : [...prev, id]);
  };

  const toggleAddOn = (id: string) => {
    setSelectedAddOns(prev => prev.includes(id) ? prev.filter(a => a !== id) : [...prev, id]);
  };

  // Calculate total price for single item
  let itemTotal = product.basePrice;
  if (selectedSizeId) {
    const sizePrice = product.sizes.find(s => s.sizeId === selectedSizeId)?.price;
    if (sizePrice !== undefined) itemTotal = sizePrice;
  }
  if (selectedCrustId) {
    const crustPrice = availableCrusts.find(c => c.id === selectedCrustId)?.additionalPrice || 0;
    itemTotal += crustPrice;
  }
  selectedToppings.forEach(id => {
    itemTotal += availableToppings.find(t => t.id === id)?.additionalPrice || 0;
  });
  selectedAddOns.forEach(id => {
    itemTotal += availableAddOns.find(a => a.id === id)?.price || 0;
  });

  const handleAddToCart = () => {
    const size = allSizes.find(s => s.id === selectedSizeId);
    const crust = allCrusts.find(c => c.id === selectedCrustId);
    const toppings = allToppings.filter(t => selectedToppings.includes(t.id));
    const addOns = allAddOns.filter(a => selectedAddOns.includes(a.id));

    const cartItem: CartItem = {
      id: generateId('cart'),
      productId: product.id,
      product,
      quantity,
      selectedSize: size,
      selectedCrust: crust,
      selectedToppings: toppings,
      selectedAddOns: addOns,
      itemTotal
    };

    addToCart(cartItem);
    toast.success('Added to cart');
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="absolute inset-0 bg-stone-50/80 backdrop-blur-sm" 
          onClick={onClose} 
        />
        
        <motion.div 
          initial={{ opacity: 0, y: 100, scale: 0.95 }} 
          animate={{ opacity: 1, y: 0, scale: 1 }} 
          exit={{ opacity: 0, y: 100, scale: 0.95 }}
          className="relative bg-white rounded-3xl w-full max-w-2xl max-h-full overflow-hidden flex flex-col shadow-2xl border border-stone-200"
        >
          {/* Header Image & Info */}
          <div className="relative h-48 sm:h-64 shrink-0 bg-stone-50">
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover"
              onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1544982503-9f984c14501a?w=400&q=60'; }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 to-transparent" />
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 bg-white/20 backdrop-blur-md p-2 rounded-full text-stone-900 hover:bg-white/40 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="absolute bottom-0 left-0 p-6 text-stone-900 w-full">
              <div className="flex items-center gap-3 mb-2">
                <div className={`w-5 h-5 rounded flex items-center justify-center border-2 ${product.foodType === 'veg' ? 'border-green-500' : 'border-red-500'} shrink-0 bg-white/20 backdrop-blur-sm`}>
                  <div className={`w-2.5 h-2.5 rounded-full ${product.foodType === 'veg' ? 'bg-green-500' : 'bg-red-500'}`} />
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">{product.name}</h2>
              </div>
              <p className="text-stone-700 text-sm sm:text-base line-clamp-2 max-w-lg">{product.description}</p>
            </div>
          </div>

          {/* Customization Options */}
          <div className="flex-1 overflow-y-auto p-6 space-y-8">
            
            {/* Sizes */}
            {availableSizes.length > 0 && (
              <section>
                <div className="flex justify-between items-end mb-4">
                  <h3 className="text-lg font-bold text-stone-900">Select Size</h3>
                  <span className="text-xs font-semibold text-orange-600 bg-orange-50 border border-orange-200 px-2 py-1 rounded uppercase tracking-wider">Required</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {availableSizes.map(size => {
                    const isSelected = selectedSizeId === size.id;
                    const price = product.sizes.find(s => s.sizeId === size.id)?.price || 0;
                    return (
                      <button
                        key={size.id}
                        onClick={() => setSelectedSizeId(size.id)}
                        className={`p-4 rounded-xl border-2 text-left transition-all ${isSelected ? 'border-orange-300 bg-orange-50' : 'border-stone-100 bg-white hover:border-orange-300'}`}
                      >
                        <div className={`font-bold ${isSelected ? 'text-stone-900' : 'text-stone-600'}`}>{size.name}</div>
                        <div className={`text-sm mt-1 ${isSelected ? 'text-orange-600' : 'text-stone-500'}`}>{formatPrice(price)}</div>
                      </button>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Crusts */}
            {availableCrusts.length > 0 && (
              <section>
                <div className="flex justify-between items-end mb-4">
                  <h3 className="text-lg font-bold text-stone-900">Select Crust</h3>
                  <span className="text-xs font-semibold text-orange-600 bg-orange-50 border border-orange-200 px-2 py-1 rounded uppercase tracking-wider">Required</span>
                </div>
                <div className="space-y-3">
                  {availableCrusts.map(crust => {
                    const isSelected = selectedCrustId === crust.id;
                    return (
                      <label
                        key={crust.id}
                        className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all ${isSelected ? 'border-orange-300 bg-orange-50' : 'border-stone-100 bg-white hover:border-orange-300'}`}
                      >
                        <div className="flex items-center gap-4">
                          <input 
                            type="radio" 
                            name="crust" 
                            checked={isSelected}
                            onChange={() => setSelectedCrustId(crust.id)}
                            className="w-5 h-5 text-orange-600 bg-stone-100 border-stone-200 focus:ring-orange-500 focus:ring-offset-white" 
                          />
                          <div>
                            <div className={`font-bold ${isSelected ? 'text-stone-900' : 'text-stone-600'}`}>{crust.name}</div>
                            {crust.description && <div className="text-sm text-stone-500">{crust.description}</div>}
                          </div>
                        </div>
                        {crust.additionalPrice > 0 && (
                          <div className={`font-semibold ${isSelected ? 'text-orange-600' : 'text-stone-500'}`}>+{formatPrice(crust.additionalPrice)}</div>
                        )}
                      </label>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Toppings */}
            {availableToppings.length > 0 && (
              <section>
                <div className="flex justify-between items-end mb-4">
                  <h3 className="text-lg font-bold text-stone-900">Extra Toppings</h3>
                  <span className="text-xs font-semibold text-stone-500 uppercase tracking-wider">Optional</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {availableToppings.map(topping => {
                    const isSelected = selectedToppings.includes(topping.id);
                    return (
                      <label
                        key={topping.id}
                        className={`flex items-center justify-between p-3 rounded-xl border-2 cursor-pointer transition-all ${isSelected ? 'border-orange-300 bg-orange-50' : 'border-stone-100 bg-white hover:border-orange-300'}`}
                      >
                        <div className="flex items-center gap-3">
                          <input 
                            type="checkbox" 
                            checked={isSelected}
                            onChange={() => toggleTopping(topping.id)}
                            className="w-5 h-5 text-orange-600 bg-stone-100 border-stone-200 focus:ring-orange-500 focus:ring-offset-white rounded" 
                          />
                          <div className="flex items-center gap-2">
                             <div className={`w-3 h-3 rounded-sm flex items-center justify-center border ${topping.category === 'veg' ? 'border-green-500' : 'border-red-500'}`}>
                                <div className={`w-1.5 h-1.5 rounded-full ${topping.category === 'veg' ? 'bg-green-500' : 'bg-red-500'}`} />
                             </div>
                            <span className={`font-semibold ${isSelected ? 'text-stone-900' : 'text-stone-600'}`}>{topping.name}</span>
                          </div>
                        </div>
                        <div className={`text-sm font-semibold ${isSelected ? 'text-orange-600' : 'text-stone-500'}`}>+{formatPrice(topping.additionalPrice)}</div>
                      </label>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Add-ons */}
            {availableAddOns.length > 0 && (
              <section>
                <div className="flex justify-between items-end mb-4">
                  <h3 className="text-lg font-bold text-stone-900">Add-ons</h3>
                  <span className="text-xs font-semibold text-stone-500 uppercase tracking-wider">Optional</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {availableAddOns.map(addon => {
                    const isSelected = selectedAddOns.includes(addon.id);
                    return (
                      <label
                        key={addon.id}
                        className={`flex items-center justify-between p-3 rounded-xl border-2 cursor-pointer transition-all ${isSelected ? 'border-orange-300 bg-orange-50' : 'border-stone-100 bg-white hover:border-orange-300'}`}
                      >
                        <div className="flex items-center gap-3">
                          <input 
                            type="checkbox" 
                            checked={isSelected}
                            onChange={() => toggleAddOn(addon.id)}
                            className="w-5 h-5 text-orange-600 bg-stone-100 border-stone-200 focus:ring-orange-500 focus:ring-offset-white rounded" 
                          />
                          <span className={`font-semibold ${isSelected ? 'text-stone-900' : 'text-stone-600'}`}>{addon.name}</span>
                        </div>
                        <div className={`text-sm font-semibold ${isSelected ? 'text-orange-600' : 'text-stone-500'}`}>+{formatPrice(addon.price)}</div>
                      </label>
                    );
                  })}
                </div>
              </section>
            )}

          </div>

          {/* Footer / Add to Cart */}
          <div className="p-4 sm:p-6 bg-[#080808] border-t border-stone-100 flex flex-col sm:flex-row gap-4 items-center justify-between shrink-0">
            <div className="flex items-center gap-4 bg-white border border-stone-200 rounded-xl p-1 w-full sm:w-auto justify-between">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="p-3 hover:bg-stone-100 rounded-lg text-stone-600 hover:text-stone-900 transition-colors"
              >
                <Minus className="w-5 h-5" />
              </button>
              <span className="font-bold text-lg w-8 text-center text-stone-900">{quantity}</span>
              <button 
                onClick={() => setQuantity(quantity + 1)}
                className="p-3 hover:bg-stone-100 rounded-lg text-stone-600 hover:text-stone-900 transition-colors"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
            
            <button
              onClick={handleAddToCart}
              className="w-full sm:w-auto flex-1 bg-orange-600 hover:bg-orange-500 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg shadow-orange-600/30 flex items-center justify-between"
            >
              <span>Add {quantity} to Cart</span>
              <span>{formatPrice(itemTotal * quantity)}</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
