import Link from 'next/link';
import { ProductListItem } from '@/src/types/product.types';
import {formatPrice} from "@/src/utils/formatPrice";

interface ProductCardProps {
    product: ProductListItem;
}

export default function ProductCard({ product }: ProductCardProps) {
    return (
        <Link key={product.productSlug} href={`/products/${product.productSlug}`} className="group">
            <img
                alt={product.name}
                src={product.imageUrl}
                className="aspect-4/5 w-full rounded-lg bg-gray-200 object-cover group-hover:opacity-75"
            />
            <h3 className="mt-4 text-md font-medium text-gray-700">{product.name}</h3>
            <div className="flex items-center justify-between">
                <span className="mt-1 text-md text-gray-700">{formatPrice(product.price)}</span>
                {!product.hasStock && (
                    <span className="text-red-500 text-sm font-medium">Out of Stock</span>
                )}
            </div>
        </Link>
    );
}
