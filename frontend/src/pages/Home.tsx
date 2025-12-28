/**
 * Home Page
 * Displays featured products and categories
 */

import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useAppDispatch, useAppSelector } from '@hooks/useCustom';
import { fetchProducts, fetchCategories } from '@store/productsSlice';
import { ProductCard, SearchAndFilter } from '@components/index';
import { Link } from 'react-router-dom';
import { ChevronRight, Leaf } from 'lucide-react';

export const Home: React.FC = () => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const filteredProducts = useAppSelector((state) => state.products.filteredItems);
  const categories = useAppSelector((state) => state.products.categories);
  const loading = useAppSelector((state) => state.products.loading);
  const viewMode = useAppSelector((state) => state.ui.viewMode);
  const cartItems = useAppSelector((state) => state.cart.items);

  useEffect(() => {
    dispatch(fetchProducts() as any);
    dispatch(fetchCategories() as any);
  }, [dispatch]);

  const displayProducts = filteredProducts.length > 0 ? filteredProducts : [];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Banner */}
      <section className="bg-gradient-to-r from-primary-500 via-primary-400 to-green-400 text-white py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-4">
                <Leaf size={32} />
                <h1 className="text-4xl md:text-5xl font-bold">
                  {t('home.title')}
                </h1>
              </div>
              <p className="text-lg md:text-xl mb-6 text-primary-50">
                {t('home.subtitle')}
              </p>
              <button className="px-8 py-3 bg-white text-primary-600 rounded-lg font-semibold hover:bg-primary-50 transition-colors">
                {t('common.shop')} Now
              </button>
            </div>
            <div className="flex-1 hidden md:block">
              <div className="text-center">
                <div className="inline-block text-6xl">🥬</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Categories Section */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 flex items-center gap-2">
              <Leaf size={28} className="text-primary-500" />
              {t('categories.title')}
            </h2>
            <Link
              to="/categories"
              className="text-primary-600 font-semibold flex items-center gap-2 hover:gap-3 transition-all"
            >
              {t('common.viewAll')} <ChevronRight size={20} />
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className="aspect-square bg-gray-200 rounded-lg animate-pulse"
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {categories.slice(0, 6).map((category) => (
                <Link
                  key={category.id}
                  to={`/categories?category=${category.id}`}
                  className="flex flex-col items-center p-4 bg-white rounded-xl shadow-soft hover:shadow-soft-md transition-all duration-300 group"
                >
                  <div className="w-16 h-16 md:w-20 md:h-20 mb-3 overflow-hidden rounded-lg bg-gray-100 group-hover:scale-105 transition-transform duration-300">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="text-sm font-semibold text-center text-gray-900 line-clamp-2">
                    {category.name}
                  </p>
                </Link>
              ))}
            </div>
          )}
        </section>

        {/* Search and Filter */}
        <SearchAndFilter />

        {/* Products Section */}
        <section>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            {t('home.allProducts')}
          </h2>

          {loading ? (
            <div className={`grid gap-6 ${
              viewMode === 'grid'
                ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
                : 'grid-cols-1'
            }`}>
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="aspect-square bg-gray-200 rounded-xl animate-pulse"
                />
              ))}
            </div>
          ) : displayProducts.length > 0 ? (
            <div
              className={`grid gap-6 ${
                viewMode === 'grid'
                  ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
                  : 'grid-cols-1'
              }`}
            >
              {displayProducts.map((product) => {
                const isInCart = cartItems.some((item) => item.id === product.id);
                return (
                  <ProductCard
                    key={product.id}
                    product={product}
                    viewMode={viewMode}
                    isInCart={isInCart}
                  />
                );
              })}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">{t('common.noResults')}</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Home;
