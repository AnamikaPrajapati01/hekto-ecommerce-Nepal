import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/axios';

function UniqueFeatures() {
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

    const img = product?.image || product?.img || '/sofa.png';
    const title = product?.title || product?.name || 'Featured Product';
    const price = product?.price;

    return (
        <div className="py-12 bg-[#F1F0FF] font-sans">
            <div className="container mx-auto px-4 max-w-7xl flex flex-col md:flex-row items-center gap-12">
                <div className="md:w-1/2 flex justify-center relative">
                    <div className="absolute bg-[#F5E1FC] rounded-full w-[300px] h-[300px] md:w-[400px] md:h-[400px] -z-10 opacity-60"></div>
                    <img src={img} alt={title} className="w-full max-w-[400px] md:max-w-[450px] object-contain relative z-10" />
                </div>
                <div className="md:w-1/2">
                    <h2 className="text-3xl md:text-4xl font-bold text-[#151875] leading-tight mb-8">Unique Features Of latest & Trending Products</h2>
                    <ul className="space-y-4 mb-10">
                        <li className="flex items-start gap-4">
                            <div className="w-3 h-3 rounded-full bg-[#FB2E86] mt-2 flex-shrink-0"></div>
                            <p className="text-[#ACABC3] font-medium text-base">All frames constructed with hardwood solids and laminates</p>
                        </li>
                        <li className="flex items-start gap-4">
                            <div className="w-3 h-3 rounded-full bg-[#2B2BF5] mt-2 flex-shrink-0"></div>
                            <p className="text-[#ACABC3] font-medium text-base">Reinforced with double wood dowels, glue, screw - nails corner blocks</p>
                        </li>
                        <li className="flex items-start gap-4">
                            <div className="w-3 h-3 rounded-full bg-[#2BF5CC] mt-2 flex-shrink-0"></div>
                            <p className="text-[#ACABC3] font-medium text-base">Arms, backs and seats are structurally reinforced</p>
                        </li>
                    </ul>
                    <div className="flex items-center gap-6">
                        <Link to="/shop" className="bg-[#FB2E86] text-white px-8 py-3 rounded-sm font-semibold hover:bg-[#e02676] transition-colors">Add To Cart</Link>
                        {product && (
                            <Link to={`/product/${product._id}`} className="text-[#151875] text-sm">
                                <p className="font-bold">{title}</p>
                                <p>${typeof price === 'number' ? price.toFixed(2) : price}</p>
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default UniqueFeatures;
