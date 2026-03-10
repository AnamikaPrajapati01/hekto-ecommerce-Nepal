import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import PageHeader from '../Components/PageHeader';
import { FiHeart, FiShare2, FiArrowRight, FiShoppingCart } from 'react-icons/fi';
import { FaHeart, FaShoppingCart } from 'react-icons/fa';
import { AiFillStar } from 'react-icons/ai';
import Logos from '../Components/Logos';
import { useAuth } from '../useAuth';
import { useCart } from '../CartContext';
import { useWishlist } from '../WishlistContext';
import { toast } from 'react-toastify';
import { api } from '../api/axios';

function ProductDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { isLoggedIn } = useAuth();
    const { cartItems, addToCart } = useCart();
    const { wishlistItems, addToWishlist, removeFromWishlist } = useWishlist();
    const [activeTab, setActiveTab] = useState('Description');
    const [product, setProduct] = useState(null);
    const [relatedProducts, setRelatedProducts] = useState([]);
    const [loading, setLoading] = useState(true);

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
        const fetchProduct = async () => {
            try {
                const res = await api.get(`/product/${id}`);
                setProduct(res.data?.data);
            } catch {
                setProduct(null);
            } finally {
                setLoading(false);
            }
        };
        if (id) fetchProduct();
    }, [id]);

    useEffect(() => {
        const fetchRelated = async () => {
            try {
                const res = await api.get('/product');
                const all = res.data?.data || [];
                setRelatedProducts(all.filter((p) => p._id !== id).slice(0, 4));
            } catch {
                setRelatedProducts([]);
            }
        };
        fetchRelated();
    }, [id]);

    const handleAddToCart = (e) => {
        if (!isLoggedIn) {
            e.preventDefault();
            toast.info("Please login to add items to cart");
            navigate('/login');
            return;
        }
        addToCart(product);
        toast.success(`${product.title || product.name} added to cart!`);
    };

    if (loading) return <div className="container mx-auto px-4 py-20 text-center text-[#8A8FB9]">Loading...</div>;
    if (!product) return <div className="container mx-auto px-4 py-20 text-center text-[#8A8FB9]">Product not found. <Link to="/shop" className="text-[#FB2E86] underline">Back to Shop</Link></div>;

    const productImg = (p) => p?.image || p?.img || '/chair1.png';
    const productName = (p) => p?.title || p?.name;
    const productPrice = (p) => p?.price;

    return (
        <div className="container mx-auto px-4 max-w-7xl font-sans mb-20">
            <div className="bg-white p-4 shadow-lg mb-20">
                <div className="flex flex-col md:flex-row gap-8">
                    <div className="md:w-1/2 flex gap-4">
                        <div className="flex flex-col gap-3">
                            <div className="bg-[#C4C4C4] bg-opacity-20 p-2 cursor-pointer hover:border border-[#FB2E86]">
                                <img src={productImg(product)} alt="Thumbnail" className="w-28 h-28 object-contain" />
                            </div>
                        </div>
                        <div className="bg-[#C4C4C4] bg-opacity-20 flex-1 flex items-center justify-center p-4">
                            <img src={productImg(product)} alt="Main" className="w-[350px] md:w-[500px] object-contain" />
                        </div>
                    </div>
                    <div className="md:w-1/2 pt-4">
                        <h2 className="text-4xl font-bold text-[#0D134E] mb-3">{productName(product)}</h2>
                        <div className="flex gap-2 mb-4">
                            <div className="flex text-[#FFC416] text-sm"><AiFillStar size={14} /><AiFillStar size={14} /><AiFillStar size={14} /><AiFillStar size={14} /><AiFillStar size={14} /></div>
                        </div>
                        <div className="flex gap-4 mb-4">
                            <span className="text-[#151875] font-bold text-lg">${typeof productPrice(product) === 'number' ? productPrice(product).toFixed(2) : productPrice(product)}</span>
                        </div>
                        <p className="text-[#A9ACC6] mb-6 leading-relaxed text-sm">{product.description || 'No description.'}</p>
                        <div className="flex gap-6 mb-8">
                            <button onClick={handleAddToCart} className="text-[#151875] font-bold text-base hover:text-[#FB2E86] bg-transparent border-none p-0 cursor-pointer">Add To Cart</button>
                            <button onClick={() => { addToWishlist(product); toast.success(`${productName(product)} added to wishlist!`); }} className="bg-white p-2 text-[#151875] hover:text-[#FB2E86] transition-colors"><FiHeart size={20} /></button>
                        </div>
                        <div className="flex gap-4 mb-3">
                            <span className="text-[#151875] font-bold">Categories:</span>
                            <span className="text-[#A9ACC6]">{product.category?.title || 'Uncategorized'}</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-[#F9F8FE] py-16 px-8 mb-20">
                <div className="flex flex-wrap gap-8 md:gap-16 mb-8 border-b border-[#E0D3F5] pb-2">
                    {['Description', 'Additional Info', 'Reviews', 'Video'].map((tab) => (
                        <button key={tab} onClick={() => setActiveTab(tab)} className={`text-xl font-bold pb-2 ${activeTab === tab ? 'text-[#151875] border-b-2 border-[#151875] bg-transparent outline-none' : 'text-[#151875] opacity-60'}`}>{tab}</button>
                    ))}
                </div>
                <div className="text-[#A9ACC6] leading-loose">
                    <h3 className="text-[#151875] font-bold text-xl mb-4">Product details</h3>
                    <p className="mb-6">{product.description || 'No additional description available.'}</p>
                </div>
            </div>

            <div>
                <h2 className="text-3xl font-bold text-[#101750] mb-8">Related Products</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {relatedProducts.map((item) => (
                        <div key={item._id} className="group relative">
                            <Link to={`/product/${item._id}`}>
                                <div className="bg-white mb-4 hover:shadow-lg transition-shadow relative overflow-hidden">
                                    <img src={productImg(item)} alt={productName(item)} className="w-full h-[340px] object-contain bg-[#F6F7FB]" />
                                    <div className="absolute top-2 right-2 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button
                                            onClick={(e) => { e.preventDefault(); if (!isLoggedIn) { toast.info("Please login to add items to cart"); navigate('/login'); return; } addToCart(item); toast.success(`${productName(item)} added to cart!`); }}
                                            className={`p-2 rounded-full shadow-md ${
                                                isInCart(item._id || item.id)
                                                    ? 'bg-[#19D16F] text-white'
                                                    : 'bg-white text-[#151875] hover:bg-[#19D16F] hover:text-white'
                                            }`}
                                            title={isInCart(item._id || item.id) ? 'In Cart' : 'Add to Cart'}
                                        >
                                            {isInCart(item._id || item.id) ? <FaShoppingCart size={16} /> : <FiShoppingCart size={16} />}
                                        </button>
                                        <button
                                            onClick={(e) => { e.preventDefault(); handleToggleWishlist(item); }}
                                            className={`p-2 rounded-full shadow-md ${
                                                isInWishlist(item._id || item.id)
                                                    ? 'bg-[#FB2E86] text-white'
                                                    : 'bg-white text-[#151875] hover:bg-[#FB2E86] hover:text-white'
                                            }`}
                                            title={isInWishlist(item._id || item.id) ? 'Remove from Wishlist' : 'Add to Wishlist'}
                                        >
                                            {isInWishlist(item._id || item.id) ? <FaHeart size={16} /> : <FiHeart size={16} />}
                                        </button>
                                    </div>
                                </div>
                                <div className="flex justify-between items-center">
                                    <h3 className="text-[#151875] font-bold">{productName(item)}</h3>
                                </div>
                                <p className="text-[#151875] mt-1">${typeof productPrice(item) === 'number' ? productPrice(item).toFixed(2) : productPrice(item)}</p>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>

            <Logos />
        </div>
    );
}

export default ProductDetails;
