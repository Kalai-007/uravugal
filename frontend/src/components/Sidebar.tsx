/**
 * Sidebar Component
 * Mobile navigation sidebar
 */

import React from 'react';
import { useTranslation } from 'react-i18next';
import { useAppDispatch, useAppSelector } from '@hooks/useCustom';
import { setSidebarOpen } from '@store/uiSlice';
import { X, Home, Grid, ShoppingCart, Inbox, Settings } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Sidebar: React.FC = () => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const isOpen = useAppSelector((state) => state.ui.sidebarOpen);

  if (!isOpen) return null;

  const menuItems = [
    { label: t('common.home'), icon: Home, path: '/' },
    { label: t('common.categories'), icon: Grid, path: '/categories' },
    { label: t('common.cart'), icon: ShoppingCart, path: '/cart' },
    { label: t('common.orders'), icon: Inbox, path: '/orders' },
    { label: t('common.settings'), icon: Settings, path: '/settings' },
  ];

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-40"
        onClick={() => dispatch(setSidebarOpen(false))}
      />

      {/* Sidebar */}
      <div className="fixed left-0 top-0 bottom-0 w-64 bg-white shadow-lg z-50 overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h2 className="font-bold text-xl text-primary-600">
            {t('common.appName')}
          </h2>
          <button
            onClick={() => dispatch(setSidebarOpen(false))}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            <X size={24} />
          </button>
        </div>

        {/* Menu Items */}
        <nav className="py-4">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => dispatch(setSidebarOpen(false))}
                className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100 transition-colors"
              >
                <Icon size={20} className="text-primary-600" />
                <span className="font-medium text-gray-700">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </>
  );
};

export default Sidebar;
