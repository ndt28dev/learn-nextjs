import { createSlice, PayloadAction, createAsyncThunk } from "@reduxjs/toolkit";

type Blog = {
  id: number;
  title: string;
  author: string;
  content: string;
};

type BlogState = {
  blogs: Blog[];
  loading: boolean;
  error: string | null;
};

type CountState = {
  value: number;
};

const initialState: CountState = {
  value: 0,
};

const countSlice = createSlice({
  name: "count",
  initialState,
  reducers: {
    incremented: (state, action: PayloadAction<number>) => {
      state.value += action.payload;
    },
    decremented: (state, action: PayloadAction<number>) => {
      state.value -= action.payload;
    },
  },
});

export const { incremented, decremented } = countSlice.actions;

export default countSlice.reducer;
