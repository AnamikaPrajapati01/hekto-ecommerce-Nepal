import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/axios';

function TopCategories() {
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [catRes, prodRes] = await Promise.all([api.get('/category'), api.get('/product')]);
                const cats = catRes.data?.data || [];
                const prods = prodRes.data?.data || [];
                const withProduct = cats.map((c) => {
                    const firstProduct = prods.find((p) => p.category?._id === c._id || p.category === c._id);
                    return {
                        _id: c._id,
                        title: c.title,
                        img: c.image || firstProduct?.image || firstProduct?.img || '/top1.png',
                        price: firstProduct?.price,
                    };
                });
                setCategories(withProduct.length > 0 ? withProduct : [{ _id: 1, title: 'All Products', img: '/top1.png', price: null }]);
            } catch {
                setCategories([{ _id: 1, title: 'All Products', img: '/top1.png', price: null }]);
            }
        };
        fetchData();
    }, []);

    return (
        <div className="py-20 bg-white font-sans">
            <div className="container mx-auto px-4 max-w-7xl text-center">
                <h2 className="text-4xl font-bold text-[#151875] mb-12">Top Categories</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
                    {categories.map((cat) => (
                        <Link key={cat._id} to="/shop" className="group cursor-pointer">
                            <div className="bg-[#F6F7FB] rounded-full w-[300px] h-[300px] mx-auto flex items-center justify-center relative shadow-sm group-hover:shadow-xl transition-all duration-300">
                                <img src={cat.img} alt={cat.title} className="h-48 object-contain hover:scale-110 transition-transform duration-300" />
                                <div className="absolute inset-0 rounded-full border-l-4 border-transparent group-hover:border-[#9877E7] transition-all duration-300 -translate-x-2 -translate-y-2 opacity-0 group-hover:opacity-100 w-full h-full"></div>
                                <div className="absolute bottom-6 bg-[#08D15F] text-white text-xs px-3 py-1.5 rounded-sm opacity-0 group-hover:opacity-100 transition-opacity">View Shop</div>
                            </div>
                            <div className="mt-6">
                                <h3 className="text-[#151875] text-xl font-medium mb-1">{cat.title}</h3>
                                {cat.price != null && <p className="text-[#151875]">${typeof cat.price === 'number' ? cat.price.toFixed(2) : cat.price}</p>}
                            </div>
                        </Link>
                    ))}
                </div>
                <div className="flex justify-center gap-2">
                    <div className="w-2.5 h-2.5 bg-[#FB2E86] rounded-full"></div>
                    <div className="w-2.5 h-2.5 border border-[#FB2E86] rounded-full"></div>
                    <div className="w-2.5 h-2.5 border border-[#FB2E86] rounded-full"></div>
                </div>
            </div>
            <div className="mt-20 relative h-[450px] w-full bg-[url('/backpic.jpg')] bg-cover bg-center flex items-center justify-center">
                <div className="text-center max-w-xl px-4">
                    <h2 className="text-3xl md:text-4xl font-bold text-[#151875] mb-6">Get Latest Update By Subscribe <br /> Our Newsletter</h2>
                    <Link to="/shop" className="bg-[#FB2E86] text-white px-10 py-3 font-semibold rounded-sm inline-block">Shop Now</Link>
                </div>
            </div>
        </div>
    );
}

export default TopCategories;
