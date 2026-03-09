'use client';

import { useState } from 'react';
import Link from "next/link";
import SubscriptionModal from '@/src/components/modal/SubscriptionModal';
import Logo from "@/src/components/layout/Header/Logo";


const footerNavigation = {
    support: [
        { name: 'Shipping & Delivery', href: '/shipping-and-delivery' },
        { name: 'FAQs', href: '/faq' },
    ],
    aboutUs: [
        { name: 'Our Story', href: '/our-story' },
        { name: 'About Kipa Wares System ™', href: '/about-kipa-wares-system' },
    ],
    contact: [
        { name: 'Email: info@kipa.com' },
        { name: 'Service Hours: Monday to Friday, 10:00 AM – 6:00 PM' },
    ],
    bottomLinks: [
        { name: 'Privacy Policy', href: '/privacy-policy' },
        { name: 'Terms of Use', href: '/terms-of-use' },
    ],
}


export default function Footer() {
    const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);

    const handleSubscribe = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setShowSubscriptionModal(true);
    };

    return (
        <>
            <SubscriptionModal
                isOpen={showSubscriptionModal}
                onClose={() => setShowSubscriptionModal(false)}
            />

            <footer aria-labelledby="footer-heading" className="bg-white">
                <h2 id="footer-heading" className="sr-only">
                    Footer
                </h2>
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="border-t border-gray-200">
                        <div className="pt-16 pb-20">
                            <div className="md:flex md:justify-center">
                                <Logo />
                                {/*<svg aria-hidden="true" focusable="false" role="presentation" width="6rem"*/}
                                {/*     viewBox="0 0 110 54">*/}
                                {/*    <path className="logo-Kipa__top"*/}
                                {/*          d="M60.6 15.4h5.2L54.9.6 44 15.4h5.3l5.6-7.7 5.7 7.7z"></path>*/}
                                {/*    <path className="logo-Kipa__name"*/}
                                {/*          d="M63.9 42.3c0 1 .2 1.8.6 2.4.5.8 1.2 1.2 2.1 1.2s1.6-.4 2.1-1.2c.4-.7.6-1.5.6-2.4 0-1-.2-1.8-.6-2.4-.5-.8-1.2-1.2-2.1-1.2s-1.6.4-2.1 1.2c-.4.6-.6 1.4-.6 2.4m-4.4 0c0-2 .7-3.6 2-5 1.3-1.3 3-2 5.1-2s3.8.7 5.1 2c1.3 1.3 2 3 2 5s-.7 3.6-2 4.9c-1.3 1.3-3 2-5.1 2s-3.8-.7-5.1-2-2-2.9-2-4.9M83.8 42c0-.9-.2-1.7-.6-2.3-.5-.7-1.2-1-2.1-1s-1.6.3-2 1c-.4.6-.5 1.3-.5 2.2s.2 1.6.6 2.1c.5.6 1.1 1 2 1s1.6-.3 2.1-.9c.3-.5.5-1.2.5-2.1m4.2-6.2v11.5c0 4.1-2.2 6.2-6.7 6.2-1.8 0-3.3-.3-4.3-.8-1.3-.7-2.1-1.8-2.3-3.4h4.4c.2.9 1 1.4 2.4 1.4 1 0 1.6-.3 2-.9.2-.4.4-1.2.4-2.1v-1.2h-.1c-.9 1.3-2 1.9-3.6 1.9-2 0-3.5-.6-4.5-1.9-1-1.1-1.4-2.7-1.4-4.6 0-1.8.5-3.3 1.5-4.5 1.1-1.3 2.6-1.9 4.4-1.9 1.6 0 2.8.7 3.6 2h.1v-1.6H88v-.1zM14.6 42.3c0 1 .2 1.8.6 2.4.5.8 1.2 1.2 2.1 1.2s1.6-.4 2.1-1.2c.4-.7.6-1.5.6-2.4 0-1-.2-1.8-.6-2.4-.5-.8-1.2-1.2-2.1-1.2s-1.6.4-2.1 1.2c-.4.6-.6 1.4-.6 2.4m-4.4 0c0-2 .7-3.6 2-5 1.3-1.3 3-2 5.1-2s3.8.7 5.1 2c1.3 1.3 2 3 2 5s-.7 3.6-2 4.9c-1.3 1.3-3 2-5.1 2s-3.8-.7-5.1-2-2-2.9-2-4.9M31.9 38.7c-.7 0-1.3.2-1.8.7-.6.6-.9 1.5-.9 2.8 0 2.5.9 3.8 2.7 3.8.9 0 1.6-.4 2.1-1.2.4-.7.6-1.5.6-2.6 0-1-.2-1.8-.6-2.4-.5-.8-1.2-1.1-2.1-1.1m-7 14.5V35.8h4.2v1.5h.1c.9-1.3 2.1-1.9 3.7-1.9 2 0 3.5.7 4.6 2.2 1 1.3 1.4 3 1.4 5 0 1.8-.5 3.4-1.4 4.6-1.1 1.4-2.5 2-4.3 2-1.6 0-2.9-.6-3.9-1.8h-.1v5.8h-4.3zM43.8 42.3c0 1 .2 1.8.6 2.4.5.8 1.2 1.2 2.1 1.2.9 0 1.6-.4 2.1-1.2.4-.7.6-1.5.6-2.4 0-1-.2-1.8-.6-2.4-.5-.8-1.2-1.2-2.1-1.2-.9 0-1.6.4-2.1 1.2-.4.6-.6 1.4-.6 2.4m-4.4 0c0-2 .7-3.6 2-5 1.3-1.3 3-2 5.1-2s3.8.7 5.1 2 2 3 2 5-.7 3.6-2 4.9c-1.3 1.3-3 2-5.1 2s-3.8-.7-5.1-2c-1.4-1.3-2-2.9-2-4.9M99.3 41h5.5c0-.7-.3-1.4-.8-1.9s-1.1-.8-1.8-.8c-.8 0-1.4.2-1.9.7s-.9 1.1-1 2m9.9 2.4h-9.9c0 .9.3 1.6.8 2.2.5.5 1.3.8 2.2.8 1.3 0 2.1-.5 2.5-1.4h4.1c-.4 1.4-1.2 2.5-2.5 3.3-1.2.7-2.6 1-4.2 1-2.2 0-4-.6-5.3-1.8-1.4-1.2-2.1-3-2.1-5.1 0-2 .7-3.6 2.2-4.9 1.4-1.3 3.1-1.9 5.1-1.9 2.3 0 4.1.8 5.4 2.3 1.2 1.2 1.8 3.1 1.7 5.5M89.4 35.8h4.4v13.1h-4.4V35.8zm4.4-1.7h-4.4v-3.3h4.4v3.3z"></path>*/}
                                {/*    <path className="logo-Kipa__name"*/}
                                {/*          d="M10.2 35.8v2.8H7.5v6c0 .8.5 1.3 1.6 1.3h1.2v3.2c-.2 0-.6 0-1.2.1-.6-.2-1-.2-1.3-.2-1.9 0-3.1-.3-3.8-1-.6-.6-1-1.9-1-3.7v-5.8H.8v-2.8H3v-4h4.4v4l2.8.1zM54.3 30.8h4.4v18h-4.4v-18z"></path>*/}
                                {/*</svg>*/}
                            </div>


                            <div className="mt-16 space-y-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 md:gap-8 md:space-y-0">
                                <div>
                                    <h3 className="text-sm font-medium text-gray-900">Support</h3>
                                    <ul role="list" className="mt-6 space-y-6">
                                        {footerNavigation.support.map((item) => (
                                            <li key={item.name} className="text-sm">
                                                <Link href={item.href}
                                                      className="text-gray-500 hover:text-gray-600">
                                                    {item.name}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div>
                                    <h3 className="text-sm font-medium text-gray-900">About Us</h3>
                                    <ul role="list" className="mt-6 space-y-6">
                                        {footerNavigation.aboutUs.map((item) => (
                                            <li key={item.name} className="text-sm">
                                                <Link href={item.href}
                                                      className="text-gray-500 hover:text-gray-600">
                                                    {item.name}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div>
                                    <h3 className="text-sm font-medium text-gray-900">Contact</h3>
                                    <ul role="list" className="mt-6 space-y-6">
                                        {footerNavigation.contact.map((item) => (
                                            <li key={item.name} className="text-sm text-gray-500">
                                                {item.name}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>


                        </div>
                    </div>

                    <div
                        className="mt-0 border-t border-b border-gray-500 py-8 lg:flex lg:items-center lg:justify-between">
                        <div>
                            <h3 className="text-sm/6 font-semibold text-black">Stay Tuned.</h3>
                            <p className="mt-2 text-sm/6 text-black">
                                Subscribe for early access, exclusive offers and more.
                            </p>
                        </div>
                        <form className="mt-6 sm:flex sm:max-w-md lg:mt-0" onSubmit={handleSubscribe}>
                            <label htmlFor="email-address" className="sr-only">
                                Email address
                            </label>
                            <input
                                id="email-address"
                                name="email-address"
                                type="email"
                                required
                                placeholder="Enter your email"
                                autoComplete="email"
                                className="w-full min-w-0 rounded-md bg-white/5 px-3 py-1.5 text-base text-black outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-gray-600 sm:w-56 sm:text-sm/6"
                            />
                            <div className="mt-4 sm:mt-0 sm:ml-4 sm:shrink-0">
                                <button
                                    type="submit"
                                    className="flex w-full items-center justify-center rounded-md bg-[#1444bc] px-3 py-2 text-sm font-semibold text-white shadow-xs hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1444bc]"
                                >
                                    Subscribe
                                </button>
                            </div>
                        </form>
                    </div>

                    <div className="py-10 md:flex md:items-center md:justify-between">
                        <div className="text-center md:text-left">
                            <p className="text-sm text-gray-500">&copy; 2026 All Rights Reserved</p>
                        </div>

                        <div className="mt-4 flex items-center justify-center md:mt-0">
                            <div className="flex space-x-8">
                                {footerNavigation.bottomLinks.map((item) => (
                                    <Link key={item.name} href={item.href}
                                          className="text-sm text-gray-500 hover:text-gray-600">
                                        {item.name}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    )
}