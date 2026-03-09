'use client';

import { Dialog, DialogBackdrop, DialogPanel } from '@headlessui/react';
import { useRouter } from 'next/navigation';
import { MagnifyingGlassIcon, XMarkIcon, ChevronLeftIcon } from '@heroicons/react/24/outline';
import { useState, FormEvent } from 'react';

interface SearchModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const popularSearches = [
    'strap',
    'Bungee Strap',
    'Leather Strap',
    '6.0mm Rope',
    'Besace'
];

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
    const router = useRouter();
    const [searchQuery, setSearchQuery] = useState('');

    const handleSearch = (e: FormEvent) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
            onClose();
            setSearchQuery('');
        }
    };

    const handlePopularSearch = (query: string) => {
        router.push(`/search?q=${encodeURIComponent(query)}`);
        onClose();
        setSearchQuery('');
    };

    return (
        <Dialog open={isOpen} onClose={onClose} className="relative z-50">
            <DialogBackdrop
                transition
                className="fixed inset-0 bg-black/30 transition-opacity duration-300 ease-out data-closed:opacity-0"
            />

            <div className="fixed inset-0 overflow-y-auto">
                <DialogPanel
                    transition
                    className="min-h-full w-full bg-white transition-all duration-300 ease-out data-closed:opacity-0"
                >
                    <div className="sticky top-0 z-10 bg-white border-b border-gray-200">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                            <div className="flex items-center gap-4 py-4">
                                <button
                                    onClick={onClose}
                                    className="p-2 -ml-2 text-gray-400 hover:text-gray-600"
                                >
                                    <ChevronLeftIcon className="h-6 w-6" />
                                </button>

                                <form onSubmit={handleSearch} className="flex-1">
                                    <div className="relative">
                                        <input
                                            type="text"
                                            value={searchQuery}
                                            onChange={(e) => setSearchQuery(e.target.value)}
                                            placeholder="Please enter keywords"
                                            autoFocus
                                            className="w-full pl-4 pr-10 py-3 bg-gray-50 border-none rounded-full text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-600"
                                        />
                                        <MagnifyingGlassIcon className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                                    </div>
                                </form>

                                <button
                                    onClick={onClose}
                                    className="p-2 -mr-2 text-gray-400 hover:text-gray-600"
                                >
                                    <XMarkIcon className="h-6 w-6" />
                                </button>
                            </div>

                            <div className="flex gap-8 border-b border-gray-200">
                                <button className="pb-3 px-1 text-sm font-medium text-gray-900 border-b-2 border-[#1444bc]">
                                    Popular Searches
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                        <div>
                            <div className="flex flex-wrap gap-2">
                                {popularSearches.map((term) => (
                                    <button
                                        key={term}
                                        onClick={() => handlePopularSearch(term)}
                                        className="inline-flex items-center gap-2 px-4 py-2 bg-gray-50 hover:bg-gray-100 rounded-full text-sm text-gray-700 transition-colors"
                                    >
                                        <MagnifyingGlassIcon className="h-4 w-4 text-gray-400" />
                                        {term}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </DialogPanel>
            </div>
        </Dialog>
    );
}
