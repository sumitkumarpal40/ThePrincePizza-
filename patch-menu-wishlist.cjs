const fs = require('fs');

let code = fs.readFileSync('src/pages/Menu.tsx', 'utf8');

if (!code.includes('tpp_wishlist')) {
  code = code.replace(
    'import { Product, Category } from \'../types\';',
    `import { Product, Category } from '../types';\nimport { Heart } from 'lucide-react';\nimport toast from 'react-hot-toast';`
  );
  
  code = code.replace(
    `const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);`,
    `const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);\n  const [wishlist, setWishlist] = useState<string[]>(JSON.parse(localStorage.getItem('tpp_wishlist') || '[]'));\n\n  const toggleWishlist = (e: React.MouseEvent, id: string) => {\n    e.stopPropagation();\n    let newWishlist = [...wishlist];\n    if (newWishlist.includes(id)) {\n      newWishlist = newWishlist.filter(w => w !== id);\n      toast.success('Removed from wishlist');\n    } else {\n      newWishlist.push(id);\n      toast.success('Added to wishlist');\n    }\n    setWishlist(newWishlist);\n    localStorage.setItem('tpp_wishlist', JSON.stringify(newWishlist));\n  };\n`
  );

  code = code.replace(
    `<div className="absolute top-2 right-2 flex flex-col gap-2 items-end">`,
    `<button onClick={(e) => toggleWishlist(e, prod.id)} className="absolute top-2 left-2 bg-white/80 p-2 rounded-full shadow-sm z-10 hover:bg-white">\n                  <Heart className={\`w-4 h-4 \${wishlist.includes(prod.id) ? 'fill-red-500 text-red-500' : 'text-stone-400'}\`} />\n                </button>\n                <div className="absolute top-2 right-2 flex flex-col gap-2 items-end">`
  );

  fs.writeFileSync('src/pages/Menu.tsx', code);
}
