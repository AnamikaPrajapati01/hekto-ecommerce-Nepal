import React from 'react';
import PageHeader from '../Components/PageHeader';
import Logos from '../Components/Logos';

function Contact() {
    return (
        <div className="bg-white font-sans">

            <div className="container mx-auto px-5 py-20 max-w-7xl mb-24">
                {/* Top Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-12 mb-32">
                    {/* Information About us */}
                    <div>
                        <h2 className="text-4xl font-bold text-[#151875] mb-6">Information About us</h2>
                        <p className="text-[#8A8FB9] leading-[30px] mb-8 font-medium">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris tellus porttitor purus,
                            et volutpat sit. Donec vel viverra mauris. Aliquam nec sem nec dui dictum luctus.
                            Acumuan faucibus vitae lobortis quis biben dum quam.
                        </p>
                        <div className="flex gap-4">
                            <div className="w-6 h-6 rounded-full bg-[#5625DF]"></div>
                            <div className="w-6 h-6 rounded-full bg-[#FF27B7]"></div>
                            <div className="w-6 h-6 rounded-full bg-[#37DAF3]"></div>
                        </div>
                    </div>

                    {/* Contact Way */}
                    <div>
                        <h2 className="text-4xl font-bold text-[#151875] mb-10">Contact Way</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-10 gap-x-12">
                            {/* Tel & Mail */}
                            <div className="flex items-center gap-4">
                                <div className="w-11 h-11 rounded-full bg-[#5726DF] flex-shrink-0"></div>
                                <div className="text-[#8A8FB9] text-base font-semibold leading-relaxed">
                                    <p>Tel: 877-67-88-99</p>
                                    <p>E-Mail: shop@store.com</p>
                                </div>
                            </div>
                            {/* Support Forum */}
                            <div className="flex items-center gap-4">
                                <div className="w-11 h-11 rounded-full bg-[#FB2E86] flex-shrink-0"></div>
                                <div className="text-[#8A8FB9] text-base font-semibold leading-relaxed">
                                    <p>Support Forum</p>
                                    <p>For over 24hr</p>
                                </div>
                            </div>
                            {/* Address */}
                            <div className="flex items-center gap-4">
                                <div className="w-11 h-11 rounded-full bg-[#FFB265] flex-shrink-0"></div>
                                <div className="text-[#8A8FB9] text-base font-semibold leading-relaxed">
                                    <p>20 Margaret st, London</p>
                                    <p>Great Britain, 3NM98-LK</p>
                                </div>
                            </div>
                            {/* Shipping */}
                            <div className="flex items-center gap-4">
                                <div className="w-11 h-11 rounded-full bg-[#1BE982] flex-shrink-0"></div>
                                <div className="text-[#8A8FB9] text-base font-semibold leading-relaxed">
                                    <p>Free standard shipping</p>
                                    <p>on all orders.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="flex flex-col lg:flex-row gap-x-16 gap-y-12 items-start mt-20">
                    {/* Get In Touch */}
                    <div className="lg:w-1/2">
                        <h2 className="text-4xl font-bold text-[#151875] mb-6">Get In Touch</h2>
                        <p className="text-[#8A8FB9] mb-10 leading-[30px] font-medium max-w-lg">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris tellus porttitor purus,
                            et volutpat sit. Donec vel viverra mauris.
                        </p>

                        <form className="space-y-8 mt-12">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <input
                                    type="text"
                                    placeholder="Your Name*"
                                    className="w-full border border-[#A1A8C1] rounded-sm py-4 px-4 outline-none text-[#8A8FB9] placeholder-[#8A8FB9] focus:border-[#FB2E86] transition-colors"
                                />
                                <input
                                    type="email"
                                    placeholder="Your E-mail"
                                    className="w-full border border-[#A1A8C1] rounded-sm py-4 px-4 outline-none text-[#8A8FB9] placeholder-[#8A8FB9] focus:border-[#FB2E86] transition-colors"
                                />
                            </div>
                            <input
                                type="text"
                                placeholder="Subject*"
                                className="w-full border border-[#A1A8C1] rounded-sm py-4 px-4 outline-none text-[#8A8FB9] placeholder-[#8A8FB9] focus:border-[#FB2E86] transition-colors"
                            />
                            <textarea
                                placeholder="Type Your Message*"
                                rows="6"
                                className="w-full border border-[#A1A8C1] rounded-sm py-4 px-4 outline-none text-[#8A8FB9] placeholder-[#8A8FB9] focus:border-[#FB2E86] transition-colors resize-none"
                            ></textarea>
                            <button className="bg-[#FB2E86] text-white px-10 py-3 rounded-sm font-semibold text-lg hover:bg-[#e02676] transition-colors shadow-sm">
                                Send Mail
                            </button>
                        </form>
                    </div>

                    {/* Illustration */}
                    <div className="lg:w-1/2 w-full flex justify-center lg:pt-10">
                        <div className="w-full max-w-lg">
                            <img
                                src="https://img.freepik.com/free-vector/contact-us-concept-illustration_114360-2299.jpg"
                                alt="Contact Illustration"
                                className="w-full h-auto"
                            />
                        </div>
                    </div>
                </div>
            </div>

            <div className="py-20">
                <Logos />
            </div>
        </div>
    );
}

export default Contact;
