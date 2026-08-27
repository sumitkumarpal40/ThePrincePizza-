const fs = require('fs');
let code = fs.readFileSync('src/layouts/CustomerLayout.tsx', 'utf8');

// Add imports
code = code.replace(
  "import { Outlet, Link, useNavigate } from 'react-router-dom';",
  "import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';"
);
code = code.replace(
  "import { ShoppingBag, User as UserIcon, MapPin, Menu, X, Settings } from 'lucide-react';",
  "import { ShoppingBag, User as UserIcon, MapPin, Menu, X, Settings, ArrowLeft } from 'lucide-react';"
);

// Add hooks
code = code.replace(
  "const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);",
  "const navigate = useNavigate();\n  const location = useLocation();\n  const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);"
);

// Add back button before Logo
code = code.replace(
  '            <Link to="/" className="flex items-center gap-2">',
  '            <div className="flex items-center gap-2 md:gap-4">\n              {location.pathname !== \'/\' && (\n                <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-stone-500 hover:text-orange-600 transition-colors rounded-full hover:bg-orange-50">\n                  <ArrowLeft className="w-5 h-5 md:w-6 md:h-6" />\n                </button>\n              )}\n              <Link to="/" className="flex items-center gap-2">'
);

// Close the div after the Logo Link
code = code.replace(
  '              </span>\n            </Link>',
  '              </span>\n            </Link>\n            </div>'
);

fs.writeFileSync('src/layouts/CustomerLayout.tsx', code);
