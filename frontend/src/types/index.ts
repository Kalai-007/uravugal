/**
 * Core TypeScript interfaces for Uravugal application
 * Ensures type safety across the entire application
 */

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  rating: number;
  reviews: number;
  inStock: boolean;
  quantity?: number;
  unit?: string;
  discount?: number;
}

export interface Category {
  id: string;
  name: string;
  image: string;
  description: string;
}

export interface CartItem extends Product {
  cartQuantity: number;
}

export interface Cart {
  items: CartItem[];
  totalPrice: number;
  totalQuantity: number;
}

export interface FilterOptions {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
  searchQuery?: string;
}

export interface ProductsState {
  items: Product[];
  filteredItems: Product[];
  categories: Category[];
  filters: FilterOptions;
  sortBy: 'name' | 'price-low' | 'price-high' | 'rating' | 'newest';
  loading: boolean;
  error: string | null;
}

export interface CartState {
  items: CartItem[];
  totalPrice: number;
  totalQuantity: number;
}

export interface UIState {
  sidebarOpen: boolean;
  modalOpen: boolean;
  modalContent: string | null;
  viewMode: 'grid' | 'list';
  theme: 'light' | 'dark';
}

export interface LocaleState {
  language: 'en' | 'ta';
  direction: 'ltr' | 'rtl';
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export interface PaginationParams {
  page: number;
  limit: number;
}

export interface APIResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}
