/**
 * Products Routes
 * API endpoints for products and categories
 */

import { Router, Request, Response } from 'express';
import { PRODUCTS, CATEGORIES } from '../data/mockData.js';
import { Product, Category, APIResponse } from '../types/index.js';

const router = Router();

/**
 * GET /api/products
 * Fetch all products
 */
router.get('/products', (req: Request, res: Response) => {
  try {
    const response: APIResponse<Product[]> = {
      success: true,
      data: PRODUCTS,
      message: 'Products fetched successfully',
    };
    res.json(response);
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch products',
    });
  }
});

/**
 * GET /api/products/:id
 * Fetch single product by ID
 */
router.get('/products/:id', (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const product = PRODUCTS.find((p) => p.id === id);

    if (!product) {
      res.status(404).json({
        success: false,
        error: 'Product not found',
      });
      return;
    }

    const response: APIResponse<Product> = {
      success: true,
      data: product,
      message: 'Product fetched successfully',
    };
    res.json(response);
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch product',
    });
  }
});

/**
 * GET /api/categories
 * Fetch all categories
 */
router.get('/categories', (req: Request, res: Response) => {
  try {
    const response: APIResponse<Category[]> = {
      success: true,
      data: CATEGORIES,
      message: 'Categories fetched successfully',
    };
    res.json(response);
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch categories',
    });
  }
});

/**
 * GET /api/products/category/:categoryId
 * Fetch products by category
 */
router.get('/products/category/:categoryId', (req: Request, res: Response) => {
  try {
    const { categoryId } = req.params;
    const categoryProducts = PRODUCTS.filter(
      (p) => p.category === categoryId
    );

    const response: APIResponse<Product[]> = {
      success: true,
      data: categoryProducts,
      message: 'Category products fetched successfully',
    };
    res.json(response);
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch category products',
    });
  }
});

/**
 * GET /api/products/search?q=query
 * Search products by query
 */
router.get('/search', (req: Request, res: Response) => {
  try {
    const { q } = req.query;

    if (!q || typeof q !== 'string') {
      res.status(400).json({
        success: false,
        error: 'Search query is required',
      });
      return;
    }

    const query = q.toLowerCase();
    const searchResults = PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query)
    );

    const response: APIResponse<Product[]> = {
      success: true,
      data: searchResults,
      message: 'Search results fetched successfully',
    };
    res.json(response);
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to search products',
    });
  }
});

export default router;
