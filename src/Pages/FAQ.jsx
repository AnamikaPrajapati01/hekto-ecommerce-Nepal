import React from 'react';
import PageHeader from '../Components/PageHeader';
import Logos from '../Components/Logos';

function FAQ() {
    const faqData = [
        {
            question: "Eu dictumst cum at sed euismod condimentum?",
            answer: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Tincidunt sed tristique mollis vitae, consequat gravida sagittis."
        },
        {
            question: "Magna bibendum est fermentum eros.",
            answer: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Tincidunt sed tristique mollis vitae, consequat gravida sagittis."
        },
        {
            question: "Odio muskana hak eris conseekin sceleton?",
            answer: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Tincidunt sed tristique mollis vitae, consequat gravida sagittis."
        },
        {
            question: "Elit id blandit sabara boi velit gua mare?",
            answer: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Tincidunt sed tristique mollis vitae, consequat gravida sagittis."
        }
    ];

    return (
        <div className="bg-white font-sans">

            <div className="container mx-auto px-4 max-w-7xl py-20 mb-20">
                <div className="flex flex-col lg:flex-row gap-16">
                    {/* General Information Section */}
                    <div className="lg:w-1/2">
                        <h2 className="text-4xl font-bold text-[#1D3178] mb-12">Generel Information</h2>
                        <div className="space-y-12">
                            {faqData.map((item, index) => (
                                <div key={index}>
                                    <h3 className="text-lg font-bold text-[#1D3178] mb-4">{item.question}</h3>
                                    <p className="text-[#A1ABCC] leading-relaxed">
                                        {item.answer}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Ask a Question Section */}
                    <div className="lg:w-1/2">
                        <div className="bg-[#F8F8FD] p-10 rounded-sm">
                            <h2 className="text-2xl font-bold text-[#1D3178] mb-8">Ask a Question</h2>
                            <form className="space-y-6">
                                <input
                                    type="text"
                                    placeholder="Your Name*"
                                    className="w-full border border-[#DCDDE1] bg-white py-3 px-4 outline-none text-[#A1ABCC] focus:border-[#FB2E86] transition-colors"
                                />
                                <input
                                    type="text"
                                    placeholder="Subject*"
                                    className="w-full border border-[#DCDDE1] bg-white py-3 px-4 outline-none text-[#A1ABCC] focus:border-[#FB2E86] transition-colors"
                                />
                                <textarea
                                    placeholder="Type Your Message*"
                                    rows="6"
                                    className="w-full border border-[#DCDDE1] bg-white py-3 px-4 outline-none text-[#A1ABCC] focus:border-[#FB2E86] transition-colors resize-none"
                                ></textarea>
                                <button className="bg-[#FB2E86] text-white px-10 py-3 rounded-sm font-bold hover:bg-[#e02676] transition-colors">
                                    Send Mail
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>

            {/* Logos Bar */}
            <div className="py-20">
                <Logos />
            </div>
        </div>
    );
}

export default FAQ;
