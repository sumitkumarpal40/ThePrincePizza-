const fs = require('fs');
let code = fs.readFileSync('src/layouts/CustomerLayout.tsx', 'utf8');

if (!code.includes('<Heart className="w-5 h-5" />')) {
  // Add wishlist button to top nav header near User profile button
  code = code.replace(
    `<Link to={user ? "/profile" : "/login"} className="p-2 text-stone-700 bg-stone-100 hover:bg-stone-200 rounded-full transition-colors">`,
    `<Link to="/wishlist" className="p-2 text-stone-700 bg-stone-100 hover:text-red-500 hover:bg-stone-200 rounded-full transition-colors hidden sm:block">\n                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>\n              </Link>\n              <Link to={user ? "/profile" : "/login"} className="p-2 text-stone-700 bg-stone-100 hover:bg-stone-200 rounded-full transition-colors">`
  );

  // Add Wishlist to mobile menu links
  code = code.replace(
    `<Link to="/offers" onClick={() => setIsMobileMenuOpen(false)}>Offers</Link>`,
    `<Link to="/offers" onClick={() => setIsMobileMenuOpen(false)}>Offers</Link>\n                <Link to="/wishlist" onClick={() => setIsMobileMenuOpen(false)}>Wishlist</Link>`
  );

  fs.writeFileSync('src/layouts/CustomerLayout.tsx', code);
}
