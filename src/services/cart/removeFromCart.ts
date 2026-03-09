import { API_BASE_URL } from '@/src/lib/constants';

export async function removeFromCart(pid: number, token: string): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/cart/items/${pid}`, {
        method: 'DELETE',
        headers: {
            'Authorization': `Bearer ${token}`,
        },
    });

    if (!response.ok) {
        throw new Error('Failed to remove item from cart');
    }
}
