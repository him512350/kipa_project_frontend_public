'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { MagnifyingGlassIcon, ShoppingCartIcon, UserIcon, ArrowRightOnRectangleIcon } from '@heroicons/react/24/outline';
import { useCart } from '@/src/hooks/useCart';
import { useAuth } from '@/src/hooks/useAuth';
import { signOut } from 'firebase/auth';
import { auth } from '@/src/lib/firebase';

interface UserActionsProps {
    hideIcons: boolean;
    onSearchOpen?: () => void;
}

export default function UserActions({ hideIcons, onSearchOpen }: UserActionsProps) {
    const { itemCount } = useCart();
    const { user } = useAuth();
    const router = useRouter();

    const handleLogout = async () => {
        try {
            await signOut(auth);
            router.push('/');
        } catch (error) {
            console.error('Logout failed:', error);
        }
    };

    if (hideIcons) {
        return null;
    }

    return (
        <div className="flex flex-1 items-center justify-end">
            <div className="flex items-center lg:ml-8">
                <div className="flex space-x-8">
                    <div className="hidden lg:flex">
                        <button
                            onClick={onSearchOpen}
                            className="-m-2 p-2 text-gray-400 hover:text-gray-500"
                        >
                            <span className="sr-only">Search</span>
                            <MagnifyingGlassIcon aria-hidden="true" className="size-6" />
                        </button>
                    </div>

                    <div className="flex">
                        {user ? (
                            <button
                                onClick={handleLogout}
                                className="-m-2 p-2 text-gray-400 hover:text-gray-500 flex items-center gap-1"
                                title="Logout"
                            >
                                <ArrowRightOnRectangleIcon aria-hidden="true" className="size-6" />
                                <span className="sr-only">Logout</span>
                            </button>
                        ) : (
                            <Link href="/login" className="-m-2 p-2 text-gray-400 hover:text-gray-500">
                                <span className="sr-only">Login</span>
                                <UserIcon aria-hidden="true" className="size-6" />
                            </Link>
                        )}
                    </div>
                </div>

                <span aria-hidden="true" className="mx-4 h-6 w-px bg-gray-200 lg:mx-6" />

                <div className="flow-root">
                    <Link href="/cart" className="group -m-2 flex items-center p-2">
                        <ShoppingCartIcon
                            aria-hidden="true"
                            className="size-6 shrink-0 text-gray-400 group-hover:text-gray-500"
                        />
                        <span className="ml-2 text-sm font-medium text-gray-700 group-hover:text-gray-800">
                            {itemCount}
                        </span>
                        <span className="sr-only">items in cart, view bag</span>
                    </Link>
                </div>
            </div>
        </div>
    );
}
