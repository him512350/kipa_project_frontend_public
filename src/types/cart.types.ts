export interface CartItem {
    pid: number;
    productSlug: string;
    name: string;
    imageUrl: string;
    price: number;
    cartQuantity: number;
    stock: number;
}

export interface CartState {
    items: CartItem[];
    itemCount: number;
    total: number;
}
