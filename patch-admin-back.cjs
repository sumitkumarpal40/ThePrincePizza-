const fs = require('fs');
let code = fs.readFileSync('src/layouts/AdminLayout.tsx', 'utf8');

code = code.replace(
  'Settings, Users, LogOut, Tags, Gift, Star, Truck',
  'Settings, Users, LogOut, Tags, Gift, Star, Truck, ArrowLeft'
);

code = code.replace(
  '<header className="lg:hidden bg-white text-stone-900 p-4 flex justify-between items-center sticky top-0 z-50 border-b border-stone-100">\n           <span className="font-bold text-lg">Prince Admin</span>',
  '<header className="lg:hidden bg-white text-stone-900 p-4 flex justify-between items-center sticky top-0 z-50 border-b border-stone-100">\n           <div className="flex items-center gap-2">\n             <button onClick={() => navigate(-1)} className="p-1 -ml-1 text-stone-500 hover:text-orange-600 transition-colors rounded-full"><ArrowLeft className="w-5 h-5" /></button>\n             <span className="font-bold text-lg">Prince Admin</span>\n           </div>'
);

code = code.replace(
  '<div className="flex-1 p-4 sm:p-8">\n          <Outlet />',
  '<div className="flex-1 p-4 sm:p-8">\n          <div className="hidden lg:flex items-center gap-2 mb-6">\n            <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm font-bold text-stone-500 hover:text-orange-600 transition-colors bg-white px-3 py-1.5 rounded-lg border border-stone-200 shadow-sm"><ArrowLeft className="w-4 h-4" /> Back</button>\n          </div>\n          <Outlet />'
);

fs.writeFileSync('src/layouts/AdminLayout.tsx', code);
