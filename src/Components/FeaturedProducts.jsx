import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiShoppingCart, FiHeart, FiSearch } from 'react-icons/fi';
import { FaHeart, FaShoppingCart } from 'react-icons/fa';
import { useCart } from '../CartContext';
import { useAuth } from '../useAuth';
import { useWishlist } from '../WishlistContext';
import { toast } from 'react-toastify';
import { api } from '../api/axios';

function FeaturedProducts() {
    const navigate = useNavigate();
    const { cartItems, addToCart } = useCart();
    const { isLoggedIn } = useAuth();
    const { wishlistItems, addToWishlist, removeFromWishlist } = useWishlist();
    const [products, setProducts] = useState([]);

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
                const data = res.data?.data || [];
                setProducts(data.slice(0, 4));
            } catch {
                setProducts([]);
            }
        };
        fetchProducts();
    }, []);

    const productLink = (p) => `/product/${p._id || p.id}`;
    const productImg = (p) => p.image || p.img || '/featurechair1.png';
    const productName = (p) => p.title || p.name;
    const productPrice = (p) => p.price;

    return (
        <div className="py-12 font-sans">
            <div className="container mx-auto px-4 max-w-7xl">
                <h2 className="text-4xl font-bold text-[#1A0B5B] text-center mb-8">Featured Products</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {products.map((product) => (
                        <div key={product._id} className="group relative bg-white shadow-lg rounded-md overflow-hidden hover:shadow-2xl transition-all duration-300">
                            <div className="bg-[#F6F7FB] h-[340px] flex items-center justify-center relative group-hover:bg-[#EBF4F3] transition-colors">
                                <Link to={productLink(product)} className="block w-full h-full flex items-center justify-center">
                                    <img src={productImg(product)} alt={productName(product)} className="h-64 object-contain" />
                                </Link>
                                <div className="absolute top-2 left-2 flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <div 
                                        onClick={() => { if (!isLoggedIn) { toast.info("Please login to add items to cart"); navigate('/login'); return; } addToCart(product); toast.success(`${productName(product)} added to cart!`); }} 
                                        className={`p-2 rounded-full cursor-pointer ${
                                            isInCart(product._id || product.id)
                                                ? 'bg-[#19D16F] text-white'
                                                : 'bg-[#EEEFFB] text-[#151875] hover:bg-[#19D16F] hover:text-white'
                                        }`}
                                        title={isInCart(product._id || product.id) ? 'In Cart' : 'Add to Cart'}
                                    >
                                        {isInCart(product._id || product.id) ? <FaShoppingCart size={16} /> : <FiShoppingCart size={16} />}
                                    </div>
                                    <div 
                                        onClick={() => handleToggleWishlist(product)} 
                                        className={`p-2 rounded-full cursor-pointer ${
                                            isInWishlist(product._id || product.id)
                                                ? 'bg-[#FB2E86] text-white'
                                                : 'bg-white text-[#1389FF] hover:bg-[#FB2E86] hover:text-white'
                                        }`}
                                        title={isInWishlist(product._id || product.id) ? 'Remove from Wishlist' : 'Add to Wishlist'}
                                    >
                                        {isInWishlist(product._id || product.id) ? <FaHeart size={16} /> : <FiHeart size={16} />}
                                    </div>
                                    <div className="bg-white p-2 rounded-full text-[#1389FF] hover:bg-gray-100 cursor-pointer"><FiSearch size={16} /></div>
                                </div>
                                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Link to={productLink(product)} className="bg-[#08D15F] text-white text-xs px-3 py-1.5 rounded-sm">View Details</Link>
                                </div>
                            </div>
                            <div className="px-2 py-2 text-center group-hover:bg-[#2F1AC4] group-hover:text-white transition-colors duration-300">
                                <h3 className="text-[#FB2E86] font-bold text-xl mb-1 group-hover:text-white">{productName(product)}</h3>
                                <div className="flex justify-center gap-1 mb-1">
                                    <div className="w-4 h-1 bg-[#05E6B7] rounded-full"></div>
                                    <div className="w-4 h-1 bg-[#F701A8] rounded-full"></div>
                                    <div className="w-4 h-1 bg-[#00009D] rounded-full group-hover:bg-white"></div>
                                </div>
                                <p className="text-[#151875] text-base group-hover:text-white">${typeof productPrice(product) === 'number' ? productPrice(product).toFixed(2) : productPrice(product)}</p>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="flex justify-center mt-12 gap-2">
                    <div className="w-6 h-1 bg-[#FB2E86] rounded-full"></div>
                    <div className="w-4 h-1 bg-[#FEBAD7] rounded-full"></div>
                    <div className="w-4 h-1 bg-[#FEBAD7] rounded-full"></div>
                    <div className="w-4 h-1 bg-[#FEBAD7] rounded-full"></div>
                </div>
            </div>
        </div>
    );
}

export default FeaturedProducts;
