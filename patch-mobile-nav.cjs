const fs = require('fs');
let code = fs.readFileSync('src/layouts/CustomerLayout.tsx', 'utf8');

// Container
code = code.replace(
  `className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-stone-200 flex justify-around items-center py-3 z-50 pb-safe"`,
  `className="md:hidden fixed bottom-0 left-0 right-0 bg-red-600 border-t border-red-700 flex justify-around items-center py-3 z-50 pb-safe shadow-[0_-4px_10px_rgba(0,0,0,0.15)]"`
);

// Links (text color) - Need to replace multiple instances
code = code.replace(/className="flex flex-col items-center text-stone-500 hover:text-orange-600"/g, `className="flex flex-col items-center text-red-100 hover:text-yellow-400"`);
code = code.replace(/className="flex flex-col items-center text-stone-500 hover:text-orange-600 relative"/g, `className="flex flex-col items-center text-red-100 hover:text-yellow-400 relative"`);

// Cart Badge
code = code.replace(
  `className="absolute -top-1 -right-2 bg-orange-600 text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full"`,
  `className="absolute -top-1 -right-2 bg-yellow-400 text-red-900 text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full"`
);

fs.writeFileSync('src/layouts/CustomerLayout.tsx', code);
