'use client';

import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react';
import { useRouter } from 'next/navigation';
import {ExclamationCircleIcon} from "@heroicons/react/16/solid";

interface LoginModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function LoginModal({
                                         isOpen,
                                         onClose,
                                     }: LoginModalProps) {
    const router = useRouter();

    const handleLogin = () => {
        onClose();
        router.push('/login');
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
                            <ExclamationCircleIcon className="h-8 w-8 text-green-600" aria-hidden="true" />
                        </div>

                        <DialogTitle
                            as="h3"
                            className="mt-4 text-lg font-semibold leading-6 text-gray-900"
                        >
                            Please login
                        </DialogTitle>

                        <p className="mt-4 text-sm text-gray-500">
                            You’re just one step away from taking it home.
                        </p>

                        <button
                            type="button"
                            onClick={handleLogin}
                            className="mt-6 w-full rounded-md bg-[#1444bc] px-4 py-4 text-sm font-medium text-white hover:bg-[#4a78ec]"
                        >
                            Go to login/ Create New Account
                        </button>
                    </div>
                </DialogPanel>
            </div>
        </Dialog>
    );
}
