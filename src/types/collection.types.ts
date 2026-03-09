import { ProductListItem } from './product.types';

export interface Collection {
    cid:            number;
    collectionSlug: string;
    name:           string;
    description: string | null;
    imageUrl: string | null;
    products:       ProductListItem[];
}