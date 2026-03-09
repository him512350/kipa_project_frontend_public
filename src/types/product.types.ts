export interface ProductListItem {
    pid: number;
    productSlug: string;
    name: string;
    description: string;
    imageUrl: string;
    price: number;
    hasStock: boolean;
}

export interface ProductDetail {
    pid: number;
    productSlug: string;
    name: string;
    description: string;
    imageUrl: string;
    price: number;
    stock: number;
}
