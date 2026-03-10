import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import PageHeader from '../Components/PageHeader';
import { useAuth } from '../useAuth';
import { useCart } from '../CartContext';

const getPriceAsNumber = (item) => {
    if (typeof item.price === 'number') return item.price;
    if (typeof item.price === 'string') {
        const parsed = parseFloat(String(item.price).replace(/[^0-9.-]+/g, ""));
        return isNaN(parsed) ? 0 : parsed;
    }
    return 0;
};

function Cart() {
    const navigate = useNavigate();
    const { isLoggedIn } = useAuth();
    const { cartItems, removeFromCart, updateQuantity, clearCart, cartTotal } = useCart();

    const handleCheckout = (e) => {
        if (!isLoggedIn) {
            e.preventDefault();
            navigate('/login');
        }
    };

    const itemId = (item) => item._id || item.id;

    return (
        <div className="container mx-auto px-4 max-w-7xl font-sans mb-20">
            <div className="flex flex-col lg:flex-row gap-8">
                <div className="lg:w-2/3">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="text-[#1D3178] font-bold text-lg border-b border-[#E1E1E4]">
                                <th className="py-4">Product</th>
                                <th className="py-4">Price</th>
                                <th className="py-4">Quantity</th>
                                <th className="py-4">Total</th>
                            </tr>
                        </thead>
                        <tbody>
                            {cartItems.length === 0 ? (
                                <tr>
                                    <td colSpan="4" className="py-20 text-center text-[#151875] text-xl font-bold">
                                        Your cart is empty
                                    </td>
                                </tr>
                            ) : (
                                cartItems.map((item) => (
                                    <tr key={itemId(item)} className="border-b border-[#E1E1E4]">
                                        <td className="py-6 flex items-center gap-4">
                                            <div className="w-20 h-20 bg-[#C4C4C4] bg-opacity-20 flex items-center justify-center relative">
                                                <img src={item.image || item.img || '/chair1.png'} alt={item.title || item.name} className="w-16 h-16 object-contain" />
                                                <button
                                                    onClick={() => removeFromCart(itemId(item))}
                                                    className="absolute -top-1 -right-1 bg-black text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                                                >x</button>
                                            </div>
                                            <div>
                                                <h4 className="text-[#000000] text-sm font-medium">{item.title || item.name}</h4>
                                            </div>
                                        </td>
                                        <td className="py-6 text-[#151875]">${getPriceAsNumber(item).toFixed(2)}</td>
                                        <td className="py-6">
                                            <div className="flex items-center bg-[#F0EFF2] w-max px-2 py-1">
                                                <button onClick={() => updateQuantity(itemId(item), (item.quantity || 1) - 1)} className="px-2 text-[#BEBFC2]">-</button>
                                                <span className="text-[#BEBFC2] text-sm px-2">{item.quantity || 1}</span>
                                                <button onClick={() => updateQuantity(itemId(item), (item.quantity || 1) + 1)} className="px-2 text-[#BEBFC2]">+</button>
                                            </div>
                                        </td>
                                        <td className="py-6 text-[#151875]">${(getPriceAsNumber(item) * (item.quantity || 1)).toFixed(2)}</td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                    <div className="flex justify-between mt-8">
                        <Link to="/shop" className="bg-[#FB2E86] text-white px-6 py-2 rounded-sm font-bold text-sm">Continue Shopping</Link>
                        <button onClick={clearCart} className="bg-[#FB2E86] text-white px-6 py-2 rounded-sm font-bold text-sm">Clear Cart</button>
                    </div>
                </div>

                <div className="lg:w-1/3 flex flex-col gap-8">
                    <div>
                        <h3 className="text-[#1D3178] font-bold text-xl mb-6 text-center">Cart Totals</h3>
                        <div className="bg-[#F4F4FC] p-8 rounded-sm">
                            <div className="flex justify-between border-b border-[#E8E6F1] pb-4 mb-4">
                                <span className="text-[#1D3178] font-semibold">Subtotals:</span>
                                <span className="text-[#151875] font-semibold">${cartTotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between border-b border-[#E8E6F1] pb-4 mb-8">
                                <span className="text-[#1D3178] font-semibold">Totals:</span>
                                <span className="text-[#151875] font-semibold">${(cartTotal + (cartTotal > 0 ? 10 : 0)).toFixed(2)}</span>
                            </div>
                            <p className="text-[#8A91AB] text-xs mb-6 flex items-center gap-2">
                                <span className="w-2 h-2 bg-[#19D16F] rounded-full inline-block"></span>
                                Shipping & taxes calculated at checkout
                            </p>
                            <Link to="/checkout" onClick={handleCheckout} className="block text-center bg-[#19D16F] text-white py-3 rounded-sm font-bold hover:bg-[#15b25d] transition-colors">
                                Proceed To Checkout
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Cart;
