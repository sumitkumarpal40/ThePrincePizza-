const fs = require('fs');
let code = fs.readFileSync('src/admin/pages/Reviews.tsx', 'utf8');

code = code.replace('<th className="px-6 py-4">Rating</th>', '<th className="px-6 py-4">Product</th><th className="px-6 py-4">Rating</th>');
code = code.replace('<th className="px-6 py-4">Status</th>', '<th className="px-6 py-4">Date</th><th className="px-6 py-4">Status</th>');

// We need to fetch products to display product name. Let's just rewrite this small file.
const newCode = `import React, { useState, useEffect } from 'react';
import { getReviews, saveReview, deleteReview } from '../../services/reviews';
import { getProducts } from '../../services/catalog';
import { Review, Product } from '../../types';
import toast from 'react-hot-toast';

export const AdminReviews = () => {
  const [items, setItems] = useState<Review[]>([]);
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    setItems(getReviews().sort((a,b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
    setProducts(getProducts());
  }, []);

  const handleUpdate = (review: Review, status: 'approved' | 'hidden') => {
    saveReview({ ...review, status });
    setItems(getReviews().sort((a,b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
    toast.success('Review updated');
  };

  const handleDelete = (id: string) => {
    if (confirm('Delete review?')) {
      deleteReview(id);
      setItems(getReviews().sort((a,b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
      toast.success('Review deleted');
    }
  };

  const getProductName = (id: string) => products.find(p => p.id === id)?.name || 'Unknown Product';

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold tracking-tight text-stone-900">Reviews</h1>
      </div>
      <div className="bg-white rounded-2xl border border-stone-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-stone-50 text-stone-600 font-semibold border-b border-stone-100">
              <tr>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Product</th>
                <th className="px-6 py-4">Rating</th>
                <th className="px-6 py-4">Comment</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {items.map(item => (
                <tr key={item.id} className="hover:bg-stone-50/50 transition-colors">
                  <td className="px-6 py-4 text-stone-900 font-bold">{item.customerName}</td>
                  <td className="px-6 py-4 text-stone-600">{getProductName(item.productId)}</td>
                  <td className="px-6 py-4 text-orange-600 font-bold">{item.rating} ★</td>
                  <td className="px-6 py-4 text-stone-600 max-w-xs truncate" title={item.comment}>{item.comment}</td>
                  <td className="px-6 py-4 text-stone-600">{new Date(item.createdAt).toLocaleDateString()}</td>
                  <td className="px-6 py-4">
                    <span className={\`px-2 py-1 text-xs font-bold rounded-full \${item.status === 'approved' ? 'bg-green-100 text-green-700' : item.status === 'hidden' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-800'}\`}>
                      {item.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => handleUpdate(item, 'approved')} className="text-xs font-bold px-2 py-1 bg-green-50 text-green-700 rounded hover:bg-green-100">Approve</button>
                      <button onClick={() => handleUpdate(item, 'hidden')} className="text-xs font-bold px-2 py-1 bg-yellow-50 text-yellow-700 rounded hover:bg-yellow-100">Hide</button>
                      <button onClick={() => handleDelete(item.id)} className="text-xs font-bold px-2 py-1 bg-red-50 text-red-700 rounded hover:bg-red-100">Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
              {items.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-stone-500">
                    No reviews found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
`
fs.writeFileSync('src/admin/pages/Reviews.tsx', newCode);
