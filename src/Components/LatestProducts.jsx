import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiShoppingCart, FiHeart, FiSearch } from 'react-icons/fi';
import { FaHeart, FaShoppingCart } from 'react-icons/fa';
import { useCart } from '../CartContext';
import { useAuth } from '../useAuth';
import { useWishlist } from '../WishlistContext';
import { toast } from 'react-toastify';
import { api } from '../api/axios';

function LatestProducts() {
    const navigate = useNavigate();
    const { cartItems, addToCart } = useCart();
    const { isLoggedIn } = useAuth();
    const { wishlistItems, addToWishlist, removeFromWishlist } = useWishlist();
    const [activeTab, setActiveTab] = useState('New Arrival');
    const [products, setProducts] = useState([]);
    const tabs = ['New Arrival', 'Best Seller', 'Featured', 'Special Offer'];

    const isInCart = (productId) => cartItems.some(item => (item._id || item.id) === productId);
    const isInWishlist = (productId) => wishlistItems.some(item => (item._id || item.id) === productId);
    
    const handleToggleWishlist = (product) => {
        const productId = product._id || product.id;
        if (isInWishlist(productId)) {
            removeFromWishlist(productId);
            toast.info(`${productName(product)} removed from wishlist`);
        } else {
            addToWishlist(product);
            toast.success(`${productName(product)} added to wishlist!`);
        }
    };

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await api.get('/product');
                setProducts(res.data?.data || []);
            } catch {
                setProducts([]);
            }
        };
        fetchProducts();
    }, []);

    const productLink = (p) => `/product/${p._id || p.id}`;
    const productImg = (p) => p.image || p.img || '/latest1.png';
    const productName = (p) => p.title || p.name;
    const productPrice = (p) => p.price;

    return (
        <div className="py-12 font-sans">
            <div className="container mx-auto px-4 max-w-7xl">
                <h2 className="text-4xl font-bold text-[#151875] text-center mb-6">Latest Products</h2>
                <div className="flex justify-center gap-4 md:gap-12 mb-10 flex-wrap">
                    {tabs.map((tab) => (
                        <button key={tab} onClick={() => setActiveTab(tab)} className={`text-lg transition-colors ${activeTab === tab ? 'text-[#FB2E86] underline decoration-2 underline-offset-4' : 'text-[#151875] hover:text-[#FB2E86]'}`}>{tab}</button>
                    ))}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {products.slice(0, 6).map((product, idx) => (
                        <div key={product._id} className="group">
                            <div className="bg-[#F7F7F7] h-[380px] flex items-center justify-center relative overflow-hidden group-hover:bg-white transition-colors duration-300">
                                <Link to={productLink(product)} className="block">
                                    <img src={productImg(product)} alt={productName(product)} className="h-72 object-contain" />
                                </Link>
                                {idx === 0 && <div className="absolute top-4 left-4 bg-[#3F509E] text-white text-sm px-4 py-1.5 rounded-sm transform -rotate-12">Sale</div>}
                                <div className="absolute bottom-6 left-4 flex flex-col gap-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-[-20px] group-hover:translate-x-0">
                                    <div 
                                        onClick={() => { if (!isLoggedIn) { toast.info("Please login to add items to cart"); navigate('/login'); return; } addToCart(product); toast.success(`${productName(product)} added to cart!`); }} 
                                        className={`p-2 rounded-full cursor-pointer shadow-md ${
                                            isInCart(product._id || product.id)
                                                ? 'bg-[#19D16F] text-white'
                                                : 'bg-white text-[#151875] hover:bg-[#19D16F] hover:text-white'
                                        }`}
                                        title={isInCart(product._id || product.id) ? 'In Cart' : 'Add to Cart'}
                                    >
                                        {isInCart(product._id || product.id) ? <FaShoppingCart size={18} /> : <FiShoppingCart size={18} />}
                                    </div>
                                    <div 
                                        onClick={() => handleToggleWishlist(product)} 
                                        className={`p-2 rounded-full cursor-pointer shadow-md ${
                                            isInWishlist(product._id || product.id)
                                                ? 'bg-[#FB2E86] text-white'
                                                : 'bg-white text-[#151875] hover:bg-[#FB2E86] hover:text-white'
                                        }`}
                                        title={isInWishlist(product._id || product.id) ? 'Remove from Wishlist' : 'Add to Wishlist'}
                                    >
                                        {isInWishlist(product._id || product.id) ? <FaHeart size={18} /> : <FiHeart size={18} />}
                                    </div>
                                    <div className="bg-white p-2 rounded-full text-[#151875] hover:bg-[#EEEFFB] cursor-pointer shadow-md"><FiSearch size={18} /></div>
                                </div>
                            </div>
                            <div className="flex justify-between items-center mt-2">
                                <h3 className="text-[#151875] font-medium text-lg border-b-2 border-transparent group-hover:border-[#EEEFFB]">{productName(product)}</h3>
                                <div className="flex gap-3 items-center">
                                    <span className="text-[#151875] text-base font-bold">${typeof productPrice(product) === 'number' ? productPrice(product).toFixed(2) : productPrice(product)}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default LatestProducts;
