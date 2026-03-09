import ProductGrid from '@/src/components/product/ProductGrid';
import { getProducts } from '@/src/services/products/getProducts';

export default async function ShopPage() {
    const products = await getProducts();

    return (
        <div className="bg-white">
            <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
                <div className="mb-6 md:mb-16">
                    <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-2">All Products</h1>
                    <p className="text-lg text-gray-600">Browse our complete collection</p>
                </div>

                <ProductGrid products={products} />
            </div>
        </div>
    );
}
