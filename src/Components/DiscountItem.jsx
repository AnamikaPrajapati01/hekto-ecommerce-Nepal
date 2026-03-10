import React, { useState, useEffect } from 'react';
import { FiCheck } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { api } from '../api/axios';

function DiscountItem() {
    const [product, setProduct] = useState(null);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await api.get('/product');
                const data = res.data?.data || [];
                setProduct(data.length > 0 ? data[0] : null);
            } catch {
                setProduct(null);
            }
        };
        fetchProduct();
    }, []);

    if (!product) {
        return (
            <div className="py-20 bg-white font-sans">
                <div className="container mx-auto px-4 max-w-7xl text-center text-[#8A91AB]">No products yet. Add products from Admin.</div>
            </div>
        );
    }

    const img = product.image || product.img || '/discountchair.png';
    const title = product.title || product.name;
    const price = product.price;
    const desc = product.description || 'Quality furniture for your home.';

    return (
        <div className="py-20 bg-white font-sans">
            <div className="container mx-auto px-4 max-w-7xl">
                <h2 className="text-4xl font-bold text-[#151875] text-center mb-6">Discount Item</h2>
                <div className="flex flex-col lg:flex-row items-center gap-12">
                    <div className="lg:w-1/2">
                        <h2 className="text-3xl md:text-4xl font-bold text-[#151875] leading-tight mb-4">20% Discount Of All Products</h2>
                        <h3 className="text-[#FB2E86] text-xl mb-6">{title}</h3>
                        <p className="text-[#B7BACB] leading-relaxed mb-8">{desc}</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8 mb-10">
                            <div className="flex items-center gap-2 text-[#B7BACB]"><FiCheck size={16} className="text-[#7569B2]" /> Material expose like metals</div>
                            <div className="flex items-center gap-2 text-[#B7BACB]"><FiCheck size={16} className="text-[#7569B2]" /> Simple neutral colours.</div>
                            <div className="flex items-center gap-2 text-[#B7BACB]"><FiCheck size={16} className="text-[#7569B2]" /> Clear lines and silhouette</div>
                            <div className="flex items-center gap-2 text-[#B7BACB]"><FiCheck size={16} className="text-[#7569B2]" /> Quality construction</div>
                        </div>
                        <Link to={`/product/${product._id}`} className="bg-[#FB2E86] text-white px-10 py-3 rounded-sm font-semibold hover:bg-[#e02676] transition-colors inline-block">Shop Now</Link>
                    </div>
                    <div className="lg:w-1/2 flex justify-center relative">
                        <div className="absolute bg-[#F5E1FC] rounded-full w-[300px] h-[300px] md:w-[450px] md:h-[450px] -z-10 opacity-60"></div>
                        <img src={img} alt={title} className="w-full max-w-[450px] md:max-w-[500px] object-contain relative z-10" />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default DiscountItem;
