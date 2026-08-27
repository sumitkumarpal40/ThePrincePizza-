const fs = require('fs');
let code = fs.readFileSync('src/layouts/CustomerLayout.tsx', 'utf8');

if (!code.includes('Admin Demo')) {
  // Add floating admin button just before closing div
  code = code.replace(
    '  );',
    `      {/* Floating Admin Button for Demo */}
      <Link to="/admin" className="fixed bottom-20 right-4 md:bottom-8 md:right-8 bg-stone-900 text-white px-4 py-2 rounded-full font-bold text-xs shadow-xl z-50 flex items-center gap-2 border-2 border-white/20 hover:scale-105 transition-transform">
        <Settings className="w-3 h-3" />
        Admin Demo
      </Link>
    </div>
  );`
  );
  // Add Settings to lucide-react import if not exists
  if (!code.includes('Settings')) {
    code = code.replace('ShoppingBag, User as UserIcon, MapPin, Menu, X', 'ShoppingBag, User as UserIcon, MapPin, Menu, X, Settings');
  }
  fs.writeFileSync('src/layouts/CustomerLayout.tsx', code);
}
