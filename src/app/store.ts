import {configureStore} from '@reduxjs/toolkit';
import workspaceReducer from '../features/workspace/workspaceSlice';
import { productsApi } from '../services/productsApi';

const store = configureStore({
  reducer: {
    workspace: workspaceReducer,
    [productsApi.reducerPath]: productsApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
  getDefaultMiddleware().concat(productsApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
