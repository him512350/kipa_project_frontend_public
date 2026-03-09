import { ProductDetail } from '@/src/types/product.types';
import { API_BASE_URL } from '@/src/lib/constants';

export async function getProductByProductSlug(productSlug: string): Promise<ProductDetail> {
    const response = await fetch(`${API_BASE_URL}/public/products/slug/${productSlug}`, {
        cache: 'no-store',
    });

    if (!response.ok) {
        throw new Error('Failed to fetch product');
    }

    return response.json();
}
