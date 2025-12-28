/**
 * ProductDetails Page
 * Shows detailed information about a single product
 */

import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAppDispatch, useAppSelector } from '@hooks/useCustom';
import { addToCart, removeFromCart } from '@store/cartSlice';
import { fetchProductById } from '@store/productsSlice';
import { Product } from '@types/index';
import { ShoppingCart, Trash2, Star, ArrowLeft } from 'lucide-react';

export const ProductDetails: React.FC = () => {
  const { t } = useTranslation();
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const cartItems = useAppSelector((state) => state.cart.items);

  const isInCart = product ? cartItems.some((item) => item.id === product.id) : false;

  useEffect(() => {
    if (!id) return;

    const loadProduct = async () => {
      try {
        setLoading(true);
        setError(null);
        // Try to get from store first
        const allProducts = useAppSelector((state) => state.products.items);
        const foundProduct = allProducts.find((p) => p.id === id);
        if (foundProduct) {
          setProduct(foundProduct);
        } else {
          // Fetch from API
          dispatch(fetchProductById(id) as any);
        }
      } catch (err) {
        setError(t('errors.genericError'));
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [id, dispatch, t]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4">
          <div className="animate-pulse space-y-4">
            <div className="h-8 w-32 bg-gray-200 rounded"></div>
            <div className="aspect-square bg-gray-200 rounded-lg"></div>
            <div className="h-10 w-full bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            {t('errors.notFound')}
          </h1>
          <button
            onClick={() => navigate('/')}
            className="px-6 py-2 bg-primary-500 text-white rounded-lg font-semibold hover:bg-primary-600"
          >
            {t('common.home')}
          </button>
        </div>
      </div>
    );
  }

  const discountPercent = product.discount
    ? Math.round((product.discount / product.originalPrice!) * 100)
    : 0;

  const handleAddToCart = () => {
    dispatch(addToCart(product));
  };

  const handleRemoveFromCart = () => {
    dispatch(removeFromCart(product.id));
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 md:py-12">
      <div className="max-w-4xl mx-auto px-4">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-primary-600 font-semibold mb-8 hover:gap-3 transition-all"
        >
          <ArrowLeft size={20} /> {t('common.back')}
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Product Image */}
          <div className="flex-shrink-0">
            <div className="relative aspect-square bg-gray-100 rounded-xl overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {!product.inStock && (
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                  <span className="bg-red-500 text-white px-4 py-2 rounded font-semibold">
                    {t('product.outOfStock')}
                  </span>
                </div>
              )}
              {discountPercent > 0 && (
                <div className="absolute top-4 right-4 bg-primary-500 text-white px-3 py-1 rounded-lg font-bold">
                  {discountPercent}% OFF
                </div>
              )}
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            {/* Name */}
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-200">
              <div className="flex items-center gap-2">
                <Star
                  size={20}
                  className="text-yellow-400 fill-yellow-400"
                />
                <span className="font-semibold text-gray-900">
                  {product.rating}
                </span>
                <span className="text-gray-600">({product.reviews} reviews)</span>
              </div>
              <div
                className={`px-3 py-1 rounded-full font-semibold ${
                  product.inStock
                    ? 'bg-green-100 text-green-700'
                    : 'bg-red-100 text-red-700'
                }`}
              >
                {product.inStock ? t('product.inStock') : t('product.outOfStock')}
              </div>
            </div>

            {/* Description */}
            <p className="text-gray-600 text-lg mb-6">{product.description}</p>

            {/* Unit */}
            {product.unit && (
              <p className="text-gray-600 mb-6">
                <span className="font-semibold text-gray-900">Unit:</span>{' '}
                {product.unit}
              </p>
            )}

            {/* Pricing */}
            <div className="flex items-end gap-4 mb-8 pb-8 border-b border-gray-200">
              <div>
                <p className="text-gray-600 text-sm mb-2">{t('product.price')}</p>
                <p className="text-4xl font-bold text-primary-600">
                  ₹{product.price}
                </p>
              </div>
              {product.originalPrice && (
                <div>
                  <p className="text-gray-500 line-through text-lg">
                    ₹{product.originalPrice}
                  </p>
                  {product.discount && (
                    <p className="text-green-600 font-semibold">
                      {t('product.save')}: ₹{product.discount}
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Add to Cart Button */}
            <button
              onClick={isInCart ? handleRemoveFromCart : handleAddToCart}
              disabled={!product.inStock}
              className={`py-3 px-6 rounded-lg font-semibold text-lg transition-all duration-200 flex items-center justify-center gap-3 ${
                isInCart
                  ? 'bg-red-100 text-red-600 hover:bg-red-200'
                  : product.inStock
                  ? 'bg-primary-500 text-white hover:bg-primary-600'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
            >
              {isInCart ? (
                <>
                  <Trash2 size={24} /> {t('common.removeFromCart')}
                </>
              ) : (
                <>
                  <ShoppingCart size={24} /> {t('common.addToCart')}
                </>
              )}
            </button>

            {/* Additional Info */}
            <div className="mt-8 space-y-3 text-sm text-gray-600">
              <p>✓ Fresh & Quality Guaranteed</p>
              <p>✓ Express Delivery Available</p>
              <p>✓ Easy Returns & Refunds</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
