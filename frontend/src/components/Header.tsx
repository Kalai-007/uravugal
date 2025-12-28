/**
 * Header Component
 * Navigation, search, language toggle, and cart indicator
 */

import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useAppDispatch, useAppSelector, useDebounce } from '@hooks/useCustom';
import { setLanguage } from '@store/localeSlice';
import { setFilter } from '@store/productsSlice';
import { setSidebarOpen } from '@store/uiSlice';
import { logoutUser } from '@store/authSlice';
import { Link, useNavigate } from 'react-router-dom';
import {
  ShoppingCart,
  Search,
  Menu,
  X,
  Heart,
  Globe,
  LogOut,
  User,
} from 'lucide-react';

export const Header: React.FC = () => {
  const { t, i18n } = useTranslation();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [profileOpen, setProfileOpen] = useState(false);
  const cartItems = useAppSelector((state) => state.cart.totalQuantity);
  const currentLanguage = useAppSelector((state) => state.locale.language);
  const { user, isAuthenticated } = useAppSelector((state) => state.auth);

  const handleLanguageToggle = () => {
    const newLanguage = currentLanguage === 'en' ? 'ta' : 'en';
    dispatch(setLanguage(newLanguage));
    i18n.changeLanguage(newLanguage);
    localStorage.setItem('language', newLanguage);
  };

  const handleSearch = (value: string) => {
    if (value.trim()) {
      dispatch(setFilter({ searchQuery: value }));
    } else {
      dispatch(setFilter({ searchQuery: undefined }));
    }
  };

  const [_, setDebounceValue] = useDebounce(handleSearch, 300);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchValue(value);
    setDebounceValue(value);
  };

  const handleLogout = () => {
    dispatch(logoutUser() as any);
    setProfileOpen(false);
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-soft">
      <div className="max-w-7xl mx-auto">
        {/* Main Header */}
        <div className="flex items-center justify-between px-4 py-4 md:py-3">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 flex-shrink-0"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-primary-400 to-primary-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">உ</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="font-bold text-xl text-primary-600">
                {t('common.appName')}
              </h1>
              <p className="text-xs text-gray-600 font-medium">
                {t('common.appTagline')}
              </p>
            </div>
          </Link>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex flex-1 mx-6">
            <div className="w-full relative">
              <input
                type="text"
                placeholder={t('common.search')}
                value={searchValue}
                onChange={handleSearchChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
              />
              <Search
                size={20}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2 md:gap-4">
            {/* Search Icon - Mobile */}
            <button
              className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
              onClick={() => setSearchOpen(!searchOpen)}
            >
              {searchOpen ? (
                <X size={24} className="text-gray-700" />
              ) : (
                <Search size={24} className="text-gray-700" />
              )}
            </button>

            {/* Language Toggle */}
            <button
              onClick={handleLanguageToggle}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex items-center gap-1 text-sm font-medium text-gray-700"
            >
              <Globe size={20} />
              <span className="hidden sm:inline">{currentLanguage.toUpperCase()}</span>
            </button>

            {/* Wishlist */}
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors relative">
              <Heart size={24} className="text-gray-700" />
            </button>

            {/* Cart */}
            <Link
              to="/cart"
              className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ShoppingCart size={24} className="text-gray-700" />
              {cartItems > 0 && (
                <span className="absolute top-1 right-1 bg-primary-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {cartItems}
                </span>
              )}
            </Link>

            {/* Auth Actions */}
            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <div className="w-8 h-8 rounded-full bg-primary-500 flex items-center justify-center text-white font-bold text-sm">
                    {user?.name?.charAt(0).toUpperCase() || 'U'}
                  </div>
                </button>

                {/* Profile Dropdown */}
                {profileOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden z-50">
                    <div className="px-4 py-3 border-b border-gray-200">
                      <p className="text-sm font-semibold text-gray-900">{user?.name}</p>
                      <p className="text-xs text-gray-600">{user?.email}</p>
                    </div>
                    <button
                      onClick={handleLogout}
                      className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2 font-medium"
                    >
                      <LogOut size={16} />
                      {t('auth.logout') || 'Logout'}
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex gap-2">
                <Link
                  to="/login"
                  className="hidden sm:inline px-3 py-2 text-sm font-medium text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                >
                  {t('auth.login') || 'Login'}
                </Link>
                <Link
                  to="/signup"
                  className="hidden sm:inline px-3 py-2 text-sm font-medium bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
                >
                  {t('auth.signup') || 'Sign Up'}
                </Link>
              </div>
            )}

            {/* Menu */}
            <button
              className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
              onClick={() => dispatch(setSidebarOpen(true))}
            >
              <Menu size={24} className="text-gray-700" />
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        {searchOpen && (
          <div className="md:hidden px-4 pb-4">
            <div className="relative">
              <input
                type="text"
                placeholder={t('common.search')}
                value={searchValue}
                onChange={handleSearchChange}
                autoFocus
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-500"
              />
              <Search
                size={20}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
