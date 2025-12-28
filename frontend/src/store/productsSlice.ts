/**
 * Redux Products Slice
 * Manages all product-related state including filtering, sorting, and loading states
 * Key architectural decision: Separates filtered items from all items for better UX responsiveness
 */

import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { ProductsState, Product, Category, FilterOptions } from '@types/index';
import { productService } from '@services/productService';

const initialState: ProductsState = {
  items: [],
  filteredItems: [],
  categories: [],
  filters: {},
  sortBy: 'name',
  loading: false,
  error: null,
};

// Async thunks for API calls
export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (_, { rejectWithValue }) => {
    try {
      const response = await productService.getProducts();
      return response;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchCategories = createAsyncThunk(
  'products/fetchCategories',
  async (_, { rejectWithValue }) => {
    try {
      const response = await productService.getCategories();
      return response;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchProductById = createAsyncThunk(
  'products/fetchProductById',
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await productService.getProductById(id);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

const applyFiltersAndSort = (
  items: Product[],
  filters: FilterOptions,
  sortBy: string
): Product[] => {
  let filtered = [...items];

  // Apply category filter
  if (filters.category) {
    filtered = filtered.filter((item) => item.category === filters.category);
  }

  // Apply search query filter
  if (filters.searchQuery) {
    const query = filters.searchQuery.toLowerCase();
    filtered = filtered.filter(
      (item) =>
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query)
    );
  }

  // Apply price range filter
  if (filters.minPrice !== undefined) {
    filtered = filtered.filter((item) => item.price >= filters.minPrice!);
  }
  if (filters.maxPrice !== undefined) {
    filtered = filtered.filter((item) => item.price <= filters.maxPrice!);
  }

  // Apply stock filter
  if (filters.inStock === true) {
    filtered = filtered.filter((item) => item.inStock);
  }

  // Apply sorting
  switch (sortBy) {
    case 'price-low':
      filtered.sort((a, b) => a.price - b.price);
      break;
    case 'price-high':
      filtered.sort((a, b) => b.price - a.price);
      break;
    case 'rating':
      filtered.sort((a, b) => b.rating - a.rating);
      break;
    case 'name':
      filtered.sort((a, b) => a.name.localeCompare(b.name));
      break;
    default:
      filtered.sort((a, b) => a.name.localeCompare(b.name));
  }

  return filtered;
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setFilter: (state, action: PayloadAction<Partial<FilterOptions>>) => {
      state.filters = { ...state.filters, ...action.payload };
      state.filteredItems = applyFiltersAndSort(
        state.items,
        state.filters,
        state.sortBy
      );
    },
    setSortBy: (
      state,
      action: PayloadAction<'name' | 'price-low' | 'price-high' | 'rating' | 'newest'>
    ) => {
      state.sortBy = action.payload;
      state.filteredItems = applyFiltersAndSort(
        state.items,
        state.filters,
        state.sortBy
      );
    },
    clearFilters: (state) => {
      state.filters = {};
      state.filteredItems = applyFiltersAndSort(
        state.items,
        {},
        state.sortBy
      );
    },
    resetError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch products
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
        state.filteredItems = applyFiltersAndSort(
          action.payload,
          state.filters,
          state.sortBy
        );
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Fetch categories
      .addCase(fetchCategories.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.loading = false;
        state.categories = action.payload;
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { setFilter, setSortBy, clearFilters, resetError } =
  productsSlice.actions;
export default productsSlice.reducer;
