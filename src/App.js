import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import ProductList from './components/ProductList';
import CartModal from './components/CartModal';

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  // Fetch products from Fake Store API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('https://fakestoreapi.com/products');
        const data = await response.json();
        setProducts(data);
        setIsLoading(false);
      } catch (error) {
        console.error('Error fetching products:', error);
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Add product to cart
  const addToCart = (product) => {
    const isProductInCart = cart.some(item => item.id === product.id);
    
    if (isProductInCart) {
      setAlertMessage('Item already added to the cart');
      setTimeout(() => {
        setAlertMessage('');
      }, 3000);
      return;
    }

    setCart([...cart, product]);
  };

  // Remove product from cart
  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  // Open cart modal
  const openCartModal = () => {
    setIsModalOpen(true);
  };

  // Close cart modal
  const closeCartModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen">
      <Navbar 
        cartCount={cart.length} 
        onCartClick={openCartModal}
      />
      
      {alertMessage && (
        <div className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50 animate-bounce">
          <div className="bg-red-500 text-white px-6 py-3 rounded-lg shadow-lg font-bold text-lg">
            {alertMessage}
          </div>
        </div>
      )}

      <div className="container mx-auto px-4 py-8">
        {isLoading ? (
          <div className="flex justify-center items-center min-h-[60vh]">
            <div className="text-white text-2xl font-bold animate-pulse">
              Loading products...
            </div>
          </div>
        ) : (
          <ProductList 
            products={products} 
            onAddToCart={addToCart}
          />
        )}
      </div>

      <CartModal
        isOpen={isModalOpen}
        onClose={closeCartModal}
        cart={cart}
        onRemoveFromCart={removeFromCart}
      />
    </div>
  );
}

export default App;

