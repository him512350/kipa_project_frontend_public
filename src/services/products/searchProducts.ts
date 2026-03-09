import { ProductListItem } from '@/src/types/product.types';
import { API_BASE_URL } from '@/src/lib/constants';

export async function searchProducts(keyword: string): Promise<ProductListItem[]> {
    const encodedKeyword = encodeURIComponent(keyword);
    const url = `${API_BASE_URL}/public/products/search?q=${encodedKeyword}`;

    console.log('🔍 Searching with keyword:', keyword);
    console.log('📡 Fetching URL:', url);

    const response = await fetch(url);

    console.log('📥 Response status:', response.status);

    if (!response.ok) {
        console.error('❌ Fetch failed:', response.status, response.statusText);
        throw new Error('Failed to search products');
    }

    const data = await response.json();
    console.log('✅ Found products:', data.length);

    return data;
}
