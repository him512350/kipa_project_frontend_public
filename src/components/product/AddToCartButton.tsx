'use client';

import { useState } from 'react';
import { useAuth } from '@/src/hooks/useAuth';
import { useCart } from '@/src/hooks/useCart';
import { addToCart } from '@/src/services/cart/addToCart';
import QuantitySelector from '@/src/components/common/QuantitySelector';
import SuccessModal from '@/src/components/modal/SuccessModal';
import LoginModal from "@/src/components/modal/LoginModal";

interface AddToCartButtonProps {
    pid: number;
    stock: number;
}

export default function AddToCartButton({ pid, stock }: AddToCartButtonProps) {
    const [quantity, setQuantity] = useState(1);
    const [isLoading, setIsLoading] = useState(false);
    const [showSuccessModal, setShowSuccessModal] = useState(false);
    const [showLoginModal, setShowLoginModal] = useState(false);
    const { token } = useAuth();
    const { refreshCart } = useCart();

    const handleAddToCart = async () => {
        if (!token) {
            setShowLoginModal(true);
            return;
        }

        setIsLoading(true);
        try {
            await addToCart(pid, quantity, token);
            await refreshCart();
            setShowSuccessModal(true);
        } catch (error: any) {
            console.error('Failed to add to cart:', error);
            alert(error.message || 'Failed to add to cart. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    const isOutOfStock = stock === 0;

    return (
        <div className="space-y-4">
            {/* Quantity Selector */}
            <QuantitySelector
                quantity={quantity}
                maxQuantity={stock}
                onIncrease={() => setQuantity(Math.min(stock, quantity + 1))}
                onDecrease={() => setQuantity(Math.max(1, quantity - 1))}
                onQuantityChange={setQuantity}
                disabled={isLoading}
                showLabel={true}
            />

            <button
                onClick={handleAddToCart}
                disabled={isLoading || isOutOfStock}
                className="w-full bg-[#1444bc] text-white px-8 py-4 rounded-md font-semibold text-lg hover:bg-[#4a78ec] disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors duration-200"
            >
                {isLoading ? 'Adding...' : isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
            </button>

            {stock > 0 && stock < 10 && (
                <p className="text-sm text-orange-600">Only {stock} left in stock!</p>
            )}

            <SuccessModal
                isOpen={showSuccessModal}
                onClose={() => setShowSuccessModal(false)}
            />

            <LoginModal
                isOpen={showLoginModal}
                onClose={() => setShowLoginModal(false)}
            />
        </div>
    );
}
