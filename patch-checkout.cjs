const fs = require('fs');
let code = fs.readFileSync('src/pages/Checkout.tsx', 'utf8');

if (!code.includes('applyCoupon')) {
  code = code.replace(
    `import { saveOrder } from '../services/orders';`,
    `import { saveOrder } from '../services/orders';\nimport { getCoupons } from '../services/catalog';`
  );

  code = code.replace(
    `const [couponApplied, setCouponApplied] = useState(false);`,
    `const [couponApplied, setCouponApplied] = useState(false);\n\n  const applyCoupon = () => {\n    if (!couponCode) return;\n    const coupons = getCoupons().filter(c => c.enabled);\n    const coupon = coupons.find(c => c.code.toUpperCase() === couponCode.toUpperCase());\n    if (!coupon) {\n      toast.error('Invalid coupon code');\n      return;\n    }\n    if (cartTotal < coupon.minOrder) {\n      toast.error(\`Minimum order of ₹\${coupon.minOrder} required\`);\n      return;\n    }\n    setDiscount(coupon.discountType === 'percentage' ? (cartTotal * coupon.discountValue) / 100 : coupon.discountValue);\n    setCouponApplied(true);\n    toast.success('Coupon applied successfully!');\n  };\n\n  const removeCoupon = () => {\n    setCouponCode('');\n    setDiscount(0);\n    setCouponApplied(false);\n  };\n`
  );

  code = code.replace(
    `<div className="border-t border-stone-200 pt-4 mb-6">`,
    `{/* Coupon Section */}\n            <div className="mb-6">\n              <h3 className="font-bold text-stone-900 mb-2">Have a coupon?</h3>\n              <div className="flex gap-2">\n                <input \n                  type="text" \n                  placeholder="Enter code" \n                  value={couponCode}\n                  onChange={e => setCouponCode(e.target.value)}\n                  disabled={couponApplied}\n                  className="flex-1 bg-stone-100 border border-stone-200 rounded-xl px-4 py-2 uppercase"\n                />\n                {couponApplied ? (\n                  <button onClick={removeCoupon} className="bg-red-100 text-red-600 font-bold px-4 py-2 rounded-xl">Remove</button>\n                ) : (\n                  <button onClick={applyCoupon} className="bg-stone-900 text-white font-bold px-4 py-2 rounded-xl">Apply</button>\n                )}\n              </div>\n            </div>\n\n            <div className="border-t border-stone-200 pt-4 mb-6">`
  );

  fs.writeFileSync('src/pages/Checkout.tsx', code);
}
