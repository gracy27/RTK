import { configureStore } from "@reduxjs/toolkit";

import { userApi } from "./src/features/usersApi";
// Adding the api middleware enables caching, invalidation, polling,
// and other useful features of `rtk-query`
export const store = configureStore({
  reducer: {
    [userApi.reducerPath]: userApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(userApi.middleware),
});