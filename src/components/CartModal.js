import React from 'react';

const CartModal = ({ isOpen, onClose, cart, onRemoveFromCart }) => {
  if (!isOpen) return null;

  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col animate-slide-up">
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 px-6 py-4 flex justify-between items-center">
          <h2 className="text-3xl font-extrabold text-white font-catchy">
            🛒 Your Cart ({cart.length} {cart.length === 1 ? 'item' : 'items'})
          </h2>
          <button
            onClick={onClose}
            className="text-white hover:text-gray-200 text-3xl font-bold transform hover:scale-125 transition-all duration-300"
          >
            ×
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {cart.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🛒</div>
              <p className="text-2xl font-bold text-gray-500 font-catchy">
                Your cart is empty!
              </p>
              <p className="text-gray-400 mt-2">
                Add some products to get started.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 flex items-center space-x-4 shadow-md hover:shadow-lg transition-all duration-300"
                >
                  <div className="w-24 h-24 bg-white rounded-lg flex items-center justify-center p-2 flex-shrink-0">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-bold text-gray-800 mb-1 line-clamp-2 font-catchy">
                      {item.title}
                    </h3>
                    <p className="text-xl font-extrabold text-purple-600 font-catchy">
                      ${item.price}
                    </p>
                  </div>
                  
                  <button
                    onClick={() => onRemoveFromCart(item.id)}
                    className="bg-red-500 text-white px-6 py-3 rounded-lg font-bold hover:bg-red-600 transform hover:scale-105 transition-all duration-300 shadow-lg flex-shrink-0 font-catchy"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Modal Footer */}
        {cart.length > 0 && (
          <div className="border-t-2 border-gray-200 px-6 py-4 bg-gradient-to-r from-purple-50 to-pink-50">
            <div className="flex justify-between items-center mb-4">
              <span className="text-2xl font-bold text-gray-800 font-catchy">
                Total:
              </span>
              <span className="text-3xl font-extrabold text-purple-600 font-catchy">
                ${totalPrice.toFixed(2)}
              </span>
            </div>
            <button
              className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-4 rounded-lg font-bold text-xl hover:from-green-600 hover:to-emerald-700 transform hover:scale-105 transition-all duration-300 shadow-lg font-catchy"
            >
              Checkout 🎉
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartModal;

