'use client';

import Link from 'next/link';
import { useCart } from '@/src/hooks/useCart';
import {formatPrice} from "@/src/utils/formatPrice";

export default function CartSummary() {
    const { itemCount, total } = useCart();

    return (
        <div className="bg-gray-50 rounded-lg p-4 sticky top-24">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Order Summary</h2>

            <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-700">
                    <span>Items ({itemCount})</span>
                    <span>{formatPrice(total)}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                    <span>Shipping</span>
                    <span className="text-green-600">Free</span>
                </div>
            </div>

            <div className="border-t border-gray-300 pt-4 mb-6">
                <div className="flex justify-between font-bold text-xl text-gray-900">
                    <span>Total</span>
                    <span className="text-[#1444bc]">{formatPrice(total)}</span>
                </div>
            </div>

            <Link
                href="/checkout"
                className="block w-full bg-[#1444bc] text-white text-center px-8 py-4 rounded-md font-semibold text-lg hover:bg-[#4a78ec] transition-colors duration-200"
            >
                Proceed to Checkout
            </Link>

            <p className="text-xs text-gray-500 text-center mt-4">
                Free shipping on any orders
            </p>
        </div>
    );
}
