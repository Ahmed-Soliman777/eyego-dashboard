import { TableState, TableRowData, FetchTableParams } from '@/utils/types';
import { createSlice, PayloadAction, createAsyncThunk } from '@reduxjs/toolkit';

export const fetchTableData = createAsyncThunk(
    'table/fetchData',
    async (params: FetchTableParams) => {
        await new Promise((resolve) => setTimeout(resolve, 800));

        //dummy data
        const mockData: TableRowData[] = Array.from({ length: 55 }).map((_, i) => ({
            id: `usr_${i + 1}`,
            name: `User ${i + 1}`,
            email: `user${i + 1}@example.com`,
            role: i % 3 === 0 ? 'Admin' : 'User',
            status: i % 5 === 0 ? 'Inactive' : 'Active',
            createdAt: new Date(Date.now() - i * 86400000).toISOString().split('T')[0],
        }));

        let filteredData = [...mockData];

        if (params.search) {
            const query = params.search.toLowerCase();
            filteredData = filteredData.filter((item) =>
                String(item.name).toLowerCase().includes(query) ||
                String(item.email).toLowerCase().includes(query) ||
                String(item.role).toLowerCase().includes(query)
            );
        }

        if (params.sortBy) {
            const { sortBy, sortDir } = params;
            filteredData.sort((a, b) => {
                const aVal = String(a[sortBy]);
                const bVal = String(b[sortBy]);
                if (aVal < bVal) return sortDir === 'asc' ? -1 : 1;
                if (aVal > bVal) return sortDir === 'asc' ? 1 : -1;
                return 0;
            });
        }

        const total = filteredData.length;
        const start = (params.page - 1) * params.limit;
        const paginatedData = filteredData.slice(start, start + params.limit);

        return {
            data: paginatedData,
            total,
        };
    }
);

const initialState: TableState = {
    data: [],
    loading: false,
    filters: {},
    sort: {
        column: null,
        direction: 'asc',
    },
    pagination: {
        page: 1,
        limit: 10,
        total: 0,
    },
};

const tableSlice = createSlice({
    name: 'table',
    initialState,
    reducers: {
        setFilters: (state, action: PayloadAction<{ [key: string]: string }>) => {
            state.filters = action.payload;
            state.pagination.page = 1;
        },
        setSearchFilter: (state, action: PayloadAction<string>) => {
            state.filters['search'] = action.payload;
            state.pagination.page = 1;
        },
        setSort: (state, action: PayloadAction<string>) => {
            if (state.sort.column === action.payload) {
                state.sort.direction = state.sort.direction === 'asc' ? 'desc' : 'asc';
            } else {
                state.sort.column = action.payload;
                state.sort.direction = 'asc';
            }
        },
        setPagination: (
            state,
            action: PayloadAction<Partial<TableState['pagination']>>
        ) => {
            state.pagination = { ...state.pagination, ...action.payload };
        },
    },
    extraReducers: (builder) => {
        builder.addCase(fetchTableData.pending, (state) => {
            state.loading = true;
        });
        builder.addCase(fetchTableData.fulfilled, (state, action) => {
            state.loading = false;
            state.data = action.payload.data;
            state.pagination.total = action.payload.total;
        });
        builder.addCase(fetchTableData.rejected, (state) => {
            state.loading = false;
        });
    },
});

export const { setFilters, setSearchFilter, setSort, setPagination } = tableSlice.actions;

export default tableSlice.reducer;
