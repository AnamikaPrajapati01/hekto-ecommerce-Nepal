import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CiMail, CiHeart } from "react-icons/ci";
import { FaPhoneAlt, FaChevronDown, FaShoppingCart, FaRegUser, FaBars, FaTimes } from "react-icons/fa";
import { IoSearch } from "react-icons/io5";
import { useCart } from '../CartContext';
import { useAuth } from '../useAuth';
import { useWishlist } from '../WishlistContext';
import { toast } from 'react-toastify';

function Header() {
    const { cartCount } = useCart();
    const { wishlistCount } = useWishlist();
    const { logout, isLoggedIn } = useAuth();
    const navigate = useNavigate();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/shop?search=${searchQuery}`);
            setSearchQuery('');
        }
    };

    const navLinks = [
        { name: 'Home', path: '/' },
        {
            name: 'Pages',
            path: '#',
            dropdown: [
                { name: 'About Us', path: '/about' },
                { name: 'FAQ', path: '/faq' },
            ]
        },
        { name: 'Products', path: '/shop' },
        { name: 'Blog', path: '/blog' },
        {
            name: 'Shop',
            path: '#',
            dropdown: [
                { name: 'Shop Grid', path: '/shop?view=grid' },
                { name: 'Shop List', path: '/shop?view=list' },
                { name: 'Shopping Curt', path: '/cart' },
                { name: 'Checkout', path: '/checkout' },
                { name: 'Order Completed', path: '/order-completed' },
            ]
        },
        { name: 'Contact', path: '/contact' },
    ];

    const [openDropdown, setOpenDropdown] = useState(null);

    return (
        <div className="font-sans relative">
            {/* Top Bar */}
            <div className="bg-[#7E33E0] text-white py-2.5 text-sm md:text-base font-semibold">
                <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center max-w-7xl gap-2 md:gap-0">
                    <div className="flex items-center gap-4 md:gap-8">
                        <div className="flex items-center gap-2.5">
                            <CiMail size={16} />
                            <a href="mailto:subiprajapati5@gmail.com" className="truncate">subiprajapati5@gmail.com</a>
                        </div>
                        <div className="flex items-center gap-2.5 hidden sm:flex">
                            <FaPhoneAlt size={16} />
                            <span className="truncate"><a href="tel:+9779767563658">(+977)976-756-3658</a></span>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 md:gap-6">
                        <div className="hidden sm:flex items-center gap-1 cursor-pointer">
                            <span>English</span>
                            <FaChevronDown size={14} />
                        </div>
                        <div className="hidden sm:flex items-center gap-1 cursor-pointer">
                            <span>USD</span>
                            <FaChevronDown size={14} />
                        </div>
                        {!isLoggedIn ? (
                            <Link to="/login" className="flex items-center gap-1 cursor-pointer hover:text-white/80">
                                <span>Login</span>
                                <FaRegUser size={16} />
                            </Link>
                        ) : (
                            <div className="flex items-center gap-4">
                                <Link to="/profile" className="flex items-center gap-1 cursor-pointer hover:text-white/80">
                                    <span>My Profile</span>
                                </Link>
                                <button onClick={logout} className="flex items-center gap-1 cursor-pointer hover:text-white/80 border-none bg-transparent text-white font-semibold p-0">
                                    <span>Logout</span>
                                </button>
                            </div>
                        )}
                        <Link
                            to="/wishlist"
                            className="flex items-center gap-1 cursor-pointer hover:text-white/80 relative"
                        >
                            <span>Wishlist</span>
                            <div className="relative">
                                <CiHeart size={18} />
                                {wishlistCount > 0 && (
                                    <span className="absolute -top-2 -right-2 bg-[#FB2E86] text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center font-bold">
                                        {wishlistCount}
                                    </span>
                                )}
                            </div>
                        </Link>
                        <Link to="/cart" className="cursor-pointer relative ml-2">
                            <FaShoppingCart size={20} />
                            {cartCount > 0 && (
                                <span className="absolute -top-2 -right-2 bg-[#FB2E86] text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center font-bold">
                                    {cartCount}
                                </span>
                            )}
                        </Link>
                        <Link to="/admin" className="text-white hover:text-white/80 hidden lg:inline">Admin</Link>
                    </div>
                </div>
            </div>

            {/* Main Navbar */}
            <div className="bg-white py-4 shadow-sm">
                <div className="container mx-auto px-4 flex items-center justify-between max-w-7xl">
                    <div className="flex items-center gap-8 lg:gap-24">
                        {/* Logo */}
                        <Link to="/" className="text-3xl font-bold text-[#0D0E43]">Hekto</Link>

                        {/* Desktop Navigation */}
                        <nav className="hidden md:flex items-center gap-6 lg:gap-8 font-medium">
                            {navLinks.map((link) => (
                                <div
                                    key={link.name}
                                    className="relative group"
                                    onMouseEnter={() => link.dropdown && setOpenDropdown(link.name)}
                                    onMouseLeave={() => setOpenDropdown(null)}
                                >
                                    {link.dropdown ? (
                                        <div className="flex items-center gap-1 cursor-pointer py-2 text-[#0D0E43] hover:text-[#FB2E86] transition-colors">
                                            <span>{link.name}</span>
                                            <FaChevronDown size={10} className={`mt-1 transition-transform ${openDropdown === link.name ? 'rotate-180' : ''}`} />
                                        </div>
                                    ) : (
                                        <Link
                                            to={link.path}
                                            className={`py-2 transition-colors ${link.name === 'Home' ? 'text-[#FB2E86]' : 'text-[#0D0E43] hover:text-[#FB2E86]'}`}
                                        >
                                            {link.name}
                                        </Link>
                                    )}

                                    {/* Dropdown Menu */}
                                    {link.dropdown && openDropdown === link.name && (
                                        <div className="absolute top-full left-0 bg-white shadow-lg rounded-sm py-2 w-48 z-50 border border-gray-100 animate-fade-in-down">
                                            {link.dropdown.map((subItem) => (
                                                <Link
                                                    key={subItem.name}
                                                    to={subItem.path}
                                                    className="block px-4 py-2 text-sm text-[#0D0E43] hover:bg-[#F6F5FF] hover:text-[#FB2E86] transition-colors"
                                                >
                                                    {subItem.name}
                                                </Link>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </nav>
                    </div>

                    <div className="flex items-center gap-4">
                        {/* Search */}
                        <form onSubmit={handleSearch} className="hidden md:flex items-center">
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search products..."
                                className="border-2 border-[#E7E6EF] px-3 py-2 outline-none w-48 lg:w-72 focus:border-[#FB2E86] transition-colors"
                            />
                            <button type="submit" className="bg-[#FB2E86] p-2.5 text-white h-[44px] w-[50px] flex items-center justify-center hover:bg-[#e02676] transition-colors">
                                <IoSearch size={22} />
                            </button>
                        </form>

                        {/* Mobile Menu Toggle */}
                        <button
                            className="md:hidden text-[#0D0E43] p-2"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        >
                            {isMobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            {isMobileMenuOpen && (
                <div className="fixed inset-0 bg-black/50 z-50 md:hidden" onClick={() => setIsMobileMenuOpen(false)}>
                    <div
                        className="absolute right-0 top-0 h-full w-64 bg-white p-6 shadow-xl flex flex-col gap-6"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex justify-between items-center mb-4">
                            <span className="text-2xl font-bold text-[#0D0E43]">Menu</span>
                            <button onClick={() => setIsMobileMenuOpen(false)}>
                                <FaTimes size={24} />
                            </button>
                        </div>

                        {/* Mobile Search */}
                        <form onSubmit={(e) => { handleSearch(e); setIsMobileMenuOpen(false); }} className="flex items-center">
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search..."
                                className="border border-[#E7E6EF] px-3 py-2 outline-none w-full"
                            />
                            <button type="submit" className="bg-[#FB2E86] p-2.5 text-white">
                                <IoSearch size={20} />
                            </button>
                        </form>

                        <nav className="flex flex-col gap-4 font-medium text-lg">
                            {navLinks.map((link) => (
                                <div key={link.name}>
                                    {link.dropdown ? (
                                        <div className="flex flex-col">
                                            <button
                                                onClick={() => setOpenDropdown(openDropdown === link.name ? null : link.name)}
                                                className="flex justify-between items-center text-[#0D0E43] hover:text-[#FB2E86] w-full text-left"
                                            >
                                                <span>{link.name}</span>
                                                <FaChevronDown size={16} className={`transition-transform ${openDropdown === link.name ? 'rotate-180' : ''}`} />
                                            </button>
                                            <div className={`overflow-hidden transition-all duration-300 ${openDropdown === link.name ? 'max-h-40 mt-2 opacity-100' : 'max-h-0 opacity-0'}`}>
                                                {link.dropdown.map((subItem) => (
                                                    <Link
                                                        key={subItem.name}
                                                        to={subItem.path}
                                                        className="block py-2 pl-4 text-base text-gray-600 hover:text-[#FB2E86]"
                                                        onClick={() => setIsMobileMenuOpen(false)}
                                                    >
                                                        {subItem.name}
                                                    </Link>
                                                ))}
                                            </div>
                                        </div>
                                    ) : (
                                        <Link
                                            to={link.path}
                                            className="text-[#0D0E43] hover:text-[#FB2E86]"
                                            onClick={() => setIsMobileMenuOpen(false)}
                                        >
                                            {link.name}
                                        </Link>
                                    )}
                                </div>
                            ))}
                        </nav>

                        <div className="mt-auto pt-6 border-t border-gray-100 flex flex-col gap-4">
                            <Link to="/admin" className="text-[#0D0E43]" onClick={() => setIsMobileMenuOpen(false)}>Admin Dashboard</Link>
                            <div className="text-sm text-gray-500">Contact: subiprajapati5@gmail.com</div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Header;
