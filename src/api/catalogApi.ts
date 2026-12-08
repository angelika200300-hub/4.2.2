import ky from 'ky';
import type { ProductProps } from '../types';

const BASE_URL = 'https://res.cloudinary.com/sivadass/raw/upload/v1535817394/json/products.json';

export const getProducts = async (): Promise<ProductProps[]> => {
    const response = await ky.get(BASE_URL);

    if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
    }

    return await response.json<ProductProps[]>();
};