import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiShoppingCart, FiHeart } from 'react-icons/fi';
import { FaHeart, FaShoppingCart } from 'react-icons/fa';
import { useCart } from '../CartContext';
import { useAuth } from '../useAuth';
import { useWishlist } from '../WishlistContext';
import { toast } from 'react-toastify';
import { api } from '../api/axios';

function TrendingProducts() {
    const navigate = useNavigate();
    const { cartItems, addToCart } = useCart();
    const { isLoggedIn } = useAuth();
    const { wishlistItems, addToWishlist, removeFromWishlist } = useWishlist();
    const [products, setProducts] = useState([]);
    const images = { chair5: '/mini1.png', chair6: '/mini2.png', chair7: '/mini3.png', chair8: '/mini4.png', chair9: '/mini5.png' };

    const isInCart = (productId) => cartItems.some(item => (item._id || item.id) === productId);
    const isInWishlist = (productId) => wishlistItems.some(item => (item._id || item.id) === productId);
    
    const handleToggleWishlist = (e, product) => {
        e.preventDefault();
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
    const productImg = (p) => p.image || p.img || '/trending1.png';
    const productName = (p) => p.title || p.name;
    const productPrice = (p) => p.price;
    const displayProducts = products.slice(0, 4);

    return (
        <div className="py-12 bg-white font-sans">
            <div className="container mx-auto px-4 max-w-7xl">
                <h2 className="text-4xl font-bold text-[#151875] text-center mb-6">Trending Products</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-10">
                    {displayProducts.map((product) => (
                        <div key={product._id} className="bg-white shadow-xl group overflow-hidden">
                            <div className="bg-[#F5F6F8] h-[300px] flex items-center justify-center relative overflow-hidden group">
                                <Link to={productLink(product)} className="w-full h-full flex items-center justify-center">
                                    <img src={productImg(product)} alt={productName(product)} className="h-56 object-contain" />
                                </Link>
                                <div 
                                    onClick={(e) => { e.preventDefault(); if (!isLoggedIn) { toast.info("Please login to add items to cart"); navigate('/login'); return; } addToCart(product); toast.success(`${productName(product)} added to cart!`); }} 
                                    className={`absolute bottom-[-50px] group-hover:bottom-0 left-0 right-1/2 py-2 flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 border-r ${
                                        isInCart(product._id || product.id)
                                            ? 'bg-[#06a847] text-white border-[#05903d]'
                                            : 'bg-[#08D15F] text-white border-[#07b552]'
                                    }`}
                                    title={isInCart(product._id || product.id) ? 'In Cart' : 'Add to Cart'}
                                >
                                    {isInCart(product._id || product.id) ? <FaShoppingCart size={16} /> : <FiShoppingCart size={16} />}
                                    <span className="text-[10px] font-bold">{isInCart(product._id || product.id) ? 'In Cart' : 'Cart'}</span>
                                </div>
                                <div 
                                    onClick={(e) => handleToggleWishlist(e, product)} 
                                    className={`absolute bottom-[-50px] group-hover:bottom-0 left-1/2 right-0 py-2 flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 ${
                                        isInWishlist(product._id || product.id)
                                            ? 'bg-[#e02676]'
                                            : 'bg-[#FB2E86]'
                                    } text-white`}
                                    title={isInWishlist(product._id || product.id) ? 'Remove from Wishlist' : 'Add to Wishlist'}
                                >
                                    {isInWishlist(product._id || product.id) ? <FaHeart size={16} /> : <FiHeart size={16} />}
                                    <span className="text-[10px] font-bold">{isInWishlist(product._id || product.id) ? 'Liked' : 'Wishlist'}</span>
                                </div>
                            </div>
                            <div className="text-center p-2">
                                <h3 className="text-[#151875] font-bold text-lg mb-1">{productName(product)}</h3>
                                <div className="flex justify-center gap-3">
                                    <span className="text-[#151875] font-semibold">${typeof productPrice(product) === 'number' ? productPrice(product).toFixed(2) : productPrice(product)}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="bg-[#FFF6FB] p-4 relative h-[320px] shadow-sm hover:shadow-md transition-shadow">
                        <h3 className="text-[#151875] font-bold text-2xl mb-1">23% off in all products</h3>
                        <Link to="/shop" className="text-[#FB2E86] font-semibold underline mb-2 block">Shop Now</Link>
                        <img src={images.chair5} alt="Promo" className="absolute bottom-0 right-0 w-48 object-contain opacity-90" />
                    </div>
                    <div className="bg-[#EEEFFB] p-4 relative h-[320px] shadow-sm hover:shadow-md transition-shadow">
                        <h3 className="text-[#151875] font-bold text-2xl mb-1">23% off in all products</h3>
                        <Link to="/shop" className="text-[#FB2E86] font-semibold underline mb-2 block">View Collection</Link>
                        <img src={images.chair6} alt="Promo" className="absolute bottom-0 right-0 w-48 object-contain opacity-90" />
                    </div>
                    <div className="flex flex-col justify-between h-[320px]">
                        {[images.chair7, images.chair8, images.chair9].map((img, idx) => (
                            <div key={idx} className="flex items-center gap-4">
                                <div className="bg-[#F5F6F8] w-24 h-24 flex items-center justify-center rounded-sm">
                                    <img src={img} alt="Mini" className="h-20 object-contain" />
                                </div>
                                <div>
                                    <h4 className="text-[#151875] font-bold text-base">Executive Seat chair</h4>
                                    <span className="text-[#151875] font-semibold text-xs line-through">$32.00</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default TrendingProducts;
