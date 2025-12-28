/**
 * Redux Cart Slice
 * Manages shopping cart state including items, quantities, and totals
 * Architectural decision: Cart persists using Redux state + localStorage for refresh handling
 */

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { CartState, CartItem, Product } from '@types/index';

const initialState: CartState = {
  items: [],
  totalPrice: 0,
  totalQuantity: 0,
};

const calculateTotals = (items: CartItem[]) => {
  const totalPrice = items.reduce(
    (sum, item) => sum + item.price * (item.cartQuantity || 1),
    0
  );
  const totalQuantity = items.reduce(
    (sum, item) => sum + (item.cartQuantity || 1),
    0
  );
  return { totalPrice, totalQuantity };
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    // Add item to cart
    addToCart: (state, action: PayloadAction<Product>) => {
      const existingItem = state.items.find(
        (item) => item.id === action.payload.id
      );

      if (existingItem) {
        // Increase quantity if item already in cart
        existingItem.cartQuantity = (existingItem.cartQuantity || 1) + 1;
      } else {
        // Add new item to cart
        const cartItem: CartItem = {
          ...action.payload,
          cartQuantity: 1,
        };
        state.items.push(cartItem);
      }

      const { totalPrice, totalQuantity } = calculateTotals(state.items);
      state.totalPrice = totalPrice;
      state.totalQuantity = totalQuantity;
    },

    // Remove item from cart
    removeFromCart: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
      const { totalPrice, totalQuantity } = calculateTotals(state.items);
      state.totalPrice = totalPrice;
      state.totalQuantity = totalQuantity;
    },

    // Update item quantity
    updateCartItemQuantity: (
      state,
      action: PayloadAction<{ id: string; quantity: number }>
    ) => {
      const item = state.items.find((item) => item.id === action.payload.id);
      if (item) {
        if (action.payload.quantity <= 0) {
          state.items = state.items.filter((item) => item.id !== action.payload.id);
        } else {
          item.cartQuantity = action.payload.quantity;
        }
      }
      const { totalPrice, totalQuantity } = calculateTotals(state.items);
      state.totalPrice = totalPrice;
      state.totalQuantity = totalQuantity;
    },

    // Clear entire cart
    clearCart: (state) => {
      state.items = [];
      state.totalPrice = 0;
      state.totalQuantity = 0;
    },

    // Initialize cart from localStorage
    initializeCart: (state, action: PayloadAction<CartState>) => {
      state.items = action.payload.items;
      state.totalPrice = action.payload.totalPrice;
      state.totalQuantity = action.payload.totalQuantity;
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  updateCartItemQuantity,
  clearCart,
  initializeCart,
} = cartSlice.actions;
export default cartSlice.reducer;
