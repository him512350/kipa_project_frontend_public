'use client';

import {Disclosure, DisclosureButton, DisclosurePanel} from '@headlessui/react';
import {ChevronUpIcon} from '@heroicons/react/24/outline';

const faqs = [
    {
        question: "Shipping Cost",
        answer: "Free standard shipping is provided by Kipa for all orders above HKD250. "
    },
    {
        question: "Estimated Shipping Time",
        answer: "All orders (excluding customised products) will be shipped out within 3-5 business days."
    },
    {
        question: "How to track my order?",
        answer: "A tracking link directing you to the shipper’s portal will be sent to you via email once your order has shipped, or you can view “Order Status” after logging into your account."
    },
    {
        question: "Lost/Damaged Parcel",
        answer: "If the item was sent to your home, ask anyone else living there if they accepted the delivery, please also check if the item has been left with a neighbour."
    }
];

export default function ShippingAndDeliveryPage() {
    return (
        <div className="bg-white">
            <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold tracking-tight text-gray-900 mb-4">
                        Shipping & Delivery
                    </h1>
                    <p className="text-lg text-gray-600">
                        Find answers to common questions about shipping
                    </p>
                </div>

                <div className="mx-auto max-w-3xl mt-8">
                    <div className="space-y-4">
                        {faqs.map((faq, index) => (
                            <Disclosure key={index}>
                                {({open}) => (
                                    <div className="border-b border-gray-200">
                                        <DisclosureButton
                                            className="flex w-full items-center justify-between py-4 text-left transition-colors hover:bg-gray-50 px-4 rounded-lg">
                                            <span className="text-lg font-medium text-gray-900">
                                                {faq.question}
                                            </span>
                                            <ChevronUpIcon
                                                className={`${open ? 'rotate-180 transform' : ''
                                                } h-5 w-5 text-gray-500 transition-transform duration-200`}
                                            />
                                        </DisclosureButton>
                                        <DisclosurePanel className="px-4 pb-4 pt-2">
                                            <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                                                {faq.answer}
                                            </p>
                                        </DisclosurePanel>
                                    </div>
                                )}
                            </Disclosure>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}