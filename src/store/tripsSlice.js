import { createSlice, nanoid } from '@reduxjs/toolkit';
import { expenses, itinerary, trips } from '../data/mockData';

const tripsSlice = createSlice({
  name: 'trips',
  initialState: {
    items: trips,
    itinerary,
    expenses,
  },
  reducers: {
    addTrip: {
      reducer(state, action) {
        state.items.push(action.payload);
      },
      prepare(payload) {
        return {
          payload: {
            id: nanoid(),
            spent: 0,
            currency: 'INR',
            ...payload,
          },
        };
      },
    },
    addActivity: {
      reducer(state, action) {
        state.itinerary.push(action.payload);
      },
      prepare(payload) {
        return { payload: { id: nanoid(), ...payload } };
      },
    },
    deleteActivity(state, action) {
      state.itinerary = state.itinerary.filter((activity) => activity.id !== action.payload);
    },
    addExpense: {
      reducer(state, action) {
        state.expenses.push(action.payload);
      },
      prepare(payload) {
        return { payload: { id: nanoid(), ...payload } };
      },
    },
    deleteExpense(state, action) {
      state.expenses = state.expenses.filter((expense) => expense.id !== action.payload);
    },
  },
});

export const { addTrip, addActivity, deleteActivity, addExpense, deleteExpense } = tripsSlice.actions;
export default tripsSlice.reducer;
