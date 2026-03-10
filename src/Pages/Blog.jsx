import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import PageHeader from '../Components/PageHeader';
import { FiSearch, FiEdit2, FiCalendar, FiShoppingCart, FiHeart } from 'react-icons/fi';
import { FaFacebookF, FaInstagram, FaTwitter, FaHeart, FaShoppingCart } from 'react-icons/fa';
import { api } from '../api/axios';
import { useCart } from '../CartContext';
import { useWishlist } from '../WishlistContext';
import { toast } from 'react-toastify';

function Blog() {
    const navigate = useNavigate();
    const { cartItems, addToCart } = useCart();
    const { wishlistItems, addToWishlist, removeFromWishlist } = useWishlist();
    const [allPosts, setAllPosts] = useState([]);
    const [posts, setPosts] = useState([]);
    const [recentPosts, setRecentPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [categories, setCategories] = useState([]);
    const [saleProducts, setSaleProducts] = useState([]);
    const [offerProducts, setOfferProducts] = useState([]);
    const [tags, setTags] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const postsPerPage = 3;

    // Helper functions
    const isInCart = (productId) => {
        return cartItems.some(item => (item._id || item.id) === productId);
    };

    const isInWishlist = (productId) => {
        return wishlistItems.some(item => (item._id || item.id) === productId);
    };

    const handleAddToCart = (e, product) => {
        e.preventDefault();
        e.stopPropagation();
        addToCart(product);
        toast.success('Added to cart!');
    };

    const handleToggleWishlist = (e, product) => {
        e.preventDefault();
        e.stopPropagation();
        if (isInWishlist(product._id)) {
            removeFromWishlist(product._id);
            toast.info('Removed from wishlist');
        } else {
            addToWishlist(product);
            toast.success('Added to wishlist!');
        }
    };

    // IMAGE_PATHS for sidebar
    const blogImages = [
        '/Blog1.jpg', '/Blog2.jpg', '/Blog3.jpg', '/Blog1-1.jpg',
        '/Blog1-2.jpg', '/Blog1-3.jpg', '/Blog1-4.jpg', '/sale1.jpg',
        '/sale2.jpg', '/sale3.jpg', '/shop1.png', '/shop2.png',
        '/shop3.png', '/shop4.png', '/offer1.jpg', '/offer2.jpg',
        '/offer3.jpg', '/offer4.jpg',
    ];

    useEffect(() => {
        const fetchData = async () => {
            try {
                // Fetch blogs
                const blogRes = await api.get('/blog');
                const blogs = blogRes.data?.data || [];
                setAllPosts(blogs);
                setPosts(blogs);
                setRecentPosts(blogs.slice(0, 4));

                // Extract categories from authors
                const uniqueAuthors = [...new Set(blogs.map(b => b.author || 'Admin'))];
                const cats = uniqueAuthors.map((author, idx) => ({
                    name: author,
                    count: blogs.filter(b => (b.author || 'Admin') === author).length
                }));
                setCategories([{ name: 'All', count: blogs.length }, ...cats]);

                // Extract tags from titles
                const allWords = blogs.flatMap(b => 
                    b.title.split(' ').filter(word => word.length > 4)
                );
                const uniqueTags = [...new Set(allWords)].slice(0, 6);
                setTags(uniqueTags);

                // Fetch products for Sale and Offer sections
                const prodRes = await api.get('/product');
                const products = prodRes.data?.data || [];
                setSaleProducts(products.filter(p => p.price < 200).slice(0, 3));
                setOfferProducts(products.slice(0, 4));
            } catch (err) {
                console.error('Failed to fetch data:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    // Search and filter effect
    useEffect(() => {
        let filtered = [...allPosts];

        // Filter by category (author)
        if (selectedCategory !== 'All') {
            filtered = filtered.filter(p => (p.author || 'Admin') === selectedCategory);
        }

        // Filter by search query
        if (searchQuery.trim()) {
            filtered = filtered.filter(p => 
                p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                (p.desc && p.desc.toLowerCase().includes(searchQuery.toLowerCase())) ||
                (p.author && p.author.toLowerCase().includes(searchQuery.toLowerCase()))
            );
        }

        setPosts(filtered);
        setCurrentPage(1); // Reset to first page when filter changes
    }, [searchQuery, selectedCategory, allPosts]);

    // Pagination logic
    const indexOfLastPost = currentPage * postsPerPage;
    const indexOfFirstPost = indexOfLastPost - postsPerPage;
    const currentPosts = posts.slice(indexOfFirstPost, indexOfLastPost);
    const totalPages = Math.ceil(posts.length / postsPerPage);

    const handlePageChange = (pageNumber) => {
        setCurrentPage(pageNumber);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });
    };

    if (loading) {
        return (
            <div className="bg-white min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="text-[#151875] text-xl font-semibold">Loading blogs...</div>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-white">


            <div className="container mx-auto px-4 max-w-7xl font-sans py-20 flex flex-col lg:flex-row gap-12">

                {/* Blog Posts */}
                <div className="lg:w-2/3">
                    <div className="space-y-20 mb-12">
                    {currentPosts.length > 0 ? currentPosts.map((post) => (
                        <div key={post._id} className="group">
                            <div className="h-[520px] overflow-hidden rounded-md mb-8 shadow-sm">
                                <img src={post.image || '/Blog1.jpg'} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                            </div>

                            <div className="flex gap-6 mb-6 text-[#151875] font-medium text-sm">
                                <div className="flex items-center gap-2 bg-[#FFE7F9] px-6 py-1.5 rounded-sm">
                                    <FiEdit2 className="text-[#FB2E86]" size={14} />
                                    <span className="text-[#151875]">{post.author || 'Admin'}</span>
                                </div>
                                <div className="flex items-center gap-2 bg-[#FFECE2] px-6 py-1.5 rounded-sm">
                                    <FiCalendar className="text-[#FFA454]" size={14} />
                                    <span className="text-[#151875]">{formatDate(post.createdAt)}</span>
                                </div>
                            </div>

                            <h2 className="text-[#151875] font-bold text-3xl mb-4 group-hover:text-[#FB2E86] transition-colors leading-tight">
                                {post.title}
                            </h2>
                            <p className="text-[#8A8FB9] mb-6 leading-relaxed">
                                {post.desc || 'No description available.'}
                            </p>
                            <button className="text-[#151875] font-bold flex items-center gap-1 group/btn transition-colors hover:text-[#FB2E86]">
                                Read More <span className="w-1.5 h-1.5 bg-[#FB2E86] rounded-full inline-block"></span>
                            </button>
                        </div>
                    )) : (
                        <div className="text-center py-20">
                            <p className="text-[#8A8FB9] text-lg">
                                {searchQuery || selectedCategory !== 'All' 
                                    ? 'No blogs found matching your criteria. Try a different search or category.' 
                                    : 'No blogs available yet. Check back soon!'}
                            </p>
                            {(searchQuery || selectedCategory !== 'All') && (
                                <button 
                                    onClick={() => {
                                        setSearchQuery('');
                                        setSelectedCategory('All');
                                    }}
                                    className="mt-4 bg-[#FB2E86] text-white px-6 py-2 rounded-lg hover:bg-[#e02676] transition-colors"
                                >
                                    Clear Filters
                                </button>
                            )}
                        </div>
                    )}
                    </div>

                    {/* Pagination */}
                    {totalPages > 1 && (
                        <div className="flex justify-center items-center gap-2">
                            <button
                                onClick={() => handlePageChange(currentPage - 1)}
                                disabled={currentPage === 1}
                                className="px-4 py-2 border border-[#E0E0E0] rounded-sm text-[#151875] hover:bg-[#FB2E86] hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Previous
                            </button>
                            
                            {[...Array(totalPages)].map((_, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => handlePageChange(idx + 1)}
                                    className={`px-4 py-2 border rounded-sm transition-colors ${
                                        currentPage === idx + 1
                                            ? 'bg-[#FB2E86] text-white border-[#FB2E86]'
                                            : 'border-[#E0E0E0] text-[#151875] hover:bg-[#FB2E86] hover:text-white'
                                    }`}
                                >
                                    {idx + 1}
                                </button>
                            ))}
                            
                            <button
                                onClick={() => handlePageChange(currentPage + 1)}
                                disabled={currentPage === totalPages}
                                className="px-4 py-2 border border-[#E0E0E0] rounded-sm text-[#151875] hover:bg-[#FB2E86] hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Next
                            </button>
                        </div>
                    )}
                </div>

                {/* Sidebar */}
                <div className="lg:w-1/3">
                    {/* Search */}
                    <div className="mb-12">
                        <h3 className="text-[#151875] font-bold text-xl mb-4">Search</h3>
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Search For Posts"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full border border-[#BDBDD8] rounded-sm py-2.5 px-4 outline-none text-sm text-[#151875]"
                            />
                            <FiSearch className="absolute right-3 top-3.5 text-[#BDBDD8]" />
                        </div>
                        {searchQuery && (
                            <p className="text-xs text-[#8A8FB9] mt-2">
                                Found {posts.length} result{posts.length !== 1 ? 's' : ''}
                            </p>
                        )}
                    </div>

                    {/* Categories */}
                    <div className="mb-12">
                        <h3 className="text-[#151875] font-bold text-xl mb-4">Categories</h3>
                        <div className="grid grid-cols-2 gap-3">
                            {categories.map((cat, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setSelectedCategory(cat.name)}
                                    className={`text-left py-2 px-4 rounded-sm text-sm transition-all ${
                                        selectedCategory === cat.name 
                                            ? 'bg-[#FB2E86] text-white shadow-md' 
                                            : 'text-[#3F509E] hover:bg-gray-50'
                                    }`}
                                >
                                    {cat.name} ({cat.count})
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Recent Posts */}
                    <div className="mb-12">
                        <h3 className="text-[#151875] font-bold text-xl mb-6">Recent Post</h3>
                        <div className="space-y-5">
                            {recentPosts.length > 0 ? recentPosts.map((post) => (
                                <div 
                                    key={post._id} 
                                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                                    className="flex gap-4 items-center group cursor-pointer"
                                >
                                    <div className="w-28 h-20 rounded-sm overflow-hidden flex-shrink-0">
                                        <img src={post.image || '/Blog1-1.jpg'} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                                    </div>
                                    <div>
                                        <h4 className="text-[#3F509E] text-sm font-medium mb-1 line-clamp-2 hover:text-[#FB2E86] transition-colors">{post.title}</h4>
                                        <span className="text-[#8A8FB9] text-xs">{formatDate(post.createdAt)}</span>
                                    </div>
                                </div>
                            )) : (
                                blogImages.slice(3, 7).map((img, idx) => (
                                    <div key={idx} className="flex gap-4 items-center group cursor-pointer">
                                        <div className="w-28 h-20 rounded-sm overflow-hidden flex-shrink-0">
                                            <img src={img} alt="Recent" className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                                        </div>
                                        <div>
                                            <h4 className="text-[#3F509E] text-sm font-medium mb-1 line-clamp-2 hover:text-[#FB2E86] transition-colors">It is a long established fact</h4>
                                            <span className="text-[#8A8FB9] text-xs">Aug 09 2020</span>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>

                    {/* Sale Product */}
                    <div className="mb-12">
                        <h3 className="text-[#151875] font-bold text-xl mb-6">Sale Product</h3>
                        <div className="space-y-5">
                            {saleProducts.length > 0 ? saleProducts.map((product) => (
                                <div key={product._id} className="relative">
                                    <Link 
                                        to={`/product/${product._id}`}
                                        className="flex gap-4 items-center group cursor-pointer"
                                    >
                                        <div className="w-28 h-20 rounded-sm overflow-hidden flex-shrink-0 relative">
                                            <img src={product.image || '/sale1.jpg'} alt={product.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                                        </div>
                                        <div className="flex-1">
                                            <h4 className="text-[#3F509E] text-sm font-medium mb-1 line-clamp-2 hover:text-[#FB2E86] transition-colors">
                                                {product.title}
                                            </h4>
                                            <span className="text-[#8A8FB9] text-xs font-semibold">${typeof product.price === 'number' ? product.price.toFixed(2) : product.price}</span>
                                        </div>
                                    </Link>
                                    <div className="absolute right-0 top-0 flex gap-2">
                                        <button
                                            onClick={(e) => handleToggleWishlist(e, product)}
                                            className={`p-1.5 rounded-full transition-all ${
                                                isInWishlist(product._id)
                                                    ? 'bg-[#FB2E86] text-white'
                                                    : 'bg-white text-[#FB2E86] hover:bg-[#FB2E86] hover:text-white'
                                            } shadow-md`}
                                            title={isInWishlist(product._id) ? 'Remove from wishlist' : 'Add to wishlist'}
                                        >
                                            {isInWishlist(product._id) ? <FaHeart size={12} /> : <FiHeart size={12} />}
                                        </button>
                                        <button
                                            onClick={(e) => handleAddToCart(e, product)}
                                            className={`p-1.5 rounded-full transition-all ${
                                                isInCart(product._id)
                                                    ? 'bg-[#19D16F] text-white'
                                                    : 'bg-white text-[#19D16F] hover:bg-[#19D16F] hover:text-white'
                                            } shadow-md`}
                                            title={isInCart(product._id) ? 'In cart' : 'Add to cart'}
                                        >
                                            {isInCart(product._id) ? <FaShoppingCart size={12} /> : <FiShoppingCart size={12} />}
                                        </button>
                                    </div>
                                </div>
                            )) : (
                                blogImages.slice(7, 10).map((img, idx) => (
                                    <div key={idx} className="flex gap-4 items-center group cursor-pointer">
                                        <div className="w-28 h-20 rounded-sm overflow-hidden flex-shrink-0">
                                            <img src={img} alt="Sale" className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                                        </div>
                                        <div>
                                            <h4 className="text-[#3F509E] text-sm font-medium mb-1 line-clamp-2 hover:text-[#FB2E86] transition-colors">
                                                {idx === 0 ? 'Elit ornare in enim mauris.' : idx === 1 ? 'Viverra pulvinar et enim.' : 'Mattis varius donec fdsfd'}
                                            </h4>
                                            <span className="text-[#8A8FB9] text-xs">Aug 09 2020</span>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>

                    {/* Offer Product */}
                    <div className="mb-12">
                        <h3 className="text-[#151875] font-bold text-xl mb-6">Offer Product</h3>
                        <div className="grid grid-cols-2 gap-4">
                            {offerProducts.length > 0 ? offerProducts.map((product) => (
                                <div key={product._id} className="relative">
                                    <Link 
                                        to={`/product/${product._id}`}
                                        className="text-center group cursor-pointer block"
                                    >
                                        <div className="bg-gray-50 rounded-sm mb-2 h-32 flex items-center justify-center overflow-hidden relative">
                                            <img src={product.image || '/offer1.jpg'} alt={product.title} className="h-28 object-contain group-hover:scale-110 transition-transform" />
                                        </div>
                                        <h5 className="text-[#151875] text-xs font-bold mb-1 hover:text-[#FB2E86] transition-colors line-clamp-1">
                                            {product.title}
                                        </h5>
                                        <p className="text-[#8A8FB9] text-[10px] font-bold">${typeof product.price === 'number' ? product.price.toFixed(2) : product.price}</p>
                                    </Link>
                                    <div className="absolute top-2 right-2 flex flex-col gap-2">
                                        <button
                                            onClick={(e) => handleToggleWishlist(e, product)}
                                            className={`p-1.5 rounded-full transition-all ${
                                                isInWishlist(product._id)
                                                    ? 'bg-[#FB2E86] text-white'
                                                    : 'bg-white text-[#FB2E86] hover:bg-[#FB2E86] hover:text-white'
                                            } shadow-md`}
                                            title={isInWishlist(product._id) ? 'Remove from wishlist' : 'Add to wishlist'}
                                        >
                                            {isInWishlist(product._id) ? <FaHeart size={10} /> : <FiHeart size={10} />}
                                        </button>
                                        <button
                                            onClick={(e) => handleAddToCart(e, product)}
                                            className={`p-1.5 rounded-full transition-all ${
                                                isInCart(product._id)
                                                    ? 'bg-[#19D16F] text-white'
                                                    : 'bg-white text-[#19D16F] hover:bg-[#19D16F] hover:text-white'
                                            } shadow-md`}
                                            title={isInCart(product._id) ? 'In cart' : 'Add to cart'}
                                        >
                                            {isInCart(product._id) ? <FaShoppingCart size={10} /> : <FiShoppingCart size={10} />}
                                        </button>
                                    </div>
                                </div>
                            )) : (
                                blogImages.slice(14, 18).map((img, idx) => (
                                    <div key={idx} className="text-center group cursor-pointer">
                                        <div className="bg-gray-50 rounded-sm mb-2 h-32 flex items-center justify-center overflow-hidden">
                                            <img src={img} alt="Offer" className="h-28 object-contain group-hover:scale-110 transition-transform" />
                                        </div>
                                        <h5 className="text-[#151875] text-xs font-bold mb-1 hover:text-[#FB2E86] transition-colors line-clamp-1">
                                            {idx === 0 ? 'Duis lectus est.' : idx === 1 ? 'Sed placerat.' : idx === 2 ? 'Netus proin.' : 'Platea in.'}
                                        </h5>
                                        <p className="text-[#8A8FB9] text-[10px] font-bold">$12.00 - $15.00</p>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>

                    {/* Follow */}
                    <div className="mb-12">
                        <h3 className="text-[#151875] font-bold text-xl mb-4">Follow</h3>
                        <div className="flex gap-3">
                            <div className="bg-[#5625DF] text-white p-2 rounded-full cursor-pointer hover:bg-[#FB2E86] transition-all shadow-md"><FaFacebookF size={14} /></div>
                            <div className="bg-[#FF27B7] text-white p-2 rounded-full cursor-pointer hover:bg-[#FB2E86] transition-all shadow-md"><FaInstagram size={14} /></div>
                            <div className="bg-[#37DAF3] text-white p-2 rounded-full cursor-pointer hover:bg-[#FB2E86] transition-all shadow-md"><FaTwitter size={14} /></div>
                        </div>
                    </div>

                    {/* Tags */}
                    <div>
                        <h3 className="text-[#151875] font-bold text-xl mb-4">Tags</h3>
                        <div className="flex flex-wrap gap-x-8 gap-y-4">
                            {tags.length > 0 ? tags.map((tag, idx) => (
                                <span 
                                    key={idx} 
                                    onClick={() => setSearchQuery(tag)}
                                    className="text-[#151875] text-sm underline decoration-2 underline-offset-4 cursor-pointer hover:text-[#FB2E86] font-medium transition-colors"
                                >
                                    {tag}
                                </span>
                            )) : (
                                ['General', 'Furniture', 'Design', 'Home', 'Decor'].map((tag, idx) => (
                                    <span 
                                        key={idx} 
                                        onClick={() => setSearchQuery(tag)}
                                        className="text-[#151875] text-sm underline decoration-2 underline-offset-4 cursor-pointer hover:text-[#FB2E86] font-medium transition-colors"
                                    >
                                        {tag}
                                    </span>
                                ))
                            )}
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}

export default Blog;
