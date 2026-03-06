import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/authSlice';
import tableReducer from '../features/tableSlice';
import uiReducer from '../features/uiSlice';
import chartReducer from '../features/chartSlice';

export const store = configureStore({
    reducer: {
        auth: authReducer,
        table: tableReducer,
        ui: uiReducer,
        chart: chartReducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
