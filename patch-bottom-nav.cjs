const fs = require('fs');
let code = fs.readFileSync('src/layouts/CustomerLayout.tsx', 'utf8');

if (!code.includes('bottom-0')) {
  // Add Bottom Nav
  code = code.replace(
    '</nav>',
    `</nav>
      {/* Mobile Bottom Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-stone-200 flex justify-around items-center py-3 z-50 pb-safe">
        <Link to="/" className="flex flex-col items-center text-stone-500 hover:text-orange-600">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
          <span className="text-[10px] font-bold mt-1">Home</span>
        </Link>
        <Link to="/menu" className="flex flex-col items-center text-stone-500 hover:text-orange-600">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M12 2v20"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
          <span className="text-[10px] font-bold mt-1">Menu</span>
        </Link>
        <Link to="/menu" className="flex flex-col items-center text-stone-500 hover:text-orange-600">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          <span className="text-[10px] font-bold mt-1">Search</span>
        </Link>
        <Link to={user ? "/profile" : "/login"} className="flex flex-col items-center text-stone-500 hover:text-orange-600">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          <span className="text-[10px] font-bold mt-1">Profile</span>
        </Link>
        <Link to="/cart" className="flex flex-col items-center text-stone-500 hover:text-orange-600 relative">
          <ShoppingBag className="w-6 h-6" />
          <span className="text-[10px] font-bold mt-1">Cart</span>
          {cartItemCount > 0 && (
            <span className="absolute -top-1 -right-2 bg-orange-600 text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
              {cartItemCount}
            </span>
          )}
        </Link>
      </div>`
  );
  fs.writeFileSync('src/layouts/CustomerLayout.tsx', code);
}
