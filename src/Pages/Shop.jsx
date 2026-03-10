import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import PageHeader from '../Components/PageHeader';
import Logos from '../Components/Logos';
import { FiShoppingCart, FiHeart, FiSearch, FiGrid, FiList } from 'react-icons/fi';
import { FaHeart, FaShoppingCart } from 'react-icons/fa';
import { useCart } from '../CartContext';
import { useAuth } from '../useAuth';
import { useWishlist } from '../WishlistContext';
import { toast } from 'react-toastify';
import { api } from '../api/axios';

function Shop() {
    const navigate = useNavigate();
    const location = useLocation();
    const { cartItems, addToCart } = useCart();
    const { isLoggedIn } = useAuth();
    const { wishlistItems, addToWishlist, removeFromWishlist } = useWishlist();

    const [viewType, setViewType] = useState('grid');
    const [products, setProducts] = useState([]);
    const [allProducts, setAllProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const view = params.get('view');
        const cat = params.get('category');
        if (view === 'list') setViewType('list');
        else if (view === 'grid') setViewType('grid');
        if (cat) setSelectedCategory(cat);
    }, [location.search]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [prodRes, catRes] = await Promise.all([api.get('/product'), api.get('/category')]);
                const prods = prodRes.data?.data || [];
                const cats = catRes.data?.data || [];
                setAllProducts(prods);
                setCategories(cats);
            } catch (err) {
                toast.error('Failed to load data');
                setAllProducts([]);
                setCategories([]);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    useEffect(() => {
        if (!selectedCategory) {
            setProducts(allProducts);
        } else {
            const filtered = allProducts.filter((p) => (p.category?._id || p.category) === selectedCategory);
            setProducts(filtered);
        }
    }, [selectedCategory, allProducts]);

    const handleCategoryChange = (e) => {
        const val = e.target.value;
        setSelectedCategory(val);
        const params = new URLSearchParams(location.search);
        if (val) params.set('category', val);
        else params.delete('category');
        navigate(`${location.pathname}${params.toString() ? '?' + params.toString() : ''}`);
    };

    const formatPrice = (p) => (typeof p === 'number' ? `$${p.toFixed(2)}` : p);
    const productLink = (p) => `/product/${p._id || p.id}`;
    const productImg = (p) => p.image || p.img || '/chair1.png';
    const productName = (p) => p.title || p.name;
    const productPrice = (p) => p.price;

    const isInCart = (productId) => {
        return cartItems.some(item => (item._id || item.id) === productId);
    };

    const isInWishlist = (productId) => {
        return wishlistItems.some(item => (item._id || item.id) === productId);
    };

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

    return (
        <div className="bg-white">
            <div className="container mx-auto px-4 max-w-7xl font-sans mb-20 py-20">
                <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-4 border-b border-[#E7E6EF] pb-6">
                    <div>
                        <h2 className="text-2xl font-bold text-[#151875]">Ecommerce Accessories & Fashion item</h2>
                        <p className="text-[#8A8FB9] text-xs mt-1">Showing 1–{products.length} of {products.length} results</p>
                    </div>
                    <div className="flex items-center gap-4 flex-wrap">
                        {categories.length > 0 && (
                            <div className="flex items-center gap-2">
                                <span className="text-[#3F509E] font-medium">Category:</span>
                                <select value={selectedCategory} onChange={handleCategoryChange} className="border border-[#E7E6EF] h-8 text-[#8A8FB9] outline-none text-sm px-2 bg-white rounded-sm">
                                    <option value="">All</option>
                                    {categories.map((c) => (
                                        <option key={c._id} value={c._id}>{c.title}</option>
                                    ))}
                                </select>
                            </div>
                        )}
                        <span className="text-[#3F509E] font-medium">View:</span>
                        <div className="flex gap-2">
                            <button onClick={() => setViewType('grid')} className={`p-1.5 rounded-sm transition-colors ${viewType === 'grid' ? 'bg-[#151875] text-white' : 'text-[#151875] hover:bg-gray-100'}`} title="Grid View"><FiGrid size={18} /></button>
                            <button onClick={() => setViewType('list')} className={`p-1.5 rounded-sm transition-colors ${viewType === 'list' ? 'bg-[#151875] text-white' : 'text-[#151875] hover:bg-gray-100'}`} title="List View"><FiList size={18} /></button>
                        </div>
                    </div>
                </div>

                {loading ? (
                    <div className="text-center py-20 text-[#8A8FB9]">Loading products...</div>
                ) : viewType === 'grid' ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
                        {products.map((product) => (
                            <div key={product._id} className="group bg-white shadow-sm hover:shadow-lg transition-all border border-transparent hover:border-[#E7E6EF]">
                                <div className="bg-[#F6F7FB] h-[340px] flex items-center justify-center relative overflow-hidden mb-4 rounded-sm">
                                    <Link to={productLink(product)} className="block w-full h-full flex items-center justify-center">
                                        <img src={productImg(product)} alt={productName(product)} className="h-full object-contain group-hover:scale-110 transition-transform duration-500" />
                                    </Link>
                                    <div className="absolute top-1/2 left-4 flex flex-col gap-3 opacity-0 group-hover:opacity-100 transform -translate-y-1/2 transition-all duration-300">
                                        <button 
                                            onClick={() => { if (!isLoggedIn) { toast.info("Please login to add items to cart"); navigate('/login'); return; } addToCart(product); toast.success(`${productName(product)} added to cart!`); }} 
                                            className={`p-2.5 rounded-full cursor-pointer shadow-md transition-colors ${
                                                isInCart(product._id || product.id)
                                                    ? 'bg-[#19D16F] text-white'
                                                    : 'bg-white text-[#151875] hover:bg-[#19D16F] hover:text-white'
                                            }`}
                                            title={isInCart(product._id || product.id) ? 'In Cart' : 'Add to Cart'}
                                        >
                                            {isInCart(product._id || product.id) ? <FaShoppingCart size={16} /> : <FiShoppingCart size={16} />}
                                        </button>
                                        <button 
                                            onClick={() => handleToggleWishlist(product)} 
                                            className={`p-2.5 rounded-full cursor-pointer shadow-md transition-colors ${
                                                isInWishlist(product._id || product.id)
                                                    ? 'bg-[#FB2E86] text-white'
                                                    : 'bg-white text-[#151875] hover:bg-[#FB2E86] hover:text-white'
                                            }`}
                                            title={isInWishlist(product._id || product.id) ? 'Remove from Wishlist' : 'Add to Wishlist'}
                                        >
                                            {isInWishlist(product._id || product.id) ? <FaHeart size={16} /> : <FiHeart size={16} />}
                                        </button>
                                        <button className="bg-white p-2.5 rounded-full text-[#151875] hover:bg-[#FB2E86] hover:text-white cursor-pointer shadow-md transition-colors" title="Zoom"><FiSearch size={16} /></button>
                                    </div>
                                </div>
                                <div className="text-center">
                                    <Link to={productLink(product)}><h3 className="text-[#151875] font-bold text-xl mb-2 hover:text-[#FB2E86] transition-colors line-clamp-1">{productName(product)}</h3></Link>
                                    <div className="flex justify-center gap-3 items-center">
                                        <span className="text-[#151875] font-semibold">${typeof productPrice(product) === 'number' ? productPrice(product).toFixed(2) : productPrice(product)}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col gap-10 mb-20">
                        {products.map((product) => (
                            <div key={product._id} className="flex flex-col md:flex-row bg-white shadow-sm hover:shadow-xl transition-all items-center gap-10 group border border-[#E7E6EF] hover:border-transparent rounded-sm">
                                <div className="bg-[#F6F7FB] w-full md:w-96 h-96 flex-shrink-0 flex items-center justify-center relative overflow-hidden group-hover:bg-[#EBF4F3] rounded-sm">
                                    <Link to={productLink(product)} className="block w-full h-full flex items-center justify-center">
                                        <img src={productImg(product)} alt={productName(product)} className="h-full object-contain group-hover:scale-110 transition-transform duration-500" />
                                    </Link>
                                </div>
                                <div className="flex-grow">
                                    <Link to={productLink(product)}><h3 className="text-[#151875] font-bold text-2xl hover:text-[#FB2E86] transition-colors mb-4">{productName(product)}</h3></Link>
                                    <div className="flex items-center gap-6 mb-4">
                                        <span className="text-[#151875] font-bold text-lg">${typeof productPrice(product) === 'number' ? productPrice(product).toFixed(2) : productPrice(product)}</span>
                                    </div>
                                    <p className="text-[#9295AA] leading-relaxed mb-8 max-w-3xl text-lg">{product.description || 'No description.'}</p>
                                    <div className="flex gap-5">
                                        <button onClick={() => { if (!isLoggedIn) { toast.info("Please login to add items to cart"); navigate('/login'); return; } addToCart(product); toast.success(`${productName(product)} added to cart!`); }} className="p-3.5 rounded-full bg-white text-[#151875] hover:bg-[#FB2E86] hover:text-white transition-all shadow-md hover:shadow-lg transform hover:-translate-y-1" title="Add to Cart"><FiShoppingCart size={20} /></button>
                                        <button onClick={() => { addToWishlist(product); toast.success(`${productName(product)} added to wishlist!`); }} className="p-3.5 rounded-full bg-white text-[#151875] hover:bg-[#FB2E86] hover:text-white transition-all shadow-md hover:shadow-lg transform hover:-translate-y-1" title="Add to Wishlist"><FiHeart size={20} /></button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {!loading && products.length === 0 && (
                    <div className="text-center py-20 text-[#8A8FB9]">No products yet. Add some from the Admin panel.</div>
                )}

                <Logos />
            </div>
        </div>
    );
}

export default Shop;
