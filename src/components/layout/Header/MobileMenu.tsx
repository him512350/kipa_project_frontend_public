'use client';

import { Fragment } from 'react';
import Link from 'next/link';
import {
    Dialog,
    DialogBackdrop,
    DialogPanel,
    Tab,
    TabGroup,
    TabList,
    TabPanel,
    TabPanels,
} from '@headlessui/react';
import { XMarkIcon } from '@heroicons/react/24/outline';
import { navigation } from './navigation';

interface MobileMenuProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
    return (
        <Dialog open={isOpen} onClose={onClose} className="relative z-40 lg:hidden">
            <DialogBackdrop
                transition
                className="fixed inset-0 bg-black/25 transition-opacity duration-300 ease-linear data-closed:opacity-0"
            />

            <div className="fixed inset-0 z-40 flex">
                <DialogPanel
                    transition
                    className="relative flex w-full max-w-xs transform flex-col overflow-y-auto bg-white pb-12 shadow-xl transition duration-300 ease-in-out data-closed:-translate-x-full"
                >
                    <div className="flex px-4 pt-5 pb-2">
                        <button
                            type="button"
                            onClick={onClose}
                            className="-m-2 inline-flex items-center justify-center rounded-md p-2 text-gray-400"
                        >
                            <span className="sr-only">Close menu</span>
                            <XMarkIcon aria-hidden="true" className="size-6" />
                        </button>
                    </div>

                    <TabGroup className="mt-2">
                        <div className="border-b border-gray-200">
                            <TabList className="-mb-px flex space-x-8 px-4">
                                {navigation.categories.map((category) => (
                                    <Tab
                                        key={category.name}
                                        className="flex-1 border-b-2 border-transparent px-1 py-4 text-base font-medium whitespace-nowrap text-gray-900 data-selected:border-[#1444bc] data-selected:text-[#1444bc]"
                                    >
                                        {category.name}
                                    </Tab>
                                ))}
                            </TabList>
                        </div>
                        <TabPanels as={Fragment}>
                            {navigation.categories.map((category) => (
                                <TabPanel key={category.name} className="px-4 pt-10 pb-6">
                                    <ul role="list" className="space-y-6">
                                        {Object.entries(category)
                                            .filter(([key]) => key !== 'name')
                                            .map(([key, item]: [string, any]) => (
                                                <li key={item.name}>
                                                    <Link
                                                        href={item.href}
                                                        className="text-base font-medium text-gray-900 hover:text-[#1444bc] capitalize"
                                                        onClick={onClose}
                                                    >
                                                        {item.name}
                                                    </Link>
                                                </li>
                                            ))}
                                    </ul>
                                </TabPanel>
                            ))}
                        </TabPanels>
                    </TabGroup>

                    <div className="space-y-6 border-t border-gray-200 px-4 py-6">
                        {navigation.pages.map((page) => (
                            <div key={page.name} className="flow-root">
                                <Link
                                    href={page.href}
                                    className="-m-2 block p-2 font-medium text-gray-900"
                                    onClick={onClose}
                                >
                                    {page.name}
                                </Link>
                            </div>
                        ))}
                    </div>
                </DialogPanel>
            </div>
        </Dialog>
    );
}
