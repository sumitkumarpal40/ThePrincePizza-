const fs = require('fs');

const generateCrud = (name, singular, type, fields, getFn, saveFn, delFn) => `
import React, { useState, useEffect } from 'react';
import { ${getFn}, ${saveFn}, ${delFn} } from '../../services/catalog';
import { ${type} } from '../../types';
import toast from 'react-hot-toast';
import { Plus, Edit2, Trash2 } from 'lucide-react';

export const Admin${name} = () => {
  const [items, setItems] = useState<${type}[]>([]);
  const [editing, setEditing] = useState<${type} | null>(null);

  useEffect(() => {
    setItems(${getFn}());
  }, []);

  const handleDelete = (id: string) => {
    if (confirm('Delete this ${singular.toLowerCase()}?')) {
      ${delFn}(id);
      setItems(${getFn}());
      toast.success('${singular} deleted');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl font-bold tracking-tight text-stone-900">${name} Management</h1>
        <button 
          onClick={() => setEditing({ id: Date.now().toString(), name: '', enabled: true } as any)}
          className="bg-orange-600 hover:bg-orange-500 text-white px-4 py-2 rounded-xl font-bold text-sm transition-colors flex items-center gap-2 shadow-lg shadow-orange-600/30"
        >
          <Plus className="w-4 h-4" /> Add ${singular}
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-stone-100 shadow-sm overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-stone-50 text-stone-600 font-semibold border-b border-stone-100">
            <tr>
              ${fields.map(f => `<th className="px-6 py-4">${f.label}</th>`).join('')}
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {items.map(item => (
              <tr key={item.id} className="hover:bg-stone-50/50 transition-colors">
                ${fields.map(f => `<td className="px-6 py-4 text-stone-900 font-medium">{item.${f.key}}</td>`).join('')}
                <td className="px-6 py-4">
                  <span className={\`px-2 py-1 text-xs font-bold rounded-full \${item.enabled ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}\`}>
                    {item.enabled ? 'Active' : 'Disabled'}
                  </span>
                </td>
                <td className="px-6 py-4 text-right flex justify-end gap-2">
                  <button onClick={() => setEditing(item)} className="p-2 text-stone-400 hover:text-orange-600 hover:bg-orange-50 rounded-lg transition-colors">
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button onClick={() => handleDelete(item.id)} className="p-2 text-stone-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr>
                <td colSpan={${fields.length + 2}} className="px-6 py-8 text-center text-stone-500">
                  No ${name.toLowerCase()} found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
            <div className="p-6 border-b border-stone-100 flex justify-between items-center">
              <h2 className="text-xl font-bold text-stone-900">{editing.name ? 'Edit' : 'Add'} ${singular}</h2>
              <button onClick={() => setEditing(null)} className="text-stone-400 hover:text-stone-900">&times;</button>
            </div>
            <div className="p-6 space-y-4">
              ${fields.map(f => `
              <div>
                <label className="block text-sm font-bold text-stone-700 mb-1">${f.label}</label>
                <input 
                  type="${f.type || 'text'}" 
                  value={editing.${f.key} || ''} 
                  onChange={e => setEditing({...editing, ${f.key}: ${f.type === 'number' ? 'Number(e.target.value)' : 'e.target.value'}})}
                  className="w-full px-4 py-2 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                />
              </div>`).join('')}
              <div className="flex items-center gap-2">
                <input 
                  type="checkbox" 
                  id="enabled"
                  checked={editing.enabled} 
                  onChange={e => setEditing({...editing, enabled: e.target.checked})}
                  className="w-4 h-4 text-orange-600 rounded"
                />
                <label htmlFor="enabled" className="text-sm font-bold text-stone-700">Enabled</label>
              </div>
            </div>
            <div className="p-6 border-t border-stone-100 flex justify-end gap-3 bg-stone-50">
              <button onClick={() => setEditing(null)} className="px-4 py-2 font-bold text-stone-600 hover:text-stone-900">Cancel</button>
              <button 
                onClick={() => {
                  ${saveFn}(editing);
                  setItems(${getFn}());
                  setEditing(null);
                  toast.success('Saved successfully');
                }} 
                className="px-6 py-2 bg-orange-600 hover:bg-orange-500 text-white font-bold rounded-xl shadow-lg shadow-orange-600/30"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
`;

const cruds = [
  { name: 'Categories', singular: 'Category', type: 'Category', getFn: 'getCategories', saveFn: 'saveCategory', delFn: 'deleteCategory', fields: [ { label: 'Name', key: 'name' }, { label: 'Order', key: 'order', type: 'number' } ] },
  { name: 'Sizes', singular: 'Size', type: 'Size', getFn: 'getSizes', saveFn: 'saveSize', delFn: 'deleteSize', fields: [ { label: 'Name', key: 'name' }, { label: 'Order', key: 'order', type: 'number' } ] },
  { name: 'Crusts', singular: 'Crust', type: 'Crust', getFn: 'getCrusts', saveFn: 'saveCrust', delFn: 'deleteCrust', fields: [ { label: 'Name', key: 'name' }, { label: 'Additional Price', key: 'additionalPrice', type: 'number' } ] },
  { name: 'Toppings', singular: 'Topping', type: 'Topping', getFn: 'getToppings', saveFn: 'saveTopping', delFn: 'deleteTopping', fields: [ { label: 'Name', key: 'name' }, { label: 'Additional Price', key: 'additionalPrice', type: 'number' }, { label: 'Category (veg/non-veg)', key: 'category' } ] },
  { name: 'AddOns', singular: 'Add-On', type: 'AddOn', getFn: 'getAddOns', saveFn: 'saveAddOn', delFn: 'deleteAddOn', fields: [ { label: 'Name', key: 'name' }, { label: 'Price', key: 'price', type: 'number' } ] },
  { name: 'Coupons', singular: 'Coupon', type: 'Coupon', getFn: 'getCoupons', saveFn: 'saveCoupon', delFn: 'deleteCoupon', fields: [ { label: 'Code', key: 'code' }, { label: 'Min Order', key: 'minOrderValue', type: 'number' }, { label: 'Discount Value', key: 'discountValue', type: 'number' } ] },
];

cruds.forEach(c => {
  fs.writeFileSync(`src/admin/pages/${c.name}.tsx`, generateCrud(c.name, c.singular, c.type, c.fields, c.getFn, c.saveFn, c.delFn));
});
