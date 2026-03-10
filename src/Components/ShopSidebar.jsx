import React from 'react';
import { FiCheck, FiSearch } from 'react-icons/fi';

function ShopSidebar() {
    const brands = ["Coaster Furniture", "Fusion Dot High Fashion", "Unique Furnitture Restor", "Dream Furnitture Flipping", "Young Repurposed", "Green DIY furniture"];
    const discountOffers = ["20% Cashback", "5% Cashback Offer", "25% Discount Offer"];
    const categories = ["Prestashop", "Magento", "Bigcommerce", "osCommerce", "3dcart", "Bags", "Accessories", "Jewellery", "Watches"];
    const priceRanges = ["$0.00 - $150.00", "$150.00 - $350.00", "$150.00 - $504.00", "$450.00 +"];

    return (
        <div className="text-[#151875] font-sans">

            {/* Product Brand */}
            <div className="mb-10">
                <h3 className="text-xl font-bold underline decoration-2 underline-offset-4 mb-6 text-[#151875]">Product Brand</h3>
                <ul className="space-y-3">
                    {brands.map((brand, idx) => (
                        <li key={idx} className="flex items-center gap-3 text-[#7E81A2] hover:text-[#FB2E86] cursor-pointer">
                            <div className={`w-4 h-4 rounded-sm border md:border-[#E5E0FC] bg-[#E5E0FC] flex items-center justify-center`}>
                                {/* Checkbox simulated */}
                            </div>
                            <span>{brand}</span>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Discount Offer */}
            <div className="mb-10">
                <h3 className="text-xl font-bold underline decoration-2 underline-offset-4 mb-6 text-[#151875]">Discount Offer</h3>
                <ul className="space-y-3">
                    {discountOffers.map((offer, idx) => (
                        <li key={idx} className="flex items-center gap-3 text-[#7E81A2] hover:text-[#FB2E86] cursor-pointer">
                            <div className={`w-4 h-4 rounded-sm border border-[#FFCC2E] bg-opacity-20 flex items-center justify-center`}>
                                <FiCheck size={12} className="text-[#FFCC2E] opacity-0 hover:opacity-100" />
                            </div>
                            <span>{offer}</span>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Rating Item */}
            <div className="mb-10">
                <h3 className="text-xl font-bold underline decoration-2 underline-offset-4 mb-6 text-[#151875]">Rating Item</h3>
                <div className="flex flex-col gap-2">
                    <div className="flex text-[#FFCC2E] text-sm"><span className="text-black mr-2">(2341)</span> ⭐⭐⭐⭐</div>
                    <div className="flex text-[#FFCC2E] text-sm"><span className="text-black mr-2">(1726)</span> ⭐⭐⭐</div>
                    <div className="flex text-[#FFCC2E] text-sm"><span className="text-black mr-2">(258)</span> ⭐⭐</div>
                </div>
            </div>

            {/* Categories */}
            <div className="mb-10">
                <h3 className="text-xl font-bold underline decoration-2 underline-offset-4 mb-6 text-[#151875]">Categories</h3>
                <ul className="space-y-3">
                    {categories.map((cat, idx) => (
                        <li key={idx} className="flex items-center gap-3 text-[#7E81A2] hover:text-[#FB2E86] cursor-pointer">
                            <div className={`w-4 h-4 rounded-sm border md:border-[#E5E0FC] bg-[#FFCC2E] bg-opacity-20 flex items-center justify-center`}></div>
                            <span>{cat}</span>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Price Filter */}
            <div className="mb-10">
                <h3 className="text-xl font-bold underline decoration-2 underline-offset-4 mb-6 text-[#151875]">Price Filter</h3>
                <ul className="space-y-3">
                    {priceRanges.map((range, idx) => (
                        <li key={idx} className="flex items-center gap-3 text-[#7E81A2] hover:text-[#FB2E86] cursor-pointer">
                            <div className={`w-4 h-4 rounded-sm border border-[#FFCC2E] flex items-center justify-center`}></div>
                            <span>{range}</span>
                        </li>
                    ))}
                </ul>
                <div className="mt-4 relative">
                    <input type="text" placeholder="$10.00 - 20000$" className="border px-3 py-1 text-sm w-full outline-none text-gray-400" />
                    <FiSearch size={16} className="absolute right-3 top-1.5 text-gray-400" />
                </div>
            </div>

            {/* Filter By Color */}
            <div className="mb-10">
                <h3 className="text-xl font-bold underline decoration-2 underline-offset-4 mb-6 text-[#151875]">Filter By Color</h3>
                <div className="flex gap-2">
                    <div className="w-4 h-4 rounded-full bg-[#5E37FF]"></div>
                    <div className="w-4 h-4 rounded-full bg-[#FF3737]"></div>
                    <div className="w-4 h-4 rounded-full bg-[#37FF37]"></div>
                </div>
            </div>

        </div>
    );
}

export default ShopSidebar;
