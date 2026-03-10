import React from 'react';
import { FaFacebookF, FaInstagram, FaTwitter } from 'react-icons/fa';

function Footer() {
    return (
        <footer className="bg-[#EEEFFB] pt-20 pb-0 font-sans text-[#8A8FB9]">
            <div className="container mx-auto px-4 max-w-7xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">

                {/* Column 1 */}
                <div className="max-w-xs">
                    <h1 className="text-4xl font-bold text-[#000000] mb-8">Hekto</h1>
                    <div className="flex items-center bg-white/50 rounded-md p-1 mb-8">
                        <input
                            type="email"
                            placeholder="Enter Email Address"
                            className="bg-white px-4 py-2.5 outline-none text-sm text-[#8A8FB9] w-full rounded-l-md"
                        />
                        <button className="bg-[#FB2E86] text-white px-4 py-2.5 rounded-md text-sm font-medium hover:bg-[#e02676] transition-colors whitespace-nowrap">
                            Sign Up
                        </button>
                    </div>
                    <div className="text-sm space-y-2">
                        <p className="font-medium">Contact Info</p>
                        <p>17 Princess Road, London, Greater London NW1 8JR, UK</p>
                    </div>
                </div>

                {/* Column 2 */}
                <div>
                    <h3 className="text-[#000000] font-bold text-xl mb-8">Catagories</h3>
                    <ul className="space-y-4 text-sm">
                        <li><a href="#" className="hover:text-[#FB2E86] transition-colors">Laptops & Computers</a></li>
                        <li><a href="#" className="hover:text-[#FB2E86] transition-colors">Cameras & Photography</a></li>
                        <li><a href="#" className="hover:text-[#FB2E86] transition-colors">Smart Phones & Tablets</a></li>
                        <li><a href="#" className="hover:text-[#FB2E86] transition-colors">Video Games & Consoles</a></li>
                        <li><a href="#" className="hover:text-[#FB2E86] transition-colors">Waterproof Headphones</a></li>
                    </ul>
                </div>

                {/* Column 3 */}
                <div>
                    <h3 className="text-[#000000] font-bold text-xl mb-8">Customer Care</h3>
                    <ul className="space-y-4 text-sm">
                        <li><a href="#" className="hover:text-[#FB2E86] transition-colors">My Account</a></li>
                        <li><a href="#" className="hover:text-[#FB2E86] transition-colors">Discount</a></li>
                        <li><a href="#" className="hover:text-[#FB2E86] transition-colors">Returns</a></li>
                        <li><a href="#" className="hover:text-[#FB2E86] transition-colors">Orders History</a></li>
                        <li><a href="#" className="hover:text-[#FB2E86] transition-colors">Order Tracking</a></li>
                    </ul>
                </div>

                {/* Column 4 */}
                <div>
                    <h3 className="text-[#000000] font-bold text-xl mb-8">Pages</h3>
                    <ul className="space-y-4 text-sm">
                        <li><a href="#" className="hover:text-[#FB2E86] transition-colors">Blog</a></li>
                        <li><a href="#" className="hover:text-[#FB2E86] transition-colors">Browse the Shop</a></li>
                        <li><a href="#" className="hover:text-[#FB2E86] transition-colors">Category</a></li>
                        <li><a href="#" className="hover:text-[#FB2E86] transition-colors">Pre-Built Pages</a></li>
                        <li><a href="#" className="hover:text-[#FB2E86] transition-colors">Visual Composer Elements</a></li>
                        <li><a href="#" className="hover:text-[#FB2E86] transition-colors">WooCommerce Pages</a></li>
                    </ul>
                </div>

            </div>

            {/* Bottom Bar */}
            <div className="bg-[#E7E4F8] py-4">
                <div className="container mx-auto px-4 max-w-7xl flex flex-col md:flex-row justify-between items-center text-[#9DA0AE] text-sm">
                    <p>©Webecy - All Rights Reserved</p>
                    <div className="flex gap-4 mt-4 md:mt-0">
                        <div className="bg-[#151875] text-white p-2 rounded-full cursor-pointer hover:bg-[#FB2E86] transition-all">
                            <FaFacebookF size={14} />
                        </div>
                        <div className="bg-[#151875] text-white p-2 rounded-full cursor-pointer hover:bg-[#FB2E86] transition-all">
                            <FaInstagram size={14} />
                        </div>
                        <div className="bg-[#151875] text-white p-2 rounded-full cursor-pointer hover:bg-[#FB2E86] transition-all">
                            <FaTwitter size={14} />
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
