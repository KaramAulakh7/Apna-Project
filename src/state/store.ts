import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
import { GenericApi } from "./api";
import authSlice from "./slices/auth.slice";

const store = configureStore({
  reducer: {
    [GenericApi.reducerPath]: GenericApi.reducer,
    [authSlice.name]: authSlice.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(GenericApi.middleware),
  devTools: true,
});
// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
export type StoreModel = RootState;
export type AppDispatch = typeof store.dispatch;
setupListeners(store.dispatch);
export default store;