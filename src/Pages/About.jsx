import React from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../Components/PageHeader';
import { FiTruck, FiAward, FiHeadphones, FiDollarSign } from 'react-icons/fi';

function About() {
    const features = [
        {
            id: 1,
            title: 'Free Delivery',
            icon: <FiTruck size={40} className="text-[#FFA454]" />,
            desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Massa purus gravida.'
        },
        {
            id: 2,
            title: '100% Cash Back',
            icon: <FiDollarSign size={40} className="text-[#FB2E86]" />,
            desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Massa purus gravida.'
        },
        {
            id: 3,
            title: 'Quality Product',
            icon: <FiAward size={40} className="text-[#FFA454]" />,
            desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Massa purus gravida.'
        },
        {
            id: 4,
            title: '24/7 Support',
            icon: <FiHeadphones size={40} className="text-[#FB2E86]" />,
            desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Massa purus gravida.'
        }
    ];

    const clients = [
        { id: 1, name: 'Selina Gomez', role: 'Ceo At Webecy LTD', img: '/clint1.jpg' },
        { id: 2, name: 'John Doe', role: 'Marketing Manager', img: '/clint2.jpg' },
        { id: 3, name: 'Jane Smith', role: 'Product Designer', img: '/clint3.jpg' }
    ];

    return (
        <div className="bg-white font-sans">


            {/* Intro Section */}
            <div className="py-20">
                <div className="container mx-auto px-4 max-w-7xl flex flex-col lg:flex-row items-center gap-12">
                    <div className="lg:w-1/2 relative">
                        {/* Blue background shadow effect */}
                        <div className="absolute inset-0 bg-[#2F1AC4] translate-x-4 translate-y-4 rounded-md -z-10"></div>
                        <div className="h-[400px] rounded-md overflow-hidden shadow-xl">
                            <img
                                src="/about.jpg"
                                alt="Business Meeting"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>
                    <div className="lg:w-1/2">
                        <h2 className="text-4xl font-bold text-[#151875] mb-6 leading-tight">
                            Know About Our Ecommerce <br /> Business, History
                        </h2>
                        <p className="text-[#8A8FB9] mb-8 leading-relaxed max-w-xl">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mattis neque ultrices mattis aliquam, malesuada diam est. Malesuada sem tristique amet erat vitae eget dolor lobortis. Accumsan faucibus vitae lobortis quis bibendum quam.
                        </p>
                        <Link to="/contact">
                            <button className="bg-[#FB2E86] text-white px-8 py-3 rounded-sm font-semibold hover:bg-[#e02676] transition-all transform hover:scale-105 shadow-lg">
                                Contact us
                            </button>
                        </Link>
                    </div>
                </div>
            </div>

            {/* Features Section */}
            <div className="py-20">
                <div className="container mx-auto px-4 max-w-7xl text-center">
                    <h2 className="text-4xl font-bold text-[#000000] mb-16">Our Features</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {features.map((feature) => (
                            <div key={feature.id} className="bg-white shadow-lg p-10 rounded-sm hover:border-b-4 hover:border-[#FF9100] transition-all group">
                                <div className="flex justify-center mb-6 transform group-hover:scale-110 transition-transform">
                                    {feature.icon}
                                </div>
                                <h3 className="text-[#151875] font-bold text-xl mb-4">{feature.title}</h3>
                                <p className="text-[#151875] text-opacity-30 font-bold leading-relaxed">
                                    {feature.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Testimonial Section */}
            <div className="py-20 bg-[#FBFBFF]">
                <div className="container mx-auto px-4 max-w-7xl text-center">
                    <h2 className="text-4xl font-bold text-[#000000] mb-12">Our Client Say!</h2>

                    <div className="mb-8">
                        {/* Client Photos */}
                        <div className="flex justify-center gap-4 mb-6">
                            {clients.map((client, idx) => (
                                <div key={client.id} className={`w-14 h-14 rounded-sm overflow-hidden border-2 cursor-pointer transition-all ${idx === 0 ? 'border-[#FB2E86] scale-110 -translate-y-2' : 'border-transparent opacity-60'}`}>
                                    <img src={client.img} alt={client.name} className="w-full h-full object-cover" />
                                </div>
                            ))}
                        </div>

                        <div className="max-w-2xl mx-auto">
                            <h3 className="text-[#151875] font-bold text-2xl mb-1">{clients[0].name}</h3>
                            <p className="text-[#8A8FB9] text-sm mb-6">{clients[0].role}</p>
                            <p className="text-[#8A8FB9] leading-relaxed font-medium">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Non duis ultrices quam vel dui sollicitudin aliquet id arcu. Nam vitae a enim nunc, sed sapien egestas ac nam. Tristique ultrices accumsan pretium egestas scelerisque.
                            </p>
                        </div>
                    </div>

                    {/* Pagination Dots */}
                    <div className="flex justify-center gap-2">
                        <div className="w-6 h-1 bg-[#FB2E86] rounded-full"></div>
                        <div className="w-4 h-1 bg-[#FEBAD7] rounded-full"></div>
                        <div className="w-4 h-1 bg-[#FEBAD7] rounded-full"></div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default About;
