import { configureStore } from '@reduxjs/toolkit';
import authSlice from './slices/authSlice';
import startupSlice from './slices/startupSlice';
import uiSlice from './slices/uiSlice';

const store = configureStore({
  reducer: {
    auth: authSlice,
    startup: startupSlice,
    ui: uiSlice,
  },
});

export default store;
