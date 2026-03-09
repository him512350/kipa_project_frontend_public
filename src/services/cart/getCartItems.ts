import { CartItem } from '@/src/types/cart.types';
import { API_BASE_URL } from '@/src/lib/constants';

export async function getCartItems(token: string): Promise<CartItem[]> {
    const response = await fetch(`${API_BASE_URL}/cart/items`, {
        headers: {
            'Authorization': `Bearer ${token}`,
        },
        cache: 'no-store',
    });

    if (!response.ok) {
        throw new Error('Failed to fetch cart items');
    }

    return response.json();
}
