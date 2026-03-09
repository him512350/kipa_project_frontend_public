import { API_BASE_URL } from '@/src/lib/constants';
import { ProductListItem } from '@/src/types/product.types';
export async function getProductsByIds(ids: number[]): Promise<ProductListItem[]> {
    const response = await fetch(`${API_BASE_URL}/public/products/by-ids`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            productIds: ids
        }),
        cache: 'no-store',
    });
    if (!response.ok) {
        throw new Error('Failed to fetch products');
    }
    return response.json();
}