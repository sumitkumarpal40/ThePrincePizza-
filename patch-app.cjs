const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

if (!code.includes('import { Offers } from \'./pages/Offers\'')) {
  code = code.replace(
    'import { OrderTracking } from \'./pages/OrderTracking\';',
    `import { OrderTracking } from './pages/OrderTracking';\nimport { Offers } from './pages/Offers';\nimport { Wishlist } from './pages/Wishlist';\nimport { Help } from './pages/Help';`
  );

  code = code.replace(
    `<Route path="profile" element={<Profile />} />`,
    `<Route path="profile" element={<Profile />} />\n            <Route path="offers" element={<Offers />} />\n            <Route path="wishlist" element={<Wishlist />} />\n            <Route path="help" element={<Help />} />`
  );

  fs.writeFileSync('src/App.tsx', code);
}
