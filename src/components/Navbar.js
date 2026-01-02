import React from 'react';

const Navbar = ({ cartCount, onCartClick }) => {
  return (
    <nav className="bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 shadow-2xl sticky top-0 z-40">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <h1 className="text-3xl md:text-4xl font-extrabold text-white font-catchy tracking-wide">
              🛍️ ShopHub
            </h1>
          </div>
          
          <button
            onClick={onCartClick}
            className="relative bg-white text-purple-700 px-6 py-3 rounded-full font-bold text-lg md:text-xl shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 flex items-center space-x-2 font-catchy"
          >
            <span>🛒 Cart</span>
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold animate-pulse">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

