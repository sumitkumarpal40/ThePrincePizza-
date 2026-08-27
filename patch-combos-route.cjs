const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

if (!code.includes('import { Combos } from \'./pages/Combos\'')) {
  code = code.replace(
    `import { Offers } from './pages/Offers';`,
    `import { Offers } from './pages/Offers';\nimport { Combos } from './pages/Combos';`
  );
  code = code.replace(
    `<Route path="offers" element={<Offers />} />`,
    `<Route path="offers" element={<Offers />} />\n            <Route path="combos" element={<Combos />} />`
  );
  fs.writeFileSync('src/App.tsx', code);
}
