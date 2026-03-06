import { ChartState } from '@/utils/types';
import { createSlice } from '@reduxjs/toolkit';

const initialState: ChartState = {
    salesData: [
        { name: 'Jan', sales: 4000, target: 2400 },
        { name: 'Feb', sales: 3000, target: 1398 },
        { name: 'Mar', sales: 2000, target: 9800 },
        { name: 'Apr', sales: 2780, target: 3908 },
        { name: 'May', sales: 1890, target: 4800 },
        { name: 'Jun', sales: 2390, target: 3800 },
        { name: 'Jul', sales: 3490, target: 4300 },
    ],
    revenueData: [
        { name: 'Mon', revenue: 1200 },
        { name: 'Tue', revenue: 2100 },
        { name: 'Wed', revenue: 800 },
        { name: 'Thu', revenue: 1600 },
        { name: 'Fri', revenue: 2500 },
        { name: 'Sat', revenue: 3200 },
        { name: 'Sun', revenue: 2800 },
    ],
    loading: false,
};

const chartSlice = createSlice({
    name: 'chart',
    initialState,
    reducers: {
        setLoading: (state, action) => {
            state.loading = action.payload;
        },
    },
});

export const { setLoading } = chartSlice.actions;

export default chartSlice.reducer;
