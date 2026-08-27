const fs = require('fs');
let code = fs.readFileSync('src/layouts/CustomerLayout.tsx', 'utf8');
const idx = code.lastIndexOf('</footer>');
code = code.substring(0, idx) + '</footer>\n      {/* Floating Admin Button for Demo */}\n      <Link to="/admin" className="fixed bottom-20 right-4 md:bottom-8 md:right-8 bg-stone-900 text-white px-4 py-2 rounded-full font-bold text-xs shadow-xl z-50 flex items-center gap-2 border-2 border-white/20 hover:scale-105 transition-transform">\n        <Settings className="w-3 h-3" />\n        Admin Demo\n      </Link>\n    </div>\n  );\n};\n';
fs.writeFileSync('src/layouts/CustomerLayout.tsx', code);
