import React, { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../useAuth';
import { useCart } from '../CartContext';
import { toast } from 'react-toastify';
import PageHeader from '../Components/PageHeader';
import { api } from '../api/axios';

const getPriceAsNumber = (item) => {
    if (typeof item.price === 'number') return item.price;
    if (typeof item.price === 'string') {
        const parsed = parseFloat(String(item.price).replace(/[^0-9.-]+/g, ""));
        return isNaN(parsed) ? 0 : parsed;
    }
    return 0;
};

function Checkout() {
    const navigate = useNavigate();
    const { user, isLoggedIn } = useAuth();
    const { cartItems, cartTotal, clearCart } = useCart();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        email: '',
        firstName: '',
        lastName: '',
        address: '',
        city: '',
        zipCode: '',
        country: 'Bangladesh',
    });

    React.useEffect(() => {
        if (user) {
            setFormData((prev) => ({
                ...prev,
                email: user.email || prev.email,
                firstName: user.firstName || prev.firstName,
                lastName: user.lastName || prev.lastName,
                address: user.address || prev.address,
                city: user.city || prev.city,
                zipCode: user.zipCode || prev.zipCode,
            }));
        }
    }, [user]);

    if (!isLoggedIn) {
        return <Navigate to="/login" replace />;
    }

    const shipping = 10;
    const totalWithShipping = cartTotal + (cartTotal > 0 ? shipping : 0);

    const handleChange = (e) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleCompleteOrder = async (e) => {
        e.preventDefault();

        if (cartItems.length === 0) {
            toast.error("Your cart is empty.");
            return;
        }

        const orderItems = cartItems.map((item) => ({
            product: item._id || item.id,
            quantity: item.quantity || 1,
            price: getPriceAsNumber(item),
        }));

        const orderPayload = {
            items: orderItems,
            total: totalWithShipping,
            shippingAddress: {
                address: formData.address,
                city: formData.city,
                zipCode: formData.zipCode,
                country: formData.country,
            },
        };

        setLoading(true);
        try {
            const response = await api.post('/order', orderPayload);
            clearCart();
            toast.success("Order placed successfully!");
            navigate('/order-completed', { state: { order: response.data.data } });
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to place order. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mx-auto px-4 max-w-7xl font-sans mb-20">
            <div className="flex flex-col lg:flex-row gap-8 mt-12">
                <form onSubmit={handleCompleteOrder} className="lg:w-2/3 bg-[#F8F8FD] p-8">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-[#1D3178] font-bold text-lg">Contact Information</h3>
                    </div>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Email Address"
                        className="w-full border-b-2 border-[#BFC6E0] bg-transparent py-2 mb-8 outline-none text-sm placeholder-[#C1C8E1"
                    />

                    <h3 className="text-[#1D3178] font-bold text-lg mb-8">Shipping address</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <input
                            type="text"
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleChange}
                            placeholder="First name"
                            className="w-full border-b-2 border-[#BFC6E0] bg-transparent py-2 outline-none text-sm placeholder-[#C1C8E1"
                        />
                        <input
                            type="text"
                            name="lastName"
                            value={formData.lastName}
                            onChange={handleChange}
                            placeholder="Last name"
                            className="w-full border-b-2 border-[#BFC6E0] bg-transparent py-2 outline-none text-sm placeholder-[#C1C8E1"
                        />
                    </div>
                    <input
                        type="text"
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        placeholder="Address"
                        className="w-full border-b-2 border-[#BFC6E0] bg-transparent py-2 mb-6 outline-none text-sm placeholder-[#C1C8E1"
                    />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
                        <input
                            type="text"
                            name="city"
                            value={formData.city}
                            onChange={handleChange}
                            placeholder="City"
                            className="w-full border-b-2 border-[#BFC6E0] bg-transparent py-2 outline-none text-sm placeholder-[#C1C8E1"
                        />
                        <input
                            type="text"
                            name="country"
                            value={formData.country}
                            onChange={handleChange}
                            placeholder="Country"
                            className="w-full border-b-2 border-[#BFC6E0] bg-transparent py-2 outline-none text-sm placeholder-[#C1C8E1"
                        />
                        <input
                            type="text"
                            name="zipCode"
                            value={formData.zipCode}
                            onChange={handleChange}
                            placeholder="Postal Code"
                            className="w-full border-b-2 border-[#BFC6E0] bg-transparent py-2 outline-none text-sm placeholder-[#C1C8E1"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="bg-[#FB2E86] text-white px-8 py-3 rounded-sm font-bold text-sm hover:bg-[#e02676] transition-colors disabled:opacity-50"
                    >
                        {loading ? "Processing..." : "Complete Order"}
                    </button>
                </form>

                <div className="lg:w-1/3">
                    <div className="space-y-6 mb-8 max-h-[400px] overflow-y-auto pr-2">
                        {cartItems.map((item) => (
                            <div key={item._id || item.id} className="flex items-center justify-between border-b border-[#E1E1E4] pb-4">
                                <div className="flex items-center gap-4">
                                    <div className="w-20 h-20 bg-[#C4C4C4] bg-opacity-20 flex items-center justify-center relative">
                                        <img src={item.image || item.img || '/chair1.png'} alt={item.title || item.name} className="w-16 h-16 object-contain" />
                                    </div>
                                    <div>
                                        <h4 className="text-[#000000] text-sm font-medium">{item.title || item.name}</h4>
                                        <p className="text-[#A1A8C1] text-xs">Qty: {item.quantity}</p>
                                    </div>
                                </div>
                                <span className="text-[#151875] text-sm font-bold">
                                    ${(getPriceAsNumber(item) * (item.quantity || 1)).toFixed(2)}
                                </span>
                            </div>
                        ))}
                    </div>

                    <div className="bg-[#F4F4FC] p-8 rounded-sm shadow-sm">
                        <div className="flex justify-between border-b border-[#E8E6F1] pb-4 mb-4">
                            <span className="text-[#1D3178] font-semibold">Subtotals:</span>
                            <span className="text-[#151875] font-semibold">${cartTotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between border-b border-[#E8E6F1] pb-4 mb-4">
                            <span className="text-[#1D3178] font-semibold">Shipping:</span>
                            <span className="text-[#151875] font-semibold">$10.00</span>
                        </div>
                        <div className="flex justify-between border-b border-[#E8E6F1] pb-4 mb-8">
                            <span className="text-[#1D3178] font-bold text-lg">Total:</span>
                            <span className="text-[#151875] font-bold text-lg">${totalWithShipping.toFixed(2)}</span>
                        </div>
                        <p className="text-[#8A91AB] text-xs mb-6 flex items-center gap-2">
                            <span className="w-2 h-2 bg-[#19D16F] rounded-full inline-block"></span>
                            Shipping & taxes calculated at checkout
                        </p>
                        <button
                            type="button"
                            onClick={handleCompleteOrder}
                            disabled={loading}
                            className="bg-[#19D16F] text-white w-full py-3 rounded-sm font-bold hover:bg-[#15b25d] disabled:opacity-50 transition-colors"
                        >
                            {loading ? "Processing..." : "Process Checkout"}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Checkout;
