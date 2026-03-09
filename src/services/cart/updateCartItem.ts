import { API_BASE_URL } from '@/src/lib/constants';

export async function updateCartItem(
    pid: number,
    quantity: number,
    token: string
): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/cart/items/${pid}/${quantity}`, {
        method: 'PATCH',
        headers: {
            'Authorization': `Bearer ${token}`,
        },
    });

    if (!response.ok) {
        throw new Error('Failed to update cart item');
    }
}
