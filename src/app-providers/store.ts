import { configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import { blogApi } from '@/shared/api/blogApi';
import blogReducer from '@/features/blog/blogSlice';

export const makeStore = () => {
  return configureStore({
    reducer: {
      [blogApi.reducerPath]: blogApi.reducer,
      blog: blogReducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(blogApi.middleware),
    devTools: process.env.NODE_ENV !== 'production',
  });
};

// Infer the type of makeStore
export type AppStore = ReturnType<typeof makeStore>;
// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];

// Create the store instance
const store = makeStore();

// Enable refetching on window focus/reconnect
setupListeners(store.dispatch);

export { store };
