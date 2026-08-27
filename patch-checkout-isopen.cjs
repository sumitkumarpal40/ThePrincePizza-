const fs = require('fs');
let code = fs.readFileSync('src/pages/Checkout.tsx', 'utf8');

if (!code.includes('checkIsOpen()')) {
  // Import checkIsOpen
  code = code.replace(
    "import { getSettings } from '../services/settings';",
    "import { getSettings, checkIsOpen } from '../services/settings';"
  );
  
  // Define isOpen
  code = code.replace(
    "const { cart, user, settings } = useStore();",
    "const { cart, user, settings } = useStore();\n  const isOpen = checkIsOpen();"
  );
  
  // Disable place order button
  code = code.replace(
    '<button \n              onClick={handlePlaceOrder}\n              disabled={!!distanceError}',
    '<button \n              onClick={handlePlaceOrder}\n              disabled={!!distanceError || !isOpen}'
  );
  
  // Add warning message if closed
  code = code.replace(
    '{distanceError && (',
    '{!isOpen && (\n              <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm font-bold border border-red-100 flex items-center gap-2">\n                Restaurant is currently closed. We are not accepting orders right now.\n              </div>\n            )}\n            {distanceError && ('
  );

  fs.writeFileSync('src/pages/Checkout.tsx', code);
}
