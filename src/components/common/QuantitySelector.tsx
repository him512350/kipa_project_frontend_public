'use client';

import { useState, useEffect } from 'react';

interface QuantitySelectorProps {
    quantity: number;
    maxQuantity: number;
    onIncrease: () => void;
    onDecrease: () => void;
    onQuantityChange?: (newQuantity: number) => void;
    disabled?: boolean;
    showLabel?: boolean;
}

export default function QuantitySelector({
    quantity,
    maxQuantity,
    onIncrease,
    onDecrease,
    onQuantityChange,
    disabled = false,
    showLabel = false,
}: QuantitySelectorProps) {
    const [inputValue, setInputValue] = useState(quantity.toString());

    useEffect(() => {
        setInputValue(quantity.toString());
    }, [quantity]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;

        if (value === '') {
            setInputValue('');
            return;
        }

        if (!/^\d+$/.test(value)) {
            return;
        }

        setInputValue(value);
    };

    const handleInputBlur = () => {
        const numValue = parseInt(inputValue);

        if (isNaN(numValue) || numValue < 1) {
            setInputValue('1');
            if (onQuantityChange && 1 !== quantity) {
                onQuantityChange(1);
            }
        } else if (numValue > maxQuantity) {
            setInputValue(maxQuantity.toString());
            if (onQuantityChange && maxQuantity !== quantity) {
                onQuantityChange(maxQuantity);
            }
        } else {
            setInputValue(numValue.toString());
            if (onQuantityChange && numValue !== quantity) {
                onQuantityChange(numValue);
            }
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            e.currentTarget.blur();
        }
    };

    return (
        <div className="flex items-center gap-4">
            {showLabel && (
                <label className="text-sm font-medium text-gray-700">Quantity:</label>
            )}
            <div className="flex items-center border border-gray-300 rounded-md">
                <button
                    onClick={onDecrease}
                    disabled={disabled || quantity <= 1}
                    className="px-4 py-2 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition"
                >
                    −
                </button>
                <input
                    type="text"
                    value={inputValue}
                    onChange={handleInputChange}
                    onBlur={handleInputBlur}
                    onKeyDown={handleKeyDown}
                    disabled={disabled}
                    className="px-2 py-2 w-[60px] text-center font-medium border-0 focus:outline-none focus:ring-0 disabled:bg-gray-50"
                />
                <button
                    onClick={onIncrease}
                    disabled={disabled || quantity >= maxQuantity}
                    className="px-4 py-2 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition"
                >
                    +
                </button>
            </div>
        </div>
    );
}
