'use client';

import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react';
import { XCircleIcon } from '@heroicons/react/24/outline';
import { useRouter } from 'next/navigation';

interface OutOfStockModalProps {
    isOpen: boolean;
    onClose: () => void;
    productNames?: string[];
}

export default function OutOfStockModal({
    isOpen,
    onClose,
    productNames = []
}: OutOfStockModalProps) {
    const router = useRouter();

    const handleBackToCart = () => {
        onClose();
        router.push('/cart');
    };

    const displayText = productNames.length > 1
        ? 'The following items are no longer available:'
        : 'The following item is no longer available:';

    return (
        <Dialog open={isOpen} onClose={onClose} className="relative z-50">
            <DialogBackdrop
                transition
                className="fixed inset-0 bg-black/30 transition-opacity duration-300 ease-out data-closed:opacity-0"
            />

            <div className="fixed inset-0 flex items-center justify-center p-4">
                <DialogPanel
                    transition
                    className="w-full max-w-md transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all duration-300 ease-out data-closed:scale-95 data-closed:opacity-0"
                >
                    <div className="flex flex-col items-center text-center">
                        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-100">
                            <XCircleIcon className="h-8 w-8 text-red-600" aria-hidden="true" />
                        </div>

                        <DialogTitle
                            as="h3"
                            className="mt-4 text-lg font-semibold leading-6 text-gray-900"
                        >
                            Item Out of Stock
                        </DialogTitle>

                        <div className="mt-4 space-y-2">
                            <p className="text-sm text-gray-600">
                                {displayText}
                            </p>
                            <div className="text-base font-semibold text-gray-900">
                                {productNames.length > 0 ? (
                                    <ul className="list-disc list-inside text-left">
                                        {productNames.map((name, index) => (
                                            <li key={index}>{name}</li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p>Unknown Product</p>
                                )}
                            </div>
                            <p className="text-sm text-gray-500">
                                Someone else just purchased the last one.
                            </p>
                        </div>

                        <div className="mt-6 w-full">
                            <button
                                type="button"
                                onClick={handleBackToCart}
                                className="w-full rounded-md bg-[#1444bc] px-4 py-4 text-sm font-medium text-white hover:bg-[#4a78ec]"
                            >
                                Back to Shopping Cart
                            </button>
                        </div>
                    </div>
                </DialogPanel>
            </div>
        </Dialog>
    );
}
