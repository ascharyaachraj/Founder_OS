import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  currentStartup: null,
  startups: [],
  isLoading: false,
  error: null,
};

const startupSlice = createSlice({
  name: 'startup',
  initialState,
  reducers: {
    setCurrentStartup: (state, action) => {
      state.currentStartup = action.payload;
    },
    setStartups: (state, action) => {
      state.startups = action.payload;
    },
    addStartup: (state, action) => {
      state.startups.push(action.payload);
      state.currentStartup = action.payload;
    },
    setLoading: (state, action) => {
      state.isLoading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
  },
});

export const { setCurrentStartup, setStartups, addStartup, setLoading, setError } = startupSlice.actions;
export default startupSlice.reducer;
