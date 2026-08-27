const fs = require('fs');
let code = fs.readFileSync('src/layouts/CustomerLayout.tsx', 'utf8');

if (!code.includes('<Link to="/combos"')) {
  code = code.replace(
    `<li><Link to="/offers" className="hover:text-stone-900 transition-colors">Offers</Link></li>`,
    `<li><Link to="/offers" className="hover:text-stone-900 transition-colors">Offers</Link></li>\n              <li><Link to="/combos" className="hover:text-stone-900 transition-colors">Combos</Link></li>`
  );
  fs.writeFileSync('src/layouts/CustomerLayout.tsx', code);
}
