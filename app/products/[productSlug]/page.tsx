import {notFound} from 'next/navigation';
import AddToCartButton from '@/src/components/product/AddToCartButton';
import Image from 'next/image';
import {getProductByProductSlug} from "@/src/services/products/getProductByProductSlug";
import {formatPrice} from "@/src/utils/formatPrice";

interface Props {
    params: Promise<{
        productSlug: string;
    }>;
}

export default async function ProductSlugPage({params}: Props) {
    const {productSlug} = await params;

    let product;
    try {
        product = await getProductByProductSlug(productSlug);
    } catch (error) {
        notFound();
    }

    return (
        <div className="bg-white">
            <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-8">
                    <div className="relative aspect-4/5 overflow-hidden rounded-lg bg-gray-100">
                        <Image
                            src={product.imageUrl}
                            alt={product.name}
                            fill
                            className="object-cover"
                            priority
                        />
                    </div>

                    <div className="flex flex-col">
                        <h1 className="text-4xl font-bold text-gray-900 mb-4">{product.name}</h1>

                        <p className="text-3xl font-bold text-[#1444bc] mb-6">
                            {formatPrice(product.price)}
                        </p>

                        <div className="mb-8">
                            <h3 className="text-sm font-medium text-gray-900 mb-2">Description</h3>
                            <p className="text-gray-700 leading-relaxed">
                                {product.description}
                            </p>
                        </div>

                        <div className="mb-8">
                            <p className="text-sm text-gray-600">
                                <span className="font-medium">Stock:</span> {product.stock} available
                            </p>
                        </div>

                        <AddToCartButton pid={product.pid} stock={product.stock}/>

                        <div className="mt-12 border-t border-gray-200 pt-8">
                            <h3 className="text-sm font-medium text-gray-900 mb-4">Product Details</h3>
                            <ul className="space-y-2 text-sm text-gray-600">
                                <li>✓ Free Shipping for Orders Over $250</li>
                                <li>✓ 1 Year Warranty</li>
                                <li>✓ 30 Days Easy Return</li>
                                <li>✓ Product ID: {product.pid}</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}