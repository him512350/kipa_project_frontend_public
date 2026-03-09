'use client';

import { useState, useEffect } from 'react';
import { Popover, PopoverButton, PopoverGroup, PopoverPanel } from '@headlessui/react';
import { Bars3Icon, MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { navigation } from './navigation';
import Link from 'next/link';

interface DesktopNavigationProps {
    hideIcons: boolean;
    onMobileMenuOpen: () => void;
    onSearchOpen: () => void;
}

export default function DesktopNavigation({ hideIcons, onMobileMenuOpen, onSearchOpen }: DesktopNavigationProps) {
    const [headerHeight, setHeaderHeight] = useState(0);

    useEffect(() => {
        const updateHeaderHeight = () => {
            const header = document.querySelector('header');
            if (header) {
                const rect = header.getBoundingClientRect();
                setHeaderHeight(rect.bottom);
            }
        };

        updateHeaderHeight();
        window.addEventListener('resize', updateHeaderHeight);
        window.addEventListener('scroll', updateHeaderHeight);

        return () => {
            window.removeEventListener('resize', updateHeaderHeight);
            window.removeEventListener('scroll', updateHeaderHeight);
        };
    }, []);
    return (
        <>
            {!hideIcons && (
                <div className="flex flex-1 items-center lg:hidden">
                    <button
                        type="button"
                        onClick={onMobileMenuOpen}
                        className="-ml-2 rounded-md bg-white p-2 text-gray-400"
                    >
                        <span className="sr-only">Open menu</span>
                        <Bars3Icon aria-hidden="true" className="size-6" />
                    </button>

                    <button
                        onClick={onSearchOpen}
                        className="ml-2 p-2 text-gray-400 hover:text-gray-500"
                    >
                        <span className="sr-only">Search</span>
                        <MagnifyingGlassIcon aria-hidden="true" className="size-6" />
                    </button>
                </div>
            )}

            {!hideIcons && (
                <div className="hidden h-full lg:flex">
                    <PopoverGroup className="ml-8">
                        <div className="flex h-full justify-center space-x-8">
                            {navigation.categories.map((category) => (
                                <Popover key={category.name} className="flex">
                                    {({ open, close }) => (
                                        <div
                                            className="relative flex"
                                            onMouseEnter={(e) => {
                                                const button = e.currentTarget.querySelector('button');
                                                if (button && !open) {
                                                    button.click();
                                                }
                                            }}
                                            onMouseLeave={() => {
                                                if (open) {
                                                    close();
                                                }
                                            }}
                                        >
                                            <div className="relative flex">
                                                <PopoverButton
                                                    className="relative z-10 -mb-px flex items-center border-b-2 border-transparent pt-px text-sm font-medium text-gray-700 transition-colors duration-200 ease-out hover:text-gray-800 data-open:border-[#1444bc] data-open:text-[#1444bc] focus:outline-none">
                                                    {category.name}
                                                </PopoverButton>
                                            </div>

                                            <PopoverPanel
                                                transition
                                                className="fixed left-0 right-0 text-gray-500 transition data-closed:opacity-0 data-enter:duration-200 data-enter:ease-out data-leave:duration-150 data-leave:ease-in sm:text-sm"
                                                style={{ top: `${headerHeight}px` }}
                                            >
                                                <div aria-hidden="true"
                                                    className="absolute inset-0 top-1/2 bg-white shadow-sm" />

                                                <div className="relative bg-white">
                                                    <div className="mx-auto max-w-7xl px-8">
                                                        <div className="pt-10 pb-12">
                                                            <ul role="list" className="flex flex-col gap-y-6">
                                                                {Object.entries(category)
                                                                    .filter(([key]) => key !== 'name')
                                                                    .map(([key, item]: [string, any]) => (
                                                                        <li key={item.name}>
                                                                            <PopoverButton as={Link}
                                                                                href={item.href}
                                                                                className="text-base font-medium text-gray-700 hover:text-[#1444bc] transition-colors capitalize"
                                                                            >
                                                                                {item.name}
                                                                            </PopoverButton>
                                                                        </li>
                                                                    ))}
                                                            </ul>
                                                        </div>
                                                    </div>
                                                </div>
                                            </PopoverPanel>
                                        </div>
                                    )}
                                </Popover>
                            ))}

                            {navigation.pages.map((page) => (
                                <Link
                                    key={page.name}
                                    href={page.href}
                                    className="flex items-center text-sm font-medium text-gray-700 hover:text-gray-800"
                                >
                                    {page.name}
                                </Link>
                            ))}
                        </div>
                    </PopoverGroup>
                </div>
            )}
        </>
    );
}
