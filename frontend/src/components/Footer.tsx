/**
 * Footer Component
 * Application footer with links and information
 */

import React from 'react';
import { useTranslation } from 'react-i18next';
import { Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-primary-400 to-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">உ</span>
              </div>
              <h3 className="font-bold text-lg text-primary-600">
                {t('common.appName')}
              </h3>
            </div>
            <p className="text-sm text-gray-600 mb-4">
              {t('common.appTagline')} - {t('footer.about')}
            </p>
            <p className="text-xs text-gray-500 flex items-center gap-1">
              Made with <Heart size={14} className="text-red-500 fill-red-500" /> for the community
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">
              {t('footer.quickLinks')}
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-sm text-gray-600 hover:text-primary-600">
                  {t('common.home')}
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-600 hover:text-primary-600">
                  {t('common.categories')}
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-600 hover:text-primary-600">
                  {t('common.cart')}
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-600 hover:text-primary-600">
                  {t('footer.contact')}
                </a>
              </li>
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Policies</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-sm text-gray-600 hover:text-primary-600">
                  {t('footer.privacy')}
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-600 hover:text-primary-600">
                  {t('footer.terms')}
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-600 hover:text-primary-600">
                  {t('footer.about')}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">
              {t('footer.contact')}
            </h4>
            <p className="text-sm text-gray-600 mb-2">
              📧 info.uravugal@gmail.com
            </p>
            <p className="text-sm text-gray-600 mb-4">
              📞 +91 8807 030 167
            </p>
            <div className="flex gap-3">
              <a href="#" className="text-primary-600 hover:text-primary-700">
                Facebook
              </a>
              <a href="#" className="text-primary-600 hover:text-primary-700">
                Twitter
              </a>
              <a href="#" className="text-primary-600 hover:text-primary-700">
                Instagram
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-200 pt-8 text-center text-sm text-gray-600">
          <p>{t('footer.copyright')}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
