import ProductGrid from '@/src/components/product/ProductGrid';
import {getProductByCollectionSlug} from "@/src/services/collections/getProductByCollectionSlug";
import {notFound} from "next/navigation";

interface Props {
    params: Promise<{
        collectionSlug: string;
    }>;
}

export default async function CollectionSlugPage({params}: Props) {

    const {collectionSlug} = await params;

    let collection;
    try {
        collection = await getProductByCollectionSlug(collectionSlug);
    } catch (error) {
        notFound();
    }

    return (
        <div className="bg-white">
            <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
                <div className="mb-6 md:mb-16">
                    <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-2">All {collection.name}</h1>
                    <p className="text-lg text-gray-600">Browse our complete collection</p>
                </div>

                <ProductGrid products={collection.products}/>
            </div>
        </div>
    );
}
