'use client';

import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { CartItem, CartState } from '@/src/types/cart.types';
import { getCartItems } from '@/src/services/cart/getCartItems';
import { useAuth } from './AuthContext';

interface CartContextType extends CartState {
    refreshCart: () => Promise<void>;
    isLoading: boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
    const [items, setItems] = useState<CartItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const { token } = useAuth();

    const itemCount = items.reduce((sum, item) => sum + item.cartQuantity, 0);
    const total = items.reduce((sum, item) => sum + item.price * item.cartQuantity, 0);

    const refreshCart = useCallback(async () => {
        if (!token) {
            setItems([]);
            return;
        }

        try {
            const cartItems = await getCartItems(token);
            setItems(cartItems);
        } catch (error) {
            console.error('Failed to fetch cart:', error);
        } finally {
            setIsLoading(false);
        }
    }, [token]);

    useEffect(() => {
        refreshCart();
    }, [refreshCart]);

    return (
        <CartContext.Provider value={{ items, itemCount, total, refreshCart, isLoading }}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within CartProvider');
    }
    return context;
}
