/**
 * Cart Page
 * Display shopping cart items with quantity control
 */

import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useAppDispatch, useAppSelector } from '../hooks/useCustom';
import {
  removeFromCart,
  updateCartItemQuantity,
  clearCart,
} from '@store/cartSlice';
import { Link } from 'react-router-dom';
import { Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';

export const Cart: React.FC = () => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const { items, totalPrice, totalQuantity } = useAppSelector(
    (state) => state.cart
  );

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      try {
        const parsedCart = JSON.parse(savedCart);
        // Cart is already in Redux state, this is just for persistence check
      } catch (error) {
        console.error('Failed to load cart from localStorage', error);
      }
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem(
      'cart',
      JSON.stringify({
        items,
        totalPrice,
        totalQuantity,
      })
    );
  }, [items, totalPrice, totalQuantity]);

  const handleQuantityChange = (
    productId: string,
    quantity: number
  ) => {
    if (quantity > 0) {
      dispatch(updateCartItemQuantity({ id: productId, quantity }));
    }
  };

  const handleRemoveItem = (productId: string) => {
    dispatch(removeFromCart(productId));
  };

  const handleClearCart = () => {
    if (window.confirm(t('cart.confirmClear') || 'Clear entire cart?')) {
      dispatch(clearCart());
    }
  };

  const tax = Math.round(totalPrice * 0.05); // 5% tax
  const delivery = totalPrice > 500 ? 0 : 50; // Free delivery above ₹500
  const finalTotal = totalPrice + tax + delivery;

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center py-16">
            <ShoppingBag size={64} className="mx-auto text-gray-300 mb-4" />
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              {t('cart.title')}
            </h1>
            <p className="text-gray-600 text-lg mb-8">
              {t('cart.isEmpty')}
            </p>
            <Link
              to="/"
              className="inline-block px-8 py-3 bg-primary-500 text-white rounded-lg font-semibold hover:bg-primary-600 transition-colors"
            >
              {t('common.continueShopping')}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            {t('cart.title')}
          </h1>
          <button
            onClick={handleClearCart}
            className="px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors font-medium"
          >
            {t('cart.clearCart')}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 bg-white rounded-lg shadow-soft p-4 hover:shadow-soft-md transition-shadow"
                >
                  {/* Product Image */}
                  <Link
                    to={`/product/${item.id}`}
                    className="flex-shrink-0 w-24 h-24 rounded-lg overflow-hidden bg-gray-100"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </Link>

                  {/* Product Details */}
                  <div className="flex-grow min-w-0">
                    <Link
                      to={`/product/${item.id}`}
                      className="font-semibold text-gray-900 hover:text-primary-600 line-clamp-2"
                    >
                      {item.name}
                    </Link>
                    <p className="text-sm text-gray-600 mt-1 line-clamp-1">
                      {item.description}
                    </p>
                    <div className="flex items-center gap-3 mt-3">
                      <span className="text-lg font-bold text-primary-600">
                        ₹{item.price}
                      </span>
                      {item.originalPrice && (
                        <span className="text-sm text-gray-500 line-through">
                          ₹{item.originalPrice}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Quantity & Remove */}
                  <div className="flex flex-col items-end justify-between">
                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1">
                      <button
                        onClick={() =>
                          handleQuantityChange(
                            item.id,
                            (item.cartQuantity || 1) - 1
                          )
                        }
                        className="p-1 hover:bg-gray-200 rounded transition-colors"
                      >
                        <Minus size={18} className="text-gray-700" />
                      </button>
                      <span className="w-8 text-center font-semibold">
                        {item.cartQuantity || 1}
                      </span>
                      <button
                        onClick={() =>
                          handleQuantityChange(
                            item.id,
                            (item.cartQuantity || 1) + 1
                          )
                        }
                        className="p-1 hover:bg-gray-200 rounded transition-colors"
                      >
                        <Plus size={18} className="text-gray-700" />
                      </button>
                    </div>

                    {/* Remove Button */}
                    <button
                      onClick={() => handleRemoveItem(item.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors mt-2"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Continue Shopping */}
            <Link
              to="/"
              className="mt-6 inline-flex items-center gap-2 text-primary-600 font-semibold hover:gap-3 transition-all"
            >
              ← {t('common.continueShopping')}
            </Link>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-soft p-6 sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                {t('cart.orderSummary')}
              </h2>

              <div className="space-y-4 border-b border-gray-200 pb-4 mb-4">
                <div className="flex justify-between text-gray-700">
                  <span>
                    {totalQuantity} {t('cart.item')}
                    {totalQuantity !== 1 ? 's' : ''}
                  </span>
                  <span className="font-semibold">₹{totalPrice}</span>
                </div>

                <div className="flex justify-between text-gray-700">
                  <span>{t('cart.tax')} (5%)</span>
                  <span className="font-semibold">₹{tax}</span>
                </div>

                <div className="flex justify-between text-gray-700">
                  <span>{t('cart.delivery')}</span>
                  <span className="font-semibold">
                    {delivery === 0 ? 'FREE' : `₹${delivery}`}
                  </span>
                </div>
              </div>

              <div className="flex justify-between text-lg font-bold text-gray-900 mb-6">
                <span>{t('cart.total')}</span>
                <span className="text-primary-600">₹{finalTotal}</span>
              </div>

              <button
                disabled
                className="w-full px-6 py-3 bg-primary-500 text-white rounded-lg font-semibold hover:bg-primary-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {t('cart.proceedToCheckout')}*
              </button>
              <p className="text-xs text-gray-500 mt-2 text-center">
                * Checkout coming soon
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
