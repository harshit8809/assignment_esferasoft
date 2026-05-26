import { configureStore } from '@reduxjs/toolkit';
import { appApis } from '../apis/appApi';
import toDoSlice from "./slices/toDoSlice"

export const store = configureStore({
    reducer: {
        todos: toDoSlice,
        [appApis.reducerPath]: appApis.reducer
    },

    middleware: getDefaultMiddleware =>
        getDefaultMiddleware().concat(appApis.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;