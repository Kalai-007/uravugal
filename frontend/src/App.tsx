/**
 * App Component
 * Main application component with routing configuration
 */

import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '@hooks/useCustom';
import { initializeCart } from '@store/cartSlice';
import { Header, Footer, Sidebar } from '@components/index';
import { Home, Cart, ProductDetails, Login, Signup } from '@pages/index';

function App() {
  const dispatch = useAppDispatch();
  const direction = useAppSelector((state) => state.locale.direction);

  // Initialize cart from localStorage
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      try {
        const cartState = JSON.parse(savedCart);
        dispatch(initializeCart(cartState));
      } catch (error) {
        console.error('Failed to initialize cart:', error);
      }
    }
  }, [dispatch]);

  return (
    <Router>
      <div dir={direction} className="min-h-screen flex flex-col bg-white">
        <Routes>
          {/* Auth routes without header/footer */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Main routes with header/footer */}
          <Route
            path="*"
            element={
              <>
                <Header />
                <Sidebar />

                <main className="flex-grow">
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/cart" element={<Cart />} />
                    <Route path="/product/:id" element={<ProductDetails />} />
                    <Route path="/categories" element={<Home />} />
                  </Routes>
                </main>

                <Footer />
              </>
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
