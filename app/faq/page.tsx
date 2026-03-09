'use client';

import {Disclosure, DisclosureButton, DisclosurePanel} from '@headlessui/react';
import {ChevronUpIcon} from '@heroicons/react/24/outline';

const faqs = [
    {
        question: "Why is my tracking number not valid?",
        answer: "If this is the case, SF Express has already picked up the parcel yet their website have not update the latest status yet. Please wait for another 1-2 days and check on the SF# again."
    },
    {
        question: "Not receiving a confirmation email?",
        answer: "Please be sure to check your spam/junk folder of your mailbox. If there is still no confirmation email found, please email us at info@kipa.com for further assistance."
    },
    {
        question: "Forgot to enter a promotion code when you checkout?",
        answer: "Please send us an email at info@kipa.com along with your order number and the promotional code you would like to apply. We will try our best to revoke the order and apply the discount for you if it is applicable.\n\nHowever, we will not be able to make adjustments after 7 days of purchasing."
    },
    {
        question: "Why does the discount did not apply to my order?",
        answer: "The 20% off second strap discount will be automatically applied to your order during checkout.\n\nOnly one discount could be applied per order. (e.g. second strap discount cannot be applied with other discounts at the same time).\n\nPlease note that all collaboration items are excluded from any available discounts.\n\nIn case the discount did not apply itself or you have any other question about discount/promotion, please contact us at info@kipa.com."
    },
    {
        question: "What is your return policy?",
        answer: "We offer a 30-day return policy for all unused items in original packaging. Please contact us at info@kipa.com to initiate a return."
    },
    {
        question: "How long does shipping take?",
        answer: "Standard shipping typically takes 5-7 business days. Express shipping is available and takes 2-3 business days. Free shipping is available for orders over $250."
    },
    {
        question: "Do you ship internationally?",
        answer: "Yes, we ship to most countries worldwide. Shipping costs and delivery times vary by location. Please check our shipping page for more details."
    },
    {
        question: "How can I track my order?",
        answer: "Once your order ships, you'll receive a tracking number via email. You can use this number to track your package on the carrier's website."
    }
];

export default function FAQPage() {
    return (
        <div className="bg-white">
            <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold tracking-tight text-gray-900 mb-4">
                        Frequently Asked Questions
                    </h1>
                    <p className="text-lg text-gray-600">
                        Find answers to common questions about orders, shipping, and returns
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