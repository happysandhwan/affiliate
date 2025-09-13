'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface FAQItem {
    question: string;
    answer: string;
}

const faqData: FAQItem[] = [
    {
        question: "How do I place an order?",
        answer: "Simply click the 'Add to Cart' button on any product you like. You'll be redirected to our trusted partner stores where you can complete your purchase securely."
    },
    {
        question: "Are the prices on your site accurate?",
        answer: "We strive to keep our prices up-to-date, but prices can change frequently. The final price will be shown on the merchant's website when you complete your purchase."
    },
    {
        question: "What payment methods do you accept?",
        answer: "Payment methods vary by merchant. When you click through to complete your purchase, you'll see all available payment options including credit cards, debit cards, UPI, and more."
    },
    {
        question: "What if I need to return or exchange a product?",
        answer: "Returns and exchanges are handled directly by the merchant where you made your purchase. Each merchant has their own return policy, which you can find on their website."
    }
];

export function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggleFAQ = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h3>

            <div className="space-y-4">
                {faqData.map((faq, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg">
                        <button
                            onClick={() => toggleFAQ(index)}
                            className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                            aria-expanded={openIndex === index}
                            aria-controls={`faq-answer-${index}`}
                        >
                            <span className="font-semibold text-gray-900 pr-4">{faq.question}</span>
                            {openIndex === index ? (
                                <ChevronUp className="w-5 h-5 text-gray-500 flex-shrink-0" />
                            ) : (
                                <ChevronDown className="w-5 h-5 text-gray-500 flex-shrink-0" />
                            )}
                        </button>

                        {openIndex === index && (
                            <div
                                id={`faq-answer-${index}`}
                                className="px-6 pb-4 text-gray-600 leading-relaxed"
                            >
                                {faq.answer}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
