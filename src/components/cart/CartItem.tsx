'use client';

import Image from 'next/image';
import { useState } from 'react';
import { CartItem as CartItemType } from '@/src/types/cart.types';
import { useAuth } from '@/src/hooks/useAuth';
import { useCart } from '@/src/hooks/useCart';
import { updateCartItem } from '@/src/services/cart/updateCartItem';
import { removeFromCart } from '@/src/services/cart/removeFromCart';
import { Trash2 } from 'lucide-react';
import QuantitySelector from '@/src/components/common/QuantitySelector';
import Link from "next/link";
import { formatPrice } from "@/src/utils/formatPrice";

interface CartItemProps {
    item: CartItemType;
}

export default function CartItem({ item }: CartItemProps) {
    const [isUpdating, setIsUpdating] = useState(false);
    const { token } = useAuth();
    const { refreshCart } = useCart();

    const handleUpdateQuantity = async (newQuantity: number) => {
        if (!token) return;

        if (newQuantity === item.cartQuantity) return;

        if (newQuantity < 1) {
            alert('Quantity must be at least 1');
            return;
        }

        if (newQuantity > item.stock) {
            alert(`Only ${item.stock} items available in stock`);
            return;
        }

        setIsUpdating(true);
        try {
            await updateCartItem(item.pid, newQuantity, token);
            await refreshCart();
        } catch (error) {
            console.error('Failed to update quantity:', error);
            alert('Failed to update quantity. Please try again.');
        } finally {
            setIsUpdating(false);
        }
    };

    const handleRemove = async () => {
        if (!token) return;

        if (!confirm('Remove this item from cart?')) return;

        setIsUpdating(true);
        try {
            await removeFromCart(item.pid, token);
            await refreshCart();
        } catch (error) {
            console.error('Failed to remove item:', error);
            alert('Failed to remove item');
        } finally {
            setIsUpdating(false);
        }
    };

    return (
        <div className="flex gap-4 border-b border-gray-200 py-6">
            {/* Product Image */}
            <div className="relative w-25 h-25 sm:w-24 sm:h-24 flex-shrink-0">
                <Link href={`/products/${item.productSlug}`} className="hover:opacity-75">
                    <Image
                        src={item.imageUrl}
                        alt={item.name}
                        fill
                        className="object-cover rounded-md"
                    />
                </Link>
            </div>

            <div className="flex-1 flex flex-col min-w-0">
                <div className="flex justify-between gap-2 mb-3">
                    <div className="flex-1 min-w-0">
                        <Link href={`/products/${item.productSlug}`} className="hover:opacity-75">
                            <h3 className="font-semibold text-gray-900 text-sm sm:text-base truncate">{item.name}</h3>
                        </Link>
                        <p className="text-[#1444bc] font-medium mt-1 text-sm sm:text-base">{formatPrice(item.price)}</p>
                        <p className="text-xs sm:text-sm text-gray-500 mt-1">Stock: {item.stock}</p>
                    </div>

                    <button
                        onClick={handleRemove}
                        disabled={isUpdating}
                        className="text-red-600 hover:text-red-800 disabled:opacity-50 transition p-1 h-fit flex-shrink-0"
                        title="Remove item"
                    >
                        <Trash2 className="w-4 h-4 sm:w-5 sm:h-5" />
                    </button>
                </div>

                <div className="flex items-center justify-between gap-2 mt-auto">
                    <div className="flex-shrink-0">
                        <QuantitySelector
                            quantity={item.cartQuantity}
                            maxQuantity={item.stock}
                            onIncrease={() => handleUpdateQuantity(item.cartQuantity + 1)}
                            onDecrease={() => handleUpdateQuantity(item.cartQuantity - 1)}
                            onQuantityChange={handleUpdateQuantity}
                            disabled={isUpdating}
                            showLabel={false}
                        />
                    </div>

                    <div className="text-right flex-shrink-0">
                        <p className="font-bold text-gray-900 text-sm sm:text-base whitespace-nowrap">
                            {formatPrice(item.price * item.cartQuantity)}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
