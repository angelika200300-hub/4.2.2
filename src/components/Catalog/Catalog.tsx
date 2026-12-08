import { useEffect, useState } from 'react';
import { Container, SimpleGrid } from '@mantine/core';
import { useTypedDispatch, useTypedSelector } from '../../hooks/redux';
import { fetchProducts } from '../../store/reducers/CatalogSlice';
import { Header } from '../Header/Header';
import { CardItem } from '../CardItem/CardItem';
import { CardItemSkeleton } from '../CardItemSkeleton/CardItemSkeleton';
import { CartEmpty } from '../CartEmpty/CartEmpty';
import { Cart } from '../Cart/Cart';

export const Catalog = () => {
    const dispatch = useTypedDispatch();

    const { data, isLoading, error } = useTypedSelector((s) => s.catalog);
    const cartItems = useTypedSelector((s) => s.cart.items);

    const [cart, setCart] = useState(false);

    useEffect(() => {
        dispatch(fetchProducts());
    }, [dispatch]);

    return (
        <>
            <Header onCartClick={() => setCart(!cart)} />

            {cart && (cartItems.length === 0 ? <CartEmpty /> : <Cart />)}

            <h1>Catalog</h1>
            <Container className="catalogContainer" size={1280}>
                <SimpleGrid className="productGrid" cols={4}>
                    {isLoading
                        ? Array.from({ length: 8 }).map((_, i) => (
                            <CardItemSkeleton key={i} />
                        ))
                        : data.map((item) => (
                            <CardItem key={item.id} item={item} />
                        ))}
                </SimpleGrid>
            </Container>

            {error && <div className="error">{error}</div>}
        </>
    );
}