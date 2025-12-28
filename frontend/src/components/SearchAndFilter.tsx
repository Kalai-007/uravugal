/**
 * SearchAndFilter Component
 * Handles product search, filtering, and sorting
 */

import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useAppDispatch, useAppSelector } from '@hooks/useCustom';
import { setFilter, setSortBy } from '@store/productsSlice';
import { setViewMode } from '@store/uiSlice';
import { ChevronDown, List, Grid3x3 } from 'lucide-react';

export const SearchAndFilter: React.FC = () => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const [showFilters, setShowFilters] = useState(false);
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const categories = useAppSelector((state) => state.products.categories);
  const currentFilter = useAppSelector((state) => state.products.filters);
  const sortBy = useAppSelector((state) => state.products.sortBy);
  const viewMode = useAppSelector((state) => state.ui.viewMode);

  const handleCategoryChange = (categoryId: string) => {
    if (currentFilter.category === categoryId) {
      dispatch(setFilter({ category: undefined }));
    } else {
      dispatch(setFilter({ category: categoryId }));
    }
  };

  const handlePriceChange = (min: number, max: number) => {
    setPriceRange([min, max]);
    dispatch(setFilter({ minPrice: min, maxPrice: max }));
  };

  const handleStockFilter = () => {
    dispatch(
      setFilter({
        inStock: !currentFilter.inStock,
      })
    );
  };

  const handleSortChange = (
    sortOption: 'name' | 'price-low' | 'price-high' | 'rating' | 'newest'
  ) => {
    dispatch(setSortBy(sortOption));
  };

  return (
    <div className="bg-white rounded-lg shadow-soft p-4 md:p-6 mb-6">
      {/* Top Bar */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        {/* View Mode Toggle */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => dispatch(setViewMode('grid'))}
            className={`p-2 rounded-lg transition-colors ${
              viewMode === 'grid'
                ? 'bg-primary-100 text-primary-600'
                : 'bg-gray-100 text-gray-600'
            }`}
            title="Grid View"
          >
            <Grid3x3 size={20} />
          </button>
          <button
            onClick={() => dispatch(setViewMode('list'))}
            className={`p-2 rounded-lg transition-colors ${
              viewMode === 'list'
                ? 'bg-primary-100 text-primary-600'
                : 'bg-gray-100 text-gray-600'
            }`}
            title="List View"
          >
            <List size={20} />
          </button>
        </div>

        {/* Sort Dropdown */}
        <div className="relative">
          <select
            value={sortBy}
            onChange={(e) =>
              handleSortChange(
                e.target.value as 'name' | 'price-low' | 'price-high' | 'rating' | 'newest'
              )
            }
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-500 appearance-none bg-white cursor-pointer"
          >
            <option value="name">{t('filters.relevance')}</option>
            <option value="price-low">{t('filters.priceLow')}</option>
            <option value="price-high">{t('filters.priceHigh')}</option>
            <option value="rating">{t('filters.bestRated')}</option>
            <option value="newest">{t('filters.newest')}</option>
          </select>
          <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-600" />
        </div>

        {/* Filter Toggle */}
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="px-4 py-2 bg-primary-100 text-primary-600 rounded-lg font-medium hover:bg-primary-200 transition-colors"
        >
          {t('common.filter')}
        </button>
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <div className="mt-6 pt-6 border-t border-gray-200 grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Categories */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">
              {t('common.categories')}
            </h3>
            <div className="space-y-2">
              {categories.map((category) => (
                <label key={category.id} className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={currentFilter.category === category.id}
                    onChange={() => handleCategoryChange(category.id)}
                    className="w-4 h-4 rounded accent-primary-500 cursor-pointer"
                  />
                  <span className="text-sm text-gray-700">{category.name}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">
              {t('filters.priceRange')}
            </h3>
            <div className="space-y-4">
              <div>
                <label className="text-sm text-gray-600 mb-2 block">
                  {t('filters.minPrice')}: ₹{priceRange[0]}
                </label>
                <input
                  type="range"
                  min="0"
                  max="1000"
                  value={priceRange[0]}
                  onChange={(e) =>
                    handlePriceChange(
                      parseInt(e.target.value),
                      priceRange[1]
                    )
                  }
                  className="w-full accent-primary-500"
                />
              </div>
              <div>
                <label className="text-sm text-gray-600 mb-2 block">
                  {t('filters.maxPrice')}: ₹{priceRange[1]}
                </label>
                <input
                  type="range"
                  min="0"
                  max="1000"
                  value={priceRange[1]}
                  onChange={(e) =>
                    handlePriceChange(
                      priceRange[0],
                      parseInt(e.target.value)
                    )
                  }
                  className="w-full accent-primary-500"
                />
              </div>
            </div>
          </div>

          {/* Stock Filter */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Availability</h3>
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={currentFilter.inStock || false}
                onChange={handleStockFilter}
                className="w-4 h-4 rounded accent-primary-500 cursor-pointer"
              />
              <span className="text-sm text-gray-700">
                {t('filters.inStock')}
              </span>
            </label>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchAndFilter;
