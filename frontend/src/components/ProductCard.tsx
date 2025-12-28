/**
 * ProductCard Component
 * Displays individual product in grid or list view
 * Includes add to cart, rating, price display with responsive design
 */

import React from 'react';
import { useTranslation } from 'react-i18next';
import { useAppDispatch } from '@hooks/useCustom';
import { addToCart, removeFromCart } from '@store/cartSlice';
import { Product } from '@types/index';
import { ShoppingCart, Trash2, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ProductCardProps {
  product: Product;
  viewMode?: 'grid' | 'list';
  isInCart?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  viewMode = 'grid',
  isInCart = false,
}) => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    dispatch(addToCart(product));
  };

  const handleRemoveFromCart = (e: React.MouseEvent) => {
    e.preventDefault();
    dispatch(removeFromCart(product.id));
  };

  const discountPercent = product.discount
    ? Math.round((product.discount / product.originalPrice!) * 100)
    : 0;

  if (viewMode === 'list') {
    return (
      <Link
        to={`/product/${product.id}`}
        className="flex items-center gap-4 p-4 bg-white rounded-lg shadow-soft hover:shadow-soft-md transition-shadow duration-300"
      >
        <div className="flex-shrink-0 w-24 h-24 overflow-hidden rounded-lg bg-gray-100">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex-grow min-w-0">
          <h3 className="font-semibold text-gray-900 truncate">{product.name}</h3>
          <p className="text-sm text-gray-600 line-clamp-2 mt-1">
            {product.description}
          </p>
          <div className="flex items-center gap-2 mt-2">
            <div className="flex items-center gap-1">
              <Star size={16} className="text-yellow-400 fill-yellow-400" />
              <span className="text-sm font-medium">{product.rating}</span>
              <span className="text-xs text-gray-500">({product.reviews})</span>
            </div>
          </div>
        </div>
        <div className="flex-shrink-0 text-right">
          <div className="flex gap-2 items-center justify-end">
            {product.originalPrice && (
              <span className="text-sm text-gray-500 line-through">
                ₹{product.originalPrice}
              </span>
            )}
            <span className="text-xl font-bold text-primary-600">₹{product.price}</span>
            {discountPercent > 0 && (
              <span className="text-xs font-bold text-white bg-primary-500 px-2 py-1 rounded">
                {discountPercent}% OFF
              </span>
            )}
          </div>
          <button
            onClick={isInCart ? handleRemoveFromCart : handleAddToCart}
            disabled={!product.inStock}
            className={`mt-3 w-full px-4 py-2 rounded-lg font-medium transition-all duration-200 flex items-center justify-center gap-2 text-sm ${
              isInCart
                ? 'bg-red-100 text-red-600 hover:bg-red-200'
                : product.inStock
                ? 'bg-primary-500 text-white hover:bg-primary-600'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            {isInCart ? (
              <>
                <Trash2 size={16} /> {t('common.removeFromCart')}
              </>
            ) : (
              <>
                <ShoppingCart size={16} /> {t('common.addToCart')}
              </>
            )}
          </button>
        </div>
      </Link>
    );
  }

  // Grid view
  return (
    <Link
      to={`/product/${product.id}`}
      className="group flex flex-col bg-white rounded-xl shadow-soft hover:shadow-soft-md transition-all duration-300 overflow-hidden h-full"
    >
      {/* Image Container */}
      <div className="relative flex-shrink-0 w-full aspect-square bg-gray-100 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {!product.inStock && (
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
            <span className="bg-red-500 text-white px-3 py-1 rounded font-semibold">
              {t('product.outOfStock')}
            </span>
          </div>
        )}
        {discountPercent > 0 && (
          <div className="absolute top-3 right-3 bg-primary-500 text-white px-2 py-1 rounded-lg font-bold text-sm">
            {discountPercent}%
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="flex flex-col flex-grow p-4">
        <h3 className="font-semibold text-gray-900 line-clamp-2 text-sm">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1 mt-2">
          <Star size={14} className="text-yellow-400 fill-yellow-400" />
          <span className="text-xs font-medium text-gray-700">{product.rating}</span>
          <span className="text-xs text-gray-500">({product.reviews})</span>
        </div>

        {/* Unit */}
        {product.unit && (
          <p className="text-xs text-gray-500 mt-1">{product.unit}</p>
        )}

        {/* Pricing */}
        <div className="flex items-center gap-2 mt-auto pt-3 mb-3">
          <span className="text-lg font-bold text-primary-600">₹{product.price}</span>
          {product.originalPrice && (
            <span className="text-xs text-gray-500 line-through">
              ₹{product.originalPrice}
            </span>
          )}
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={isInCart ? handleRemoveFromCart : handleAddToCart}
          disabled={!product.inStock}
          className={`w-full py-2 px-3 rounded-lg font-medium text-sm transition-all duration-200 flex items-center justify-center gap-2 ${
            isInCart
              ? 'bg-red-100 text-red-600 hover:bg-red-200'
              : product.inStock
              ? 'bg-primary-500 text-white hover:bg-primary-600'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          {isInCart ? (
            <Trash2 size={16} />
          ) : (
            <ShoppingCart size={16} />
          )}
        </button>
      </div>
    </Link>
  );
};

export default ProductCard;
