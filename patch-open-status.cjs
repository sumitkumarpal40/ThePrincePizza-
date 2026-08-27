const fs = require('fs');
let code = fs.readFileSync('src/layouts/CustomerLayout.tsx', 'utf8');

if (!code.includes('isOpen === false')) {
  code = code.replace(
    `{/* Main Content */}`,
    `{/* Closed Banner */}\n      {!settings.isOpen && (\n        <div className="bg-red-600 text-white text-center py-2 px-4 text-sm font-bold">\n          We are currently closed for new orders. You can still browse our menu.\n        </div>\n      )}\n      {/* Main Content */}`
  );
  fs.writeFileSync('src/layouts/CustomerLayout.tsx', code);
}
