import { API_BASE_URL } from '@/src/lib/constants';
import {Collection} from "@/src/types/collection.types";


export async function getProductByCollectionSlug(collectionSlug: string): Promise<Collection> {
    const response = await fetch(`${API_BASE_URL}/public/collections/slug/${collectionSlug}` , {
            cache: 'no-store',
    });

    if (!response.ok) {
        throw new Error('Failed to fetch collection details');
}
    return response.json();
}