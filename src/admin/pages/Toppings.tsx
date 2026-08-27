
import React, { useState, useEffect } from 'react';
import { getToppings, saveTopping, deleteTopping } from '../../services/catalog';
import { Topping } from '../../types';
import toast from 'react-hot-toast';
import { Plus, Edit2, Trash2 } from 'lucide-react';

export const AdminToppings = () => {
  const [items, setItems] = useState<Topping[]>([]);
  const [editing, setEditing] = useState<Topping | null>(null);

  useEffect(() => {
    setItems(getToppings());
  }, []);

  const handleDelete = (id: string) => {
    if (confirm('Delete this topping?')) {
      deleteTopping(id);
      setItems(getToppings());
      toast.success('Topping deleted');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl font-bold tracking-tight text-stone-900">Toppings Management</h1>
        <button 
          onClick={() => setEditing({ id: Date.now().toString(), name: '', enabled: true } as any)}
          className="bg-red-600 hover:bg-red-500 text-white px-4 py-2 rounded-xl font-bold text-sm transition-colors flex items-center gap-2 shadow-lg shadow-red-600/30"
        >
          <Plus className="w-4 h-4" /> Add Topping
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-stone-100 shadow-sm overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-stone-50 text-stone-600 font-semibold border-b border-stone-100">
            <tr>
              <th className="px-6 py-4">Name</th><th className="px-6 py-4">Additional Price</th><th className="px-6 py-4">Category (veg/non-veg)</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {items.map(item => (
              <tr key={item.id} className="hover:bg-stone-50/50 transition-colors">
                <td className="px-6 py-4 text-stone-900 font-medium">{item.name}</td><td className="px-6 py-4 text-stone-900 font-medium">{item.additionalPrice}</td><td className="px-6 py-4 text-stone-900 font-medium">{item.category}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 text-xs font-bold rounded-full ${item.enabled ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {item.enabled ? 'Active' : 'Disabled'}
                  </span>
                </td>
                <td className="px-6 py-4 text-right flex justify-end gap-2">
                  <button onClick={() => setEditing(item)} className="p-2 text-stone-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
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
                <td colSpan={5} className="px-6 py-8 text-center text-stone-500">
                  No toppings found.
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
              <h2 className="text-xl font-bold text-stone-900">{editing.name ? 'Edit' : 'Add'} Topping</h2>
              <button onClick={() => setEditing(null)} className="text-stone-400 hover:text-stone-900">&times;</button>
            </div>
            <div className="p-6 space-y-4">
              
              <div>
                <label className="block text-sm font-bold text-stone-700 mb-1">Name</label>
                <input 
                  type="text" 
                  value={editing.name || ''} 
                  onChange={e => setEditing({...editing, name: e.target.value})}
                  className="w-full px-4 py-2 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-stone-700 mb-1">Additional Price</label>
                <input 
                  type="number" 
                  value={editing.additionalPrice || ''} 
                  onChange={e => setEditing({...editing, additionalPrice: Number(e.target.value)})}
                  className="w-full px-4 py-2 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-stone-700 mb-1">Category (veg/non-veg)</label>
                <input 
                  type="text" 
                  value={editing.category || ''} 
                  onChange={e => setEditing({...editing, category: e.target.value})}
                  className="w-full px-4 py-2 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none"
                />
              </div>
              <div className="flex items-center gap-2">
                <input 
                  type="checkbox" 
                  id="enabled"
                  checked={editing.enabled} 
                  onChange={e => setEditing({...editing, enabled: e.target.checked})}
                  className="w-4 h-4 text-red-600 rounded"
                />
                <label htmlFor="enabled" className="text-sm font-bold text-stone-700">Enabled</label>
              </div>
            </div>
            <div className="p-6 border-t border-stone-100 flex justify-end gap-3 bg-stone-50">
              <button onClick={() => setEditing(null)} className="px-4 py-2 font-bold text-stone-600 hover:text-stone-900">Cancel</button>
              <button 
                onClick={() => {
                  saveTopping(editing);
                  setItems(getToppings());
                  setEditing(null);
                  toast.success('Saved successfully');
                }} 
                className="px-6 py-2 bg-red-600 hover:bg-red-500 text-white font-bold rounded-xl shadow-lg shadow-red-600/30"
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
