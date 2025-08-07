import { configureStore } from "@reduxjs/toolkit";
import countReducer from "@/redux/slice/countSlice";
import blogSlice from "@/redux/slice/blogSlice";

export const store = configureStore({
  reducer: {
    count: countReducer,
    blog: blogSlice,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
