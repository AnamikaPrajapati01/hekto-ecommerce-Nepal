import React from 'react';
import { FiTruck, FiPhoneCall } from 'react-icons/fi';
import { MdVerified, MdSecurity } from 'react-icons/md';

function ShopexOffer() {
    const offers = [
        {
            id: 1,
            title: '24/7 Support',
            desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Massa purus gravida.',
            icon: <FiTruck size={48} className="text-[#FFA454]" />,
        },
        {
            id: 2,
            title: '24/7 Support',
            desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Massa purus gravida.',
            icon: <FiPhoneCall size={48} className="text-[#FB2E86]" />,
        },
        {
            id: 3,
            title: '24/7 Support',
            desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Massa purus gravida.',
            icon: <MdVerified size={48} className="text-[#FFA454]" />,
        },
        {
            id: 4,
            title: '24/7 Support',
            desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Massa purus gravida.',
            icon: <MdSecurity size={48} className="text-[#FB2E86]" />,
        },
    ];

    return (
        <div className="py-12 bg-white font-sans">
            <div className="container mx-auto px-4 max-w-7xl">
                <h2 className="text-4xl font-bold text-[#151875] text-center mb-10">What Shopex Offer!</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {offers.map((offer) => (
                        <div key={offer.id} className="bg-white shadow-lg p-8 text-center rounded-sm hover:border-b-2 hover:border-[#FF9100] transition-all">
                            <div className="flex justify-center mb-4">
                                {offer.icon}
                            </div>
                            <h3 className="text-[#151875] font-bold text-2xl mb-3">{offer.title}</h3>
                            <p className="text-[#151875] text-opacity-30 font-bold leading-relaxed">
                                {offer.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default ShopexOffer;
