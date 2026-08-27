const fs = require('fs');

const code = `import React, { useState, useEffect } from 'react';
import { getProducts, saveProduct, deleteProduct, getCategories, getSizes, getCrusts, getToppings, getAddOns } from '../../services/catalog';
import { Product, Category, Size, Crust, Topping, AddOn, ProductSizePrice } from '../../types';
import { formatPrice } from '../../lib/utils';
import toast from 'react-hot-toast';
import { Plus, Edit2, Trash2, Copy, X } from 'lucide-react';

export const AdminProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [allSizes, setAllSizes] = useState<Size[]>([]);
  const [allCrusts, setAllCrusts] = useState<Crust[]>([]);
  const [allToppings, setAllToppings] = useState<Topping[]>([]);
  const [allAddOns, setAllAddOns] = useState<AddOn[]>([]);

  const [editing, setEditing] = useState<Product | null>(null);

  const loadData = () => {
    setProducts(getProducts());
    setCategories(getCategories());
    setAllSizes(getSizes());
    setAllCrusts(getCrusts());
    setAllToppings(getToppings());
    setAllAddOns(getAddOns());
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this product?')) {
      deleteProduct(id);
      loadData();
      toast.success('Product deleted');
    }
  };

  const toggleEnabled = (prod: Product) => {
    saveProduct({ ...prod, enabled: !prod.enabled });
    loadData();
  };

  const handleDuplicate = (prod: Product) => {
    const newProd = { ...prod, id: Date.now().toString(), name: prod.name + ' (Copy)' };
    saveProduct(newProd);
    loadData();
    toast.success('Product duplicated');
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && editing) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditing({ ...editing, image: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const saveForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    saveProduct(editing);
    setEditing(null);
    loadData();
    toast.success('Product saved successfully');
  };

  const handleSizeToggle = (sizeId: string, checked: boolean) => {
    if (!editing) return;
    if (checked) {
      setEditing({ ...editing, sizes: [...editing.sizes, { sizeId, price: editing.basePrice }] });
    } else {
      setEditing({ ...editing, sizes: editing.sizes.filter(s => s.sizeId !== sizeId) });
    }
  };

  const updateSizePrice = (sizeId: string, price: number) => {
    if (!editing) return;
    setEditing({ ...editing, sizes: editing.sizes.map(s => s.sizeId === sizeId ? { ...s, price } : s) });
  };

  const toggleArrayItem = (field: 'crustIds' | 'toppingIds' | 'addOnIds', id: string) => {
    if (!editing) return;
    const arr = editing[field];
    if (arr.includes(id)) {
      setEditing({ ...editing, [field]: arr.filter(i => i !== id) });
    } else {
      setEditing({ ...editing, [field]: [...arr, id] });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl font-bold tracking-tight text-stone-900">Products Management</h1>
        <button 
          onClick={() => setEditing({
            id: Date.now().toString(), name: '', description: '', categoryId: categories[0]?.id || '',
            foodType: 'veg', image: '', basePrice: 0, preparationTime: 15, enabled: true,
            isBestseller: false, isRecommended: false, isNew: true,
            sizes: [], crustIds: [], toppingIds: [], addOnIds: []
          })}
          className="bg-orange-600 hover:bg-orange-500 text-white px-4 py-2 rounded-xl font-bold text-sm transition-colors flex items-center gap-2 shadow-lg shadow-orange-600/30"
        >
          <Plus className="w-4 h-4" /> Add Product
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-stone-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-stone-50 border-b border-stone-200 text-stone-600 font-medium">
              <tr>
                <th className="px-6 py-4">Item</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Base Price</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {products.length === 0 ? (
                <tr><td colSpan={5} className="px-6 py-8 text-center text-stone-500">No products found.</td></tr>
              ) : products.map(prod => {
                const cat = categories.find(c => c.id === prod.categoryId);
                return (
                  <tr key={prod.id} className="hover:bg-stone-50 transition-colors">
                    <td className="px-6 py-4 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg overflow-hidden bg-stone-50 shrink-0 border border-stone-200">
                        {prod.image && <img src={prod.image} alt={prod.name} className="w-full h-full object-cover" />}
                      </div>
                      <div>
                        <div className="font-bold text-stone-900 flex items-center gap-2">
                          {prod.name}
                          {prod.isBestseller && <span className="text-[10px] bg-yellow-100 text-yellow-700 px-1.5 py-0.5 rounded">Bestseller</span>}
                        </div>
                        <div className="text-xs text-stone-500 flex items-center gap-1">
                          <div className={\`w-2 h-2 rounded-full \${prod.foodType === 'veg' ? 'bg-green-500' : 'bg-red-500'}\`} />
                          {prod.foodType.toUpperCase()}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-stone-600">{cat?.name || 'Unknown'}</td>
                    <td className="px-6 py-4 font-bold text-stone-900">{formatPrice(prod.basePrice)}</td>
                    <td className="px-6 py-4">
                      <button 
                        onClick={() => toggleEnabled(prod)}
                        className={\`px-3 py-1 rounded-full text-xs font-bold transition-colors border \${prod.enabled ? 'bg-green-100 text-green-700 border-green-200' : 'bg-stone-100 text-stone-500 border-stone-200'}\`}
                      >
                        {prod.enabled ? 'Active' : 'Disabled'}
                      </button>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button onClick={() => setEditing(prod)} className="p-2 text-stone-600 hover:text-orange-600 transition-colors rounded-lg hover:bg-orange-50" title="Edit">
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button onClick={() => handleDuplicate(prod)} className="p-2 text-stone-600 hover:text-blue-600 transition-colors rounded-lg hover:bg-blue-50" title="Duplicate">
                          <Copy className="w-4 h-4" />
                        </button>
                        <button onClick={() => handleDelete(prod.id)} className="p-2 text-stone-600 hover:text-red-600 transition-colors rounded-lg hover:bg-red-50" title="Delete">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {editing && (
        <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex justify-end">
          <div className="bg-white w-full max-w-2xl h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-200">
            <div className="p-6 border-b border-stone-100 flex justify-between items-center bg-stone-50">
              <h2 className="text-xl font-bold text-stone-900">{editing.name ? 'Edit Product' : 'Add Product'}</h2>
              <button onClick={() => setEditing(null)} className="p-2 text-stone-400 hover:text-stone-900 hover:bg-stone-200 rounded-full transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={saveForm} className="flex-1 overflow-y-auto p-6 space-y-8">
              
              <div className="space-y-4">
                <h3 className="font-bold text-stone-900 border-b border-stone-100 pb-2">Basic Info</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-stone-700 mb-1">Name *</label>
                    <input required type="text" value={editing.name} onChange={e => setEditing({...editing, name: e.target.value})} className="w-full px-4 py-2 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-stone-700 mb-1">Category *</label>
                    <select required value={editing.categoryId} onChange={e => setEditing({...editing, categoryId: e.target.value})} className="w-full px-4 py-2 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none">
                      <option value="">Select Category</option>
                      {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-stone-700 mb-1">Description</label>
                  <textarea rows={2} value={editing.description} onChange={e => setEditing({...editing, description: e.target.value})} className="w-full px-4 py-2 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-stone-700 mb-1">Base Price (₹) *</label>
                    <input required type="number" min="0" value={editing.basePrice} onChange={e => setEditing({...editing, basePrice: Number(e.target.value)})} className="w-full px-4 py-2 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-stone-700 mb-1">Prep Time (mins)</label>
                    <input required type="number" min="1" value={editing.preparationTime} onChange={e => setEditing({...editing, preparationTime: Number(e.target.value)})} className="w-full px-4 py-2 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-stone-700 mb-1">Food Type</label>
                    <select value={editing.foodType} onChange={e => setEditing({...editing, foodType: e.target.value as 'veg'|'non-veg'})} className="w-full px-4 py-2 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none">
                      <option value="veg">Vegetarian</option>
                      <option value="non-veg">Non-Vegetarian</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-stone-700 mb-1">Product Image (URL or Upload)</label>
                  <div className="flex gap-4 items-start">
                    <div className="w-24 h-24 bg-stone-100 rounded-xl border border-stone-200 overflow-hidden shrink-0">
                      {editing.image ? <img src={editing.image} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-xs text-stone-400">No Image</div>}
                    </div>
                    <div className="flex-1 space-y-2">
                      <input type="text" placeholder="https://..." value={editing.image} onChange={e => setEditing({...editing, image: e.target.value})} className="w-full px-4 py-2 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none text-sm" />
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-stone-500 font-bold uppercase tracking-wider">OR</span>
                        <input type="file" accept="image/*" onChange={handleImageUpload} className="text-sm file:mr-4 file:py-1 file:px-3 file:rounded-full file:border-0 file:text-xs file:font-bold file:bg-orange-50 file:text-orange-700 hover:file:bg-orange-100" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 pt-2">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" checked={editing.enabled} onChange={e => setEditing({...editing, enabled: e.target.checked})} className="w-4 h-4 text-orange-600 rounded" />
                    <span className="text-sm font-bold text-stone-700">Enabled</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" checked={editing.isBestseller} onChange={e => setEditing({...editing, isBestseller: e.target.checked})} className="w-4 h-4 text-orange-600 rounded" />
                    <span className="text-sm font-bold text-stone-700">Bestseller</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" checked={editing.isRecommended} onChange={e => setEditing({...editing, isRecommended: e.target.checked})} className="w-4 h-4 text-orange-600 rounded" />
                    <span className="text-sm font-bold text-stone-700">Recommended</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" checked={editing.isNew} onChange={e => setEditing({...editing, isNew: e.target.checked})} className="w-4 h-4 text-orange-600 rounded" />
                    <span className="text-sm font-bold text-stone-700">New Item</span>
                  </label>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-bold text-stone-900 border-b border-stone-100 pb-2">Customizations</h3>
                
                <div>
                  <label className="block text-sm font-bold text-stone-700 mb-2">Available Sizes & Prices</label>
                  <div className="space-y-2 bg-stone-50 p-4 rounded-xl border border-stone-100">
                    {allSizes.filter(s => s.enabled).map(size => {
                      const isSelected = editing.sizes.some(s => s.sizeId === size.id);
                      const sizePrice = editing.sizes.find(s => s.sizeId === size.id)?.price || editing.basePrice;
                      return (
                        <div key={size.id} className="flex items-center gap-4">
                          <label className="flex items-center gap-2 w-32">
                            <input type="checkbox" checked={isSelected} onChange={e => handleSizeToggle(size.id, e.target.checked)} className="w-4 h-4 text-orange-600 rounded" />
                            <span className="text-sm font-bold text-stone-700">{size.name}</span>
                          </label>
                          {isSelected && (
                            <input type="number" min="0" value={sizePrice} onChange={e => updateSizePrice(size.id, Number(e.target.value))} className="w-32 px-3 py-1 bg-white border border-stone-200 rounded-lg text-sm outline-none" placeholder="Price" />
                          )}
                        </div>
                      )
                    })}
                    {allSizes.length === 0 && <div className="text-xs text-stone-500">No sizes created yet.</div>}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-stone-700 mb-2">Available Crusts</label>
                  <div className="flex flex-wrap gap-2">
                    {allCrusts.filter(c => c.enabled).map(crust => (
                      <label key={crust.id} className={\`px-3 py-1.5 rounded-lg border text-sm font-medium cursor-pointer transition-colors \${editing.crustIds.includes(crust.id) ? 'bg-orange-100 border-orange-200 text-orange-800' : 'bg-white border-stone-200 text-stone-600 hover:bg-stone-50'}\`}>
                        <input type="checkbox" className="hidden" checked={editing.crustIds.includes(crust.id)} onChange={() => toggleArrayItem('crustIds', crust.id)} />
                        {crust.name}
                      </label>
                    ))}
                    {allCrusts.length === 0 && <div className="text-xs text-stone-500">No crusts created yet.</div>}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-stone-700 mb-2">Available Toppings</label>
                  <div className="flex flex-wrap gap-2">
                    {allToppings.filter(t => t.enabled).map(topping => (
                      <label key={topping.id} className={\`px-3 py-1.5 rounded-lg border text-sm font-medium cursor-pointer transition-colors \${editing.toppingIds.includes(topping.id) ? 'bg-orange-100 border-orange-200 text-orange-800' : 'bg-white border-stone-200 text-stone-600 hover:bg-stone-50'}\`}>
                        <input type="checkbox" className="hidden" checked={editing.toppingIds.includes(topping.id)} onChange={() => toggleArrayItem('toppingIds', topping.id)} />
                        {topping.name}
                      </label>
                    ))}
                    {allToppings.length === 0 && <div className="text-xs text-stone-500">No toppings created yet.</div>}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-stone-700 mb-2">Available Add-Ons</label>
                  <div className="flex flex-wrap gap-2">
                    {allAddOns.filter(a => a.enabled).map(addon => (
                      <label key={addon.id} className={\`px-3 py-1.5 rounded-lg border text-sm font-medium cursor-pointer transition-colors \${editing.addOnIds.includes(addon.id) ? 'bg-orange-100 border-orange-200 text-orange-800' : 'bg-white border-stone-200 text-stone-600 hover:bg-stone-50'}\`}>
                        <input type="checkbox" className="hidden" checked={editing.addOnIds.includes(addon.id)} onChange={() => toggleArrayItem('addOnIds', addon.id)} />
                        {addon.name}
                      </label>
                    ))}
                    {allAddOns.length === 0 && <div className="text-xs text-stone-500">No add-ons created yet.</div>}
                  </div>
                </div>

              </div>

            </form>
            
            <div className="p-6 border-t border-stone-100 flex justify-end gap-3 bg-stone-50 shrink-0">
              <button onClick={() => setEditing(null)} className="px-6 py-2.5 font-bold text-stone-600 hover:text-stone-900 transition-colors">Cancel</button>
              <button onClick={saveForm} className="px-8 py-2.5 bg-orange-600 hover:bg-orange-500 text-white font-bold rounded-xl shadow-lg shadow-orange-600/30 transition-all">
                Save Product
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
`;

fs.writeFileSync('src/admin/pages/Products.tsx', code);
