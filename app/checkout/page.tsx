'use client';

import {useState} from 'react';
import {useRouter} from 'next/navigation';
import {useCart} from '@/src/hooks/useCart';
import {useAuth} from '@/src/hooks/useAuth';
import {createTransaction, InsufficientStockError} from '@/src/services/transactions/createTransaction';
import {updateToProcessing} from '@/src/services/transactions/updateToProcessing';
import Link from 'next/link';
import {formatPrice} from "@/src/utils/formatPrice";
import OutOfStockModal from '@/src/components/modal/OutOfStockModal';

export default function CheckoutPage() {
    const [isProcessing, setIsProcessing] = useState(false);
    const [showOutOfStockModal, setShowOutOfStockModal] = useState(false);
    const [outOfStockProducts, setOutOfStockProducts] = useState<string[]>([]);
    const {items, total, itemCount} = useCart();
    const {token, user} = useAuth();

    if (!user) {
        return (
            <div className="bg-white">
                <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
                    <div className="max-w-2xl mx-auto text-center">
                        <h1 className="text-4xl font-bold mb-4">Checkout</h1>
                        <p className="text-gray-600 mb-8">Please login to checkout</p>
                        <Link
                            href="/"
                            className="inline-block bg-[#1444bc] text-white px-8 py-3 rounded-md font-semibold hover:bg-[#4a78ec] transition"
                        >
                            Go to Homepage
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    if (itemCount === 0) {
        return (
            <div className="bg-white">
                <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
                    <div className="max-w-2xl mx-auto text-center">
                        <h1 className="text-4xl font-bold mb-4">Checkout</h1>
                        <p className="text-gray-600 mb-8">Your cart is empty</p>
                        <Link
                            href="/products"
                            className="inline-block bg-[#1444bc] text-white px-8 py-3 rounded-md font-semibold hover:bg-[#4a78ec] transition"
                        >
                            Continue Shopping
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    const handleCheckout = async () => {
        if (!token) {
            alert('Please login to checkout');
            return;
        }
        setIsProcessing(true);
        try {
            const transaction = await createTransaction(token);

            const stripeUrl = await updateToProcessing(transaction.tid, token);

            window.location.href = stripeUrl;

        } catch (error) {
            console.error('Checkout failed:', error);

            if (error instanceof InsufficientStockError) {
                setOutOfStockProducts(error.productNames);
                setShowOutOfStockModal(true);
            } else {
                alert('Checkout failed. Please try again.');
            }

            setIsProcessing(false);
        }
    };

    return (
        <div className="bg-white">
            <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
                <h1 className="text-4xl font-bold text-gray-900 mb-8">Checkout</h1>

                <div className="max-w-3xl mx-auto">
                    <div className="bg-white rounded-lg shadow-sm p-8 mb-6">
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">Order Summary</h2>

                        <div className="space-y-4 mb-6">
                            {items.map((item) => (
                                <div key={item.pid} className="flex justify-between items-center py-3 border-b">
                                    <div className="flex-1">
                                        <p className="font-medium text-gray-900">{item.name}</p>
                                        <p className="text-sm text-gray-600">Quantity: {item.cartQuantity}</p>
                                    </div>
                                    <p className="font-semibold text-gray-900">
                                        {formatPrice(item.price * item.cartQuantity)}
                                    </p>
                                </div>
                            ))}
                        </div>

                        <div className="pt-4 space-y-2">
                            <div className="flex justify-between text-gray-700">
                                <span>Subtotal</span>
                                <span>{formatPrice(total)}</span>
                            </div>
                            <div className="flex justify-between text-gray-700">
                                <span>Shipping</span>
                                <span className="text-green-600">Free</span>
                            </div>
                            <div className="flex justify-between font-bold text-xl text-gray-900 pt-2">
                                <span>Total</span>
                                <span className="text-[#1444bc]">{formatPrice(total)}</span>
                            </div>
                        </div>
                    </div>

                    <button
                        onClick={handleCheckout}
                        disabled={isProcessing}
                        className="w-full bg-[#1444bc] text-white py-4 rounded-lg font-bold text-lg hover:bg-[#4a78ec] disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors duration-200"
                    >
                        {isProcessing ? 'Processing...' : 'Complete Order'}
                    </button>

                    <p className="text-sm text-gray-500 text-center mt-4">
                        By completing this order, you agree to our terms and conditions
                    </p>
                </div>
            </div>

            <OutOfStockModal
                isOpen={showOutOfStockModal}
                productNames={outOfStockProducts}
                onClose={() => setShowOutOfStockModal(false)}
            />
        </div>
    );
}
