import { configureStore } from "@reduxjs/toolkit";
import { api } from "./api/api";
import EmailSlice from "./EmailSlice";

export const store = configureStore({
   reducer:{
      emailReducer: EmailSlice,
      [api.reducerPath]: api.reducer
   },
   middleware: getDefaultMiddleware=>getDefaultMiddleware().concat(api.middleware)
})
export type TypeState = ReturnType<typeof store.getState>
export type TypeDispatch = typeof store.dispatch