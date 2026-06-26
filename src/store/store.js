// src/store/store.js
import { configureStore } from '@reduxjs/toolkit';
import socialReducer from '../slices/socialslice.js';

const store = configureStore({
  reducer: {
    social: socialReducer,
  },
});

export default store;

