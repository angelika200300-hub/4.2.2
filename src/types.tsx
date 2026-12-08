export type Product = {
    id: number;
    name: string;
    price: number;
    image: string;
};

export type ProductProps = Product;

export type CartItem = Product & {
    quantity: number;
};

export type CardItemProps = {
    item: Product;
};

export type IconProps = {
    width?: number | string;
    height?: number | string;
    fill?: string;
};

export type HeaderProps = {
    onCartClick: () => void;
};

export type CartState = {
    items: CartItem[];
};

export type CatalogState = {
    data: ProductProps[];
    isLoading: boolean;
    error: string | null;
};
