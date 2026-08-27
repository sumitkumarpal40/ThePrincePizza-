const fs = require('fs');
let code = fs.readFileSync('src/pages/OrderTracking.tsx', 'utf8');

if (!code.includes('saveReview')) {
  code = code.replace(
    `import { getOrders } from '../services/orders';`,
    `import { getOrders } from '../services/orders';\nimport { saveReview, getReviews } from '../services/catalog';`
  );

  code = code.replace(
    `const { user } = useStore();`,
    `const { user } = useStore();\n  const [rating, setRating] = useState(5);\n  const [reviewText, setReviewText] = useState('');\n  const [hasReviewed, setHasReviewed] = useState(false);\n\n  useEffect(() => {\n    if (orderId && user) {\n      const existingReviews = getReviews().filter(r => r.customerId === user.id && r.orderId === orderId);\n      if (existingReviews.length > 0) {\n        setHasReviewed(true);\n      }\n    }\n  }, [orderId, user]);\n\n  const handleSubmitReview = () => {\n    if (!user || !orderId) return;\n    saveReview({\n      id: Date.now().toString(),\n      customerId: user.id,\n      customerName: user.name,\n      orderId: orderId,\n      rating,\n      text: reviewText,\n      status: 'pending',\n      createdAt: new Date().toISOString()\n    });\n    setHasReviewed(true);\n    toast.success('Thank you for your review!');\n  };\n`
  );

  code = code.replace(
    `<div className="bg-white rounded-3xl p-8 border border-stone-100 mb-8">`,
    `{order.status === 'Delivered' && !hasReviewed && (\n        <div className="bg-orange-50 rounded-3xl p-8 border border-orange-100 mb-8">\n          <h3 className="text-xl font-bold text-stone-900 mb-4">How was your food?</h3>\n          <div className="flex gap-2 mb-4">\n            {[1,2,3,4,5].map(star => (\n              <button key={star} onClick={() => setRating(star)} className="text-3xl focus:outline-none">\n                <span className={star <= rating ? "text-yellow-400" : "text-stone-300"}>★</span>\n              </button>\n            ))}\n          </div>\n          <textarea \n            className="w-full bg-white border border-stone-200 rounded-xl p-3 mb-4 h-24 focus:ring-2 focus:ring-orange-500 outline-none"\n            placeholder="Write your review here..."\n            value={reviewText}\n            onChange={e => setReviewText(e.target.value)}\n          />\n          <button onClick={handleSubmitReview} className="bg-orange-600 text-white font-bold px-6 py-2 rounded-xl hover:bg-orange-500 transition-colors">\n            Submit Review\n          </button>\n        </div>\n      )}\n      {order.status === 'Delivered' && hasReviewed && (\n        <div className="bg-green-50 text-green-700 rounded-3xl p-6 border border-green-100 mb-8 font-bold text-center">\n          Thank you! Your review has been submitted.\n        </div>\n      )}\n\n      <div className="bg-white rounded-3xl p-8 border border-stone-100 mb-8">`
  );

  fs.writeFileSync('src/pages/OrderTracking.tsx', code);
}
