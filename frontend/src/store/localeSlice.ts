/**
 * Redux Locale Slice
 * Manages localization state for language preferences
 * Architectural decision: Language preference persists in localStorage
 */

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { LocaleState } from '@types/index';

const initialState: LocaleState = {
  language: 'en',
  direction: 'ltr',
};

const localeSlice = createSlice({
  name: 'locale',
  initialState,
  reducers: {
    setLanguage: (state, action: PayloadAction<'en' | 'ta'>) => {
      state.language = action.payload;
      state.direction = 'ltr'; // Always keep LTR direction
    },
    toggleLanguage: (state) => {
      state.language = state.language === 'en' ? 'ta' : 'en';
      state.direction = 'ltr'; // Always keep LTR direction
    },
  },
});

export const { setLanguage, toggleLanguage } = localeSlice.actions;
export default localeSlice.reducer;
