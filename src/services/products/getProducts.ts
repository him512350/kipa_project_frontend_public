import { ProductListItem } from '@/src/types/product.types';
import { API_BASE_URL } from '@/src/lib/constants';

export async function getProducts(): Promise<ProductListItem[]> {
    const response = await fetch(`${API_BASE_URL}/public/products`, {
        cache: 'no-store',
    });

    if (!response.ok) {
        throw new Error('Failed to fetch products');
    }

    return response.json();
}
