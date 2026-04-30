import { configureStore } from '@reduxjs/toolkit';
import destinationsReducer from './destinationsSlice';
import tripsReducer from './tripsSlice';
import uiReducer from './uiSlice';

export const store = configureStore({
  reducer: {
    destinations: destinationsReducer,
    trips: tripsReducer,
    ui: uiReducer,
  },
});
