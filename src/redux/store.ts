import { configureStore } from "@reduxjs/toolkit";

import uiReducer from "./slices/uiSlice";

import { usersApi } from "./services/usersApi";

export const store = configureStore({
  reducer: {
    ui: uiReducer,

    [usersApi.reducerPath]: usersApi.reducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(usersApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;
