import { configureStore } from "@reduxjs/toolkit";
import reducer from "./reducer";

export const reduxStore = configureStore({
  reducer: {
    user: reducer,
  }
})

export type AppDispatch = typeof reduxStore.dispatch;
export type RootState = ReturnType<typeof reduxStore.getState>;