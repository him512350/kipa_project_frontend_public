import { ProductListItem } from '@/src/types/product.types';
import ProductCard from './ProductCard';

interface ProductGridProps {
    products: ProductListItem[];
}

export default function ProductGrid({ products }: ProductGridProps) {
    if (products.length === 0) {
        return (
            <div className="text-center py-12">
                <p className="text-gray-500 text-lg">No products found</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product) => (
                <ProductCard key={product.pid} product={product} />
            ))}
        </div>
    );
}
