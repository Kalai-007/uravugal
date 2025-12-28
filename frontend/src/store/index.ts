/**
 * Redux Store Configuration
 * Combines all slices and configures Redux with Redux Toolkit
 */

import { configureStore } from '@reduxjs/toolkit';
import productsReducer from './productsSlice';
import cartReducer from './cartSlice';
import uiReducer from './uiSlice';
import localeReducer from './localeSlice';
import authReducer from './authSlice';

export const store = configureStore({
  reducer: {
    products: productsReducer,
    cart: cartReducer,
    ui: uiReducer,
    locale: localeReducer,
    auth: authReducer,
  },
});

// Export types for use in components
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
