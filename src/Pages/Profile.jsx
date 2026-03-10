import React, { useEffect, useState } from 'react';
import { useAuth } from '../useAuth';
import { Navigate, Link } from 'react-router-dom';
import PageHeader from '../Components/PageHeader';
import { api } from '../api/axios';

function Profile() {
    const { user, isLoggedIn } = useAuth();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const res = await api.get('/order/my-orders');
                setOrders(res.data?.data || []);
            } catch {
                setOrders([]);
            } finally {
                setLoading(false);
            }
        };
        if (isLoggedIn) fetchOrders();
    }, [isLoggedIn]);

    if (!isLoggedIn) {
        return <Navigate to="/login" replace />;
    }

    const statusStyle = (s) => {
        if (s === 'completed') return 'bg-green-100 text-green-600';
        return 'bg-yellow-100 text-yellow-600';
    };

    return (
        <div className="container mx-auto px-4 max-w-7xl font-sans py-20">
            <div className="flex flex-col lg:flex-row gap-12">
                <div className="lg:w-1/3">
                    <div className="bg-[#F6F7FB] p-8 rounded-sm shadow-sm">
                        <h3 className="text-[#151875] text-2xl font-bold mb-6 border-b border-[#E1E1E4] pb-4">Personal Information</h3>
                        <div className="space-y-4">
                            <div>
                                <p className="text-[#8A91AB] text-sm uppercase">Full Name</p>
                                <p className="text-[#151875] font-medium">{user?.firstName} {user?.lastName}</p>
                            </div>
                            <div>
                                <p className="text-[#8A91AB] text-sm uppercase">Email Address</p>
                                <p className="text-[#151875] font-medium">{user?.email}</p>
                            </div>
                            <div>
                                <p className="text-[#8A91AB] text-sm uppercase">Phone Number</p>
                                <p className="text-[#151875] font-medium">{user?.phone || 'N/A'}</p>
                            </div>
                            {user?.address && (
                                <div>
                                    <p className="text-[#8A91AB] text-sm uppercase">Shipping Address</p>
                                    <p className="text-[#151875] font-medium">
                                        {user.address}<br />
                                        {user.city}, {user.zipCode}
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                <div className="lg:w-2/3">
                    <h3 className="text-[#151875] text-2xl font-bold mb-6">Order History</h3>
                    {loading ? (
                        <div className="text-center py-12 text-[#8A91AB]">Loading...</div>
                    ) : orders.length > 0 ? (
                        <div className="space-y-6">
                            {orders.map((order) => (
                                <div key={order._id} className="border border-[#E1E1E4] p-6 rounded-sm hover:shadow-md transition-shadow">
                                    <div className="flex justify-between items-center mb-4 pb-4 border-b border-[#F1F1F1]">
                                        <div>
                                            <p className="text-[#8A91AB] text-xs">Order ID: <span className="text-[#FB2E86] font-bold">#{order._id?.slice(-8)}</span></p>
                                            <p className="text-[#8A91AB] text-xs">Date: {new Date(order.createdAt).toLocaleDateString()}</p>
                                        </div>
                                        <div className="text-right flex items-center gap-4">
                                            <p className="text-[#151875] font-bold text-lg">Total: ${(order.total || 0).toFixed(2)}</p>
                                            <span className={`px-2 py-1 rounded-full text-xs font-bold uppercase ${statusStyle(order.status || 'pending')}`}>
                                                {order.status || 'Pending'}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="flex flex-wrap gap-4 mt-4">
                                        {order.items?.map((item, i) => (
                                            <div key={i} className="flex items-center gap-3 bg-[#F9F9F9] p-2 rounded-sm border border-[#EEEEEE]">
                                                <img src={item.product?.image || item.image || '/chair1.png'} alt={item.product?.title || item.title} className="w-12 h-12 object-contain" />
                                                <div>
                                                    <p className="text-[#151875] text-xs font-bold line-clamp-1 w-32">{item.product?.title || item.title || 'Product'}</p>
                                                    <p className="text-[#8A91AB] text-[10px]">Qty: {item.quantity} | ${(item.price || 0).toFixed(2)}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="bg-[#F6F7FB] p-20 text-center rounded-sm border-2 border-dashed border-[#E1E1E4]">
                            <p className="text-[#8A91AB] text-lg italic">You haven't placed any orders yet.</p>
                            <Link to="/shop" className="mt-6 inline-block bg-[#FB2E86] text-white px-8 py-2 rounded-sm font-bold text-sm hover:bg-[#e02676]">Start Shopping</Link>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Profile;
