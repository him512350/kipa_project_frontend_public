'use client';

import {useCart} from '@/src/hooks/useCart';
import {useAuth} from '@/src/hooks/useAuth';
import CartItem from '@/src/components/cart/CartItem';
import CartSummary from '@/src/components/cart/CartSummary';
import Link from 'next/link';

export default function CartPage() {
    const {items, itemCount, isLoading} = useCart();
    const {user, isLoading: authLoading} = useAuth();

    if (authLoading) {
        return (
            <div className="bg-white">
                <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8 animate-pulse">
                    <div className="h-10 bg-gray-300 rounded w-64 mb-8"></div>

                    <div className="grid lg:grid-cols-3 gap-8">
                        <div className="lg:col-span-2">
                            <div className="bg-white rounded-lg p-6 space-y-6">
                                <div className="flex gap-4 border-b border-gray-200 pb-6">
                                    <div className="w-24 h-24 bg-gray-300 rounded-md flex-shrink-0"></div>
                                    <div className="flex-1 flex flex-col sm:flex-row sm:justify-between">
                                        <div className="flex-1 space-y-2">
                                            <div className="h-5 bg-gray-300 rounded w-3/4"></div>
                                            <div className="h-4 bg-gray-300 rounded w-1/4"></div>
                                            <div className="h-4 bg-gray-300 rounded w-1/3"></div>
                                        </div>
                                        <div className="flex items-center gap-4 mt-4 sm:mt-0">
                                            <div className="h-10 w-32 bg-gray-300 rounded"></div>
                                            <div className="h-6 w-20 bg-gray-300 rounded"></div>
                                            <div className="h-10 w-10 bg-gray-300 rounded"></div>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex gap-4 border-b border-gray-200 pb-6">
                                    <div className="w-24 h-24 bg-gray-300 rounded-md flex-shrink-0"></div>
                                    <div className="flex-1 flex flex-col sm:flex-row sm:justify-between">
                                        <div className="flex-1 space-y-2">
                                            <div className="h-5 bg-gray-300 rounded w-2/3"></div>
                                            <div className="h-4 bg-gray-300 rounded w-1/4"></div>
                                            <div className="h-4 bg-gray-300 rounded w-1/3"></div>
                                        </div>
                                        <div className="flex items-center gap-4 mt-4 sm:mt-0">
                                            <div className="h-10 w-32 bg-gray-300 rounded"></div>
                                            <div className="h-6 w-20 bg-gray-300 rounded"></div>
                                            <div className="h-10 w-10 bg-gray-300 rounded"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div>
                            <div className="bg-gray-50 rounded-lg p-6 space-y-4">
                                <div className="h-6 bg-gray-300 rounded w-1/2"></div>
                                <div className="space-y-2">
                                    <div className="h-4 bg-gray-300 rounded"></div>
                                    <div className="h-4 bg-gray-300 rounded"></div>
                                    <div className="h-6 bg-gray-300 rounded mt-4"></div>
                                </div>
                                <div className="h-12 bg-gray-300 rounded mt-6"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    if (!user) {
        return (
            <div className="bg-white">
                <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
                    <div className="max-w-2xl mx-auto text-center">
                        <h1 className="text-4xl font-bold mb-4">Shopping Cart</h1>
                        <p className="text-gray-600 mb-8">Please login to view your cart</p>
                        <Link
                            href="/login"
                            className="inline-block bg-[#1444bc] text-white px-8 py-3 rounded-md font-semibold hover:bg-[#4a78ec] transition"
                        >
                            Go to Login
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    if (isLoading) {
        return (
            <div className="bg-white">
                <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8 animate-pulse">
                    <div className="h-10 bg-gray-300 rounded w-64 mb-8"></div>

                    <div className="grid lg:grid-cols-3 gap-8">
                        <div className="lg:col-span-2">
                            <div className="bg-white rounded-lg p-6 space-y-6">
                                <div className="flex gap-4 border-b border-gray-200 pb-6">
                                    <div className="w-24 h-24 bg-gray-300 rounded-md flex-shrink-0"></div>
                                    <div className="flex-1 flex flex-col sm:flex-row sm:justify-between">
                                        <div className="flex-1 space-y-2">
                                            <div className="h-5 bg-gray-300 rounded w-3/4"></div>
                                            <div className="h-4 bg-gray-300 rounded w-1/4"></div>
                                            <div className="h-4 bg-gray-300 rounded w-1/3"></div>
                                        </div>
                                        <div className="flex items-center gap-4 mt-4 sm:mt-0">
                                            <div className="h-10 w-32 bg-gray-300 rounded"></div>
                                            <div className="h-6 w-20 bg-gray-300 rounded"></div>
                                            <div className="h-10 w-10 bg-gray-300 rounded"></div>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex gap-4 border-b border-gray-200 pb-6">
                                    <div className="w-24 h-24 bg-gray-300 rounded-md flex-shrink-0"></div>
                                    <div className="flex-1 flex flex-col sm:flex-row sm:justify-between">
                                        <div className="flex-1 space-y-2">
                                            <div className="h-5 bg-gray-300 rounded w-2/3"></div>
                                            <div className="h-4 bg-gray-300 rounded w-1/4"></div>
                                            <div className="h-4 bg-gray-300 rounded w-1/3"></div>
                                        </div>
                                        <div className="flex items-center gap-4 mt-4 sm:mt-0">
                                            <div className="h-10 w-32 bg-gray-300 rounded"></div>
                                            <div className="h-6 w-20 bg-gray-300 rounded"></div>
                                            <div className="h-10 w-10 bg-gray-300 rounded"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div>
                            <div className="bg-gray-50 rounded-lg p-6 space-y-4">
                                <div className="h-6 bg-gray-300 rounded w-1/2"></div>
                                <div className="space-y-2">
                                    <div className="h-4 bg-gray-300 rounded"></div>
                                    <div className="h-4 bg-gray-300 rounded"></div>
                                    <div className="h-6 bg-gray-300 rounded mt-4"></div>
                                </div>
                                <div className="h-12 bg-gray-300 rounded mt-6"></div>
                            </div>
                        </div>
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
                        <h1 className="text-4xl font-bold mb-4">Shopping Cart</h1>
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

    return (
        <div className="bg-white">
            <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
                <h1 className="text-4xl font-bold text-gray-900 mb-8">Shopping Cart</h1>

                <div className="grid lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-lg p-2">
                            {items.map((item) => (
                                <CartItem key={item.pid} item={item}/>
                            ))}
                        </div>
                    </div>

                    <div>
                        <CartSummary/>
                    </div>
                </div>
            </div>
        </div>
    );
}
