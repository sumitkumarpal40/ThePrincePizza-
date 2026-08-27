const fs = require('fs');

// Patch App.tsx
let appCode = fs.readFileSync('src/App.tsx', 'utf8');
if (!appCode.includes('import { Contact } from \'./pages/Contact\'')) {
  appCode = appCode.replace(
    'import { Help } from \'./pages/Help\';',
    `import { Help } from './pages/Help';\nimport { Contact } from './pages/Contact';`
  );
  appCode = appCode.replace(
    `<Route path="help" element={<Help />} />`,
    `<Route path="help" element={<Help />} />\n            <Route path="contact" element={<Contact />} />`
  );
  fs.writeFileSync('src/App.tsx', appCode);
}

// Patch CustomerLayout.tsx
let layoutCode = fs.readFileSync('src/layouts/CustomerLayout.tsx', 'utf8');
if (!layoutCode.includes('<Link to="/contact"')) {
  layoutCode = layoutCode.replace(
    `<li><a href={\`tel:\${settings.phone}\`} className="hover:text-stone-900 transition-colors">Contact: {settings.phone}</a></li>`,
    `<li><Link to="/contact" className="hover:text-stone-900 transition-colors">Contact Us</Link></li>`
  );
  fs.writeFileSync('src/layouts/CustomerLayout.tsx', layoutCode);
}
