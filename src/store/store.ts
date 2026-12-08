import { combineReducers, configureStore } from '@reduxjs/toolkit';
import cartReducer from './reducers/CartSlice';
import catalogReducer from './reducers/CatalogSlice';

const rootReducer = combineReducers({
    cart: cartReducer,
    catalog: catalogReducer,
});

export const setupStore = () => {
    return configureStore({
        reducer: rootReducer,
    });
};

export type RootState = ReturnType<typeof rootReducer>;
export type AppStore = ReturnType<typeof setupStore>;
export type AppDispatch = AppStore['dispatch'];

export const store = setupStore();