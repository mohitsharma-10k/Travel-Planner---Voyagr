import { createSlice } from '@reduxjs/toolkit';
import { destinations } from '../data/mockData';

const initialState = {
  items: destinations,
  query: '',
  region: 'All',
  style: 'All',
  vibe: 'All',
  sort: 'rating',
};

const destinationsSlice = createSlice({
  name: 'destinations',
  initialState,
  reducers: {
    setQuery(state, action) {
      state.query = action.payload;
    },
    setRegion(state, action) {
      state.region = action.payload;
    },
    setStyle(state, action) {
      state.style = action.payload;
    },
    setVibe(state, action) {
      state.vibe = action.payload;
    },
    setSort(state, action) {
      state.sort = action.payload;
    },
  },
});

export const { setQuery, setRegion, setStyle, setVibe, setSort } = destinationsSlice.actions;
export default destinationsSlice.reducer;
