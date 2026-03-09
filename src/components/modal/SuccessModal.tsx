'use client';

import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react';
import { CheckCircleIcon } from '@heroicons/react/24/outline';
import { useRouter } from 'next/navigation';

interface SuccessModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function SuccessModal({
    isOpen,
    onClose,
}: SuccessModalProps) {
    const router = useRouter();

    const handleViewCart = () => {
        onClose();
        router.push('/cart');
    };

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
                        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
                            <CheckCircleIcon className="h-8 w-8 text-green-600" aria-hidden="true" />
                        </div>

                        <DialogTitle
                            as="h3"
                            className="mt-4 text-lg font-semibold leading-6 text-gray-900"
                        >
                            Added to Cart!
                        </DialogTitle>

                        <p className="mt-4 text-sm text-gray-500">
                            Product successfully added to your shopping cart
                        </p>

                        <div className="mt-6 flex flex-col sm:flex-row w-full gap-3">
                            <button
                                type="button"
                                onClick={onClose}
                                className="flex-1 rounded-md border border-gray-300 bg-white px-4 py-4 text-sm font-medium text-gray-700 hover:bg-gray-50"
                            >
                                Continue Shopping
                            </button>
                            <button
                                type="button"
                                onClick={handleViewCart}
                                className="flex-1 rounded-md bg-[#1444bc] px-4 py-4 text-sm font-medium text-white hover:bg-[#4a78ec]"
                            >
                                View Cart
                            </button>
                        </div>
                    </div>
                </DialogPanel>
            </div>
        </Dialog>
    );
}
