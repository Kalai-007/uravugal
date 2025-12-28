/**
 * Product Service API Layer
 * Handles all product-related API calls and data fetching
 * Architectural decision: Separated service layer for easier testing and mock API switching
 */

import axios from 'axios';
import { Product, Category, APIResponse } from '@types/index';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

export const productService = {
  /**
   * Fetch all products from backend
   * @returns Promise<Product[]>
   */
  async getProducts(): Promise<Product[]> {
    try {
      const response = await apiClient.get<APIResponse<Product[]>>('/products');
      return response.data.data || [];
    } catch (error) {
      console.error('Failed to fetch products:', error);
      throw error;
    }
  },

  /**
   * Fetch single product by ID
   * @param id - Product ID
   * @returns Promise<Product>
   */
  async getProductById(id: string): Promise<Product> {
    try {
      const response = await apiClient.get<APIResponse<Product>>(`/products/${id}`);
      return response.data.data || ({} as Product);
    } catch (error) {
      console.error(`Failed to fetch product ${id}:`, error);
      throw error;
    }
  },

  /**
   * Fetch all product categories
   * @returns Promise<Category[]>
   */
  async getCategories(): Promise<Category[]> {
    try {
      const response = await apiClient.get<APIResponse<Category[]>>('/categories');
      return response.data.data || [];
    } catch (error) {
      console.error('Failed to fetch categories:', error);
      throw error;
    }
  },

  /**
   * Search products by query
   * @param query - Search query string
   * @returns Promise<Product[]>
   */
  async searchProducts(query: string): Promise<Product[]> {
    try {
      const response = await apiClient.get<APIResponse<Product[]>>('/products/search', {
        params: { q: query },
      });
      return response.data.data || [];
    } catch (error) {
      console.error('Failed to search products:', error);
      throw error;
    }
  },

  /**
   * Get products by category
   * @param categoryId - Category ID
   * @returns Promise<Product[]>
   */
  async getProductsByCategory(categoryId: string): Promise<Product[]> {
    try {
      const response = await apiClient.get<APIResponse<Product[]>>(
        `/products/category/${categoryId}`
      );
      return response.data.data || [];
    } catch (error) {
      console.error(`Failed to fetch products for category ${categoryId}:`, error);
      throw error;
    }
  },
};

export default productService;
