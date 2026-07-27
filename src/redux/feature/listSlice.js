import { createSlice } from "@reduxjs/toolkit";

const listSlice = createSlice({
  name: "list",
  initialState: {
    results: [],
    loading: false,
    error: null,
  },
  reducers: {
    setResults(state, action) {
      state.results.push(action.payload);
    },
     updateResult(state, action) {
      const { index, value } = action.payload;
      if (state.results[index] !== undefined) {
        state.results[index] = value;
      }
    },
    removeTodoFromeList(state, action) {
      state.results.splice(action.payload, 1);
    },
    setLoading(state) {
      state.loading = true;
      state.error = null;
    },
    setError(state, action) {
      state.error = action.payload;
      state.loading = false;
    },
  },
});

export const {
  setResults,
  setLoading,
  setError,
  removeTodoFromeList,
  updateResult,
} = listSlice.actions;

export default listSlice.reducer;
