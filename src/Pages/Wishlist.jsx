import React from 'react';
import { Link } from 'react-router-dom';
import { useWishlist } from '../WishlistContext';
import { useCart } from '../CartContext';
import { toast } from 'react-toastify';
import { FiTrash2, FiShoppingCart } from 'react-icons/fi';

function Wishlist() {
    const { wishlistItems, removeFromWishlist, clearWishlist } = useWishlist();
    const { addToCart } = useCart();

    const itemId = (item) => item._id || item.id;

    const handleAddToCart = (item) => {
        addToCart(item);
        toast.success(`${item.title || item.name} added to cart!`);
    };

    return (
        <div className="container mx-auto px-4 max-w-7xl font-sans py-20 min-h-[600px]">
            <div className="flex justify-between items-center mb-10">
                <h2 className="text-3xl font-bold text-[#151875]">My Wishlist</h2>
                {wishlistItems.length > 0 && (
                    <button
                        onClick={clearWishlist}
                        className="bg-[#FB2E86] text-white px-6 py-2 rounded-sm font-bold text-sm hover:bg-[#e02676] transition-colors"
                    >
                        Clear Wishlist
                    </button>
                )}
            </div>

            {wishlistItems.length === 0 ? (
                <div className="bg-[#F6F7FB] p-20 text-center rounded-sm border-2 border-dashed border-[#E1E1E4]">
                    <p className="text-[#8A91AB] text-xl italic mb-6">Your wishlist is empty.</p>
                    <Link
                        to="/shop"
                        className="bg-[#FB2E86] text-white px-8 py-3 rounded-sm font-bold transition-colors hover:bg-[#e02676]"
                    >
                        Go Shopping
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {wishlistItems.map((item) => (
                        <div key={itemId(item)} className="bg-white p-4 shadow-lg rounded-md group relative">
                            <div className="bg-[#F6F7FB] h-[340px] flex items-center justify-center relative mb-4">
                                <Link to={`/product/${itemId(item)}`} className="block w-full h-full flex items-center justify-center">
                                    <img src={item.img || item.image} alt={item.title || item.name} className="h-64 object-contain group-hover:scale-110 transition-transform" />
                                </Link>
                                <div className="absolute top-2 right-2">
                                    <button
                                        onClick={() => removeFromWishlist(itemId(item))}
                                        className="bg-white p-2 rounded-full text-red-500 shadow-md hover:bg-red-50 transition-colors"
                                        title="Remove from wishlist"
                                    >
                                        <FiTrash2 size={18} />
                                    </button>
                                </div>
                            </div>
                            <div className="text-center">
                                <h3 className="text-[#151875] font-bold text-xl mb-2">{item.title || item.name}</h3>
                                <div className="flex justify-center gap-3 mb-4">
                                    <span className="text-[#151875] font-semibold">${typeof item.price === 'number' ? item.price.toFixed(2) : item.price}</span>
                                    {item.oldPrice && <span className="text-[#ACABC3] line-through text-sm">{item.oldPrice}</span>}
                                </div>
                                <button
                                    onClick={() => handleAddToCart(item)}
                                    className="w-full bg-[#08D15F] text-white py-2 rounded-sm font-bold flex items-center justify-center gap-2 hover:bg-[#07b552] transition-colors"
                                >
                                    <FiShoppingCart size={18} /> Add To Cart
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Wishlist;
