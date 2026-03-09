import { API_BASE_URL } from '@/src/lib/constants';

export async function addToCart(
    pid: number,
    quantity: number,
    token: string
): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/cart/items/${pid}/${quantity}`, {
        method: 'PUT',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
        },
    });

    if (!response.ok) {
        const errorText = await response.text();
        console.error('Add to cart failed:', response.status, errorText);
        throw new Error(`Failed to add item to cart: ${response.status} - ${errorText}`);
    }
}
