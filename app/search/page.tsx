import { searchProducts } from "@/src/services/products/searchProducts";
import ProductGrid from "@/src/components/product/ProductGrid";
import Link from "next/link";

interface SearchPageProps {
    searchParams: Promise<{ q?: string }>;
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
    const params = await searchParams;
    const query = params.q || '';

    const products = await searchProducts(query);

    return (
        <div className="bg-white">
            <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
                <div className="mb-6 md:mb-16">
                    {query ? (
                        <>
                            <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-2">
                                Search Results for "{query}"
                            </h1>
                            <p className="text-gray-600">
                                {products.length} {products.length === 1 ? 'product' : 'products'} found
                            </p>
                        </>
                    ) : (
                        <>
                            <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-2">
                                Search Results for ""
                            </h1>
                            <p className="text-lg text-gray-600">
                                0 products found
                            </p>
                        </>
                    )}
                </div>

                {products.length > 0 ? (
                    <ProductGrid products={products} />
                ) : (
                    <div className="text-center py-12">
                        <p className="text-gray-500 mb-4">
                            No products found for "{query}"
                        </p>
                        <Link
                            href="/products"
                            className="text-[#1444bc] hover:underline"
                        >
                            View all products
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
}
