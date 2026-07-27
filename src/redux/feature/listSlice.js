import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    results: JSON.parse(localStorage.getItem('todos')) || [], 
    loading: false,
    error: null,
};

const listSlice = createSlice({
  name: "list",
  initialState,
  reducers: {
    setResults(state, action) {
      state.results.push(action.payload);
      localStorage.setItem('todos', JSON.stringify(state.results));

    },
     updateResult(state, action) {
      const { index, value } = action.payload;
      if (state.results[index] !== undefined) {
        state.results[index] = value;
        localStorage.setItem('todos', JSON.stringify(state.results));
      }
    },
    removeTodoFromeList(state, action) {
      state.results.splice(action.payload, 1);
      localStorage.setItem('todos', JSON.stringify(state.results));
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
