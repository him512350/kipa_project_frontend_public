'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import MobileMenu from './MobileMenu';
import DesktopNavigation from './DesktopNavigation';
import TopBanner from './TopBanner';
import Logo from './Logo';
import UserActions from './UserActions';
import SearchModal from '@/src/components/modal/SearchModal';

export default function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [searchModalOpen, setSearchModalOpen] = useState(false);
    const pathname = usePathname();

    const hideIcons = pathname === '/cart' || pathname === '/checkout' || pathname === '/order-success';

    return (
        <div className="bg-white">
            {!hideIcons && (
                <MobileMenu
                    isOpen={mobileMenuOpen}
                    onClose={() => setMobileMenuOpen(false)}
                />
            )}

            <SearchModal
                isOpen={searchModalOpen}
                onClose={() => setSearchModalOpen(false)}
            />

            <header className="relative z-10">
                <nav aria-label="Top">
                    <TopBanner />

                    <div className="bg-white">
                        <div className="border-b border-gray-200">
                            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                                <div className="flex h-16 items-center justify-between">
                                    <Logo className="hidden lg:flex lg:items-center" />

                                    <DesktopNavigation
                                        hideIcons={hideIcons}
                                        onMobileMenuOpen={() => setMobileMenuOpen(true)}
                                        onSearchOpen={() => setSearchModalOpen(true)}
                                    />

                                    <Logo className="lg:hidden" />

                                    <UserActions
                                        hideIcons={hideIcons}
                                        onSearchOpen={() => setSearchModalOpen(true)}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </nav>
            </header>
        </div>
    );
}
