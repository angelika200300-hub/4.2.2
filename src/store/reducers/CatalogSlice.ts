import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { getProducts } from '../../api/catalogApi';
import type { ProductProps, CatalogState } from '../../types';

const initialState: CatalogState = {
    data: [],
    isLoading: false,
    error: null,
};

export const fetchProducts = createAsyncThunk<
    ProductProps[],
    void,
    { rejectValue: string }
>('catalog/fetchProducts', async (_, { rejectWithValue }) => {
    try {
        return await getProducts();
    } catch (err) {
        return rejectWithValue(err instanceof Error ? err.message : 'Unknown error');
    }
});

export const catalogSlice = createSlice({
    name: 'catalog',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchProducts.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(fetchProducts.fulfilled, (state, action) => {
                state.isLoading = false;
                state.data = action.payload;
            })
            .addCase(fetchProducts.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload ?? 'Ошибка загрузки';
            });
    },
});

export default catalogSlice.reducer;