'use client';

import {useEffect, useState} from 'react';
import {useSearchParams} from 'next/navigation';
import {useAuth} from '@/src/hooks/useAuth';
import {useCart} from '@/src/hooks/useCart';
import {getTransactionById} from '@/src/services/transactions/getTransactionById';
import {Transaction} from '@/src/types/transaction.types';
import Link from 'next/link';
import {CheckCircle} from 'lucide-react';
import {formatPrice} from "@/src/utils/formatPrice";
import {updateToSuccess} from "@/src/services/transactions/updateToSuccess";
import OrderSuccessSkeleton from '@/src/components/order/OrderSuccessSkeleton';

export default function OrderSuccessContent() {
    const [transaction, setTransaction] = useState<Transaction | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const searchParams = useSearchParams();
    const tid = searchParams.get('tid');
    const {token} = useAuth();
    const {refreshCart} = useCart();

    useEffect(() => {
        if (tid && token) {
            updateToSuccess(parseInt(tid), token)
                .then(() => {
                    return refreshCart();
                })
                .then(() => {
                    return getTransactionById(parseInt(tid), token);
                })
                .then(setTransaction)
                .catch((error) => {
                    console.error('Failed to process order:', error);
                })
                .finally(() => setIsLoading(false));
        } else {
            setIsLoading(false);
        }
    }, [tid, token, refreshCart]);

    if (isLoading) {
        return <OrderSuccessSkeleton/>;
    }

    if (!transaction) {
        return (
            <div className="bg-white">
                <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
                    <div className="max-w-2xl mx-auto text-center">
                        <h1 className="text-4xl font-bold mb-4">Order Not Found</h1>
                        <p className="text-gray-600 mb-8">We couldn&#39;t find your order</p>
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

    return (
        <div className="bg-white">
            <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
                <div className="max-w-3xl mx-auto">
                    <div className="text-center mb-8">
                        <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-4"/>
                        <h1 className="text-4xl font-bold text-gray-900 mb-2">Order Successful!</h1>
                        <p className="text-gray-600">
                            Thank you for your purchase. Your order has been confirmed.
                        </p>
                    </div>

                    <div className="bg-white rounded-lg shadow-sm p-8 mb-6">
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">Order Details</h2>

                        <div className="grid grid-cols-2 gap-4 mb-6 pb-6 border-b">
                            <div>
                                <p className="text-sm text-gray-600">Order ID</p>
                                <p className="font-semibold text-gray-900">#{transaction.tid}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-600">Date</p>
                                <p className="font-semibold text-gray-900">
                                    {new Date(transaction.datetime).toLocaleDateString()}
                                </p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-600">Status</p>
                                <p className="font-semibold text-green-600">{transaction.status}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-600">Total</p>
                                <p className="font-semibold text-[#1444bc]">{formatPrice(transaction.total)}</p>
                            </div>
                        </div>

                        <h3 className="font-bold text-gray-900 mb-4">Items Ordered</h3>
                        <div className="space-y-3">
                            {transaction.items.map((item) => (
                                <div key={item.pid} className="flex justify-between items-center py-2">
                                    <div>
                                        <p className="font-medium text-gray-900">{item.name}</p>
                                        <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
                                    </div>
                                    <p className="font-semibold text-gray-900">
                                        {formatPrice(item.price * item.quantity)}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <Link
                            href="/products"
                            className="flex-1 text-center bg-[#1444bc] text-white px-4 py-4 rounded-md font-semibold hover:bg-[#4a78ec] transition"
                        >
                            Continue Shopping
                        </Link>
                        <Link
                            href="/"
                            className="flex-1 text-center border-2 border-[#1444bc] text-[#1444bc] px-4 py-4 rounded-md font-semibold hover:bg-[#1444bc] hover:text-white transition"
                        >
                            Go to Homepage
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
