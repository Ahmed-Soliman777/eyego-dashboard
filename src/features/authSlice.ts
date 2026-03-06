import { AuthState, User, AuthResponse } from '@/utils/types';
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { loginApi } from '../lib/auth';

const loadStateFromLocalStorage = (): ExtendedAuthState => {
    // check if window is defined to aviod localStorage error
    if (typeof window !== 'undefined') {
        const token = localStorage.getItem('token');
        const userStr = localStorage.getItem('user');
        if (token && userStr) {
            return {
                user: JSON.parse(userStr),
                token,
                isAuthenticated: true,
                loading: false,
                error: null,
            };
        }
    }
    return { user: null, token: null, isAuthenticated: false, loading: false, error: null };
};

export interface ExtendedAuthState extends AuthState {
    loading: boolean;
    error: string | null;
}

const initialState: ExtendedAuthState = loadStateFromLocalStorage();

export const loginUser = createAsyncThunk<
    AuthResponse,
    { email: string; password: string }
>('auth/loginUser', async (credentials, thunkAPI) => {
    try {
        const response = await loginApi(credentials.email, credentials.password);
        localStorage.setItem('token', response.token);
        localStorage.setItem('user', JSON.stringify(response.user));
        return response;
    } catch (err: unknown) {
        return thunkAPI.rejectWithValue((err as Error).message);
    }
});

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setCredentials: (
            state,
            action: PayloadAction<{ user: User; token: string }>
        ) => {
            state.user = action.payload.user;
            state.token = action.payload.token;
            state.isAuthenticated = true;
            localStorage.setItem('token', action.payload.token);
            localStorage.setItem('user', JSON.stringify(action.payload.user));
        },
        logout: (state) => {
            state.user = null;
            state.token = null;
            state.isAuthenticated = false;
            state.error = null;
            localStorage.removeItem('token');
            localStorage.removeItem('user');
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(loginUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.loading = false;
                state.isAuthenticated = true;
                state.user = action.payload.user;
                state.token = action.payload.token;
                state.error = null;
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            });
    },
});

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;
