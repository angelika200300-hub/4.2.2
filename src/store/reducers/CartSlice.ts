import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Product, CartState } from '../../types';

const initialState: CartState = {
    items: [],
};

export const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addToCart(
            state,
            action: PayloadAction<{ item: Product; quantity: number }>
        ) {
            const { item, quantity } = action.payload;
            const existing = state.items.find((i) => i.id === item.id);
            if (existing) {
                existing.quantity += quantity;
            } else {
                state.items.push({ ...item, quantity });
            }
        },
        updateQuantity(state, action: PayloadAction<{ id: number; quantity: number }>) {
            const item = state.items.find((i) => i.id === action.payload.id);
            if (!item) return;
            const q = action.payload.quantity;
            if (q <= 0) {
                state.items = state.items.filter((i) => i.id !== action.payload.id);
            } else {
                item.quantity = q;
            }
        },
        removeFromCart(state, action: PayloadAction<{ id: number }>) {
            state.items = state.items.filter((i) => i.id !== action.payload.id);
        },
        clearCart(state) {
            state.items = [];
        },
    },
});

export const { addToCart, updateQuantity, removeFromCart, clearCart } =
    cartSlice.actions;
export default cartSlice.reducer;