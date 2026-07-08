import { createSlice } from "@reduxjs/toolkit";

export let countSlice = createSlice({
  name: "count",
  initialState: { count: 6 },
  reducers: {
    increment: (state, action) => {
      state.count += 1;
    },
    decrement: (state, action) => {
      state.count -= 1;
    }
  }
});

export const {increment, decrement} = countSlice.actions;
export default countSlice.reducer;
