import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../Components/PageHeader';
import { api } from '../api/axios';
import { toast } from 'react-toastify';

function Admin() {
    const [stats, setStats] = useState({ totalSales: 0, orders: 0, products: 0, users: 0 });
    const [recentOrders, setRecentOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [ordersRes, productsRes, usersRes] = await Promise.all([
                    api.get('/order'),
                    api.get('/product'),
                    api.get('/user'),
                ]);
                const orders = ordersRes.data?.data || [];
                const products = productsRes.data?.data || [];
                const users = usersRes.data?.data || [];

                const totalSales = orders.reduce((sum, o) => sum + (o.total || 0), 0);
                setStats({
                    totalSales,
                    orders: orders.length,
                    products: products.length,
                    users: users.length,
                });
                setRecentOrders(orders.slice(0, 10));
            } catch (err) {
                toast.error('Failed to load dashboard data');
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const formatDate = (d) => {
        if (!d) return '-';
        const dt = new Date(d);
        return dt.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    };

    const statusStyle = (s) => {
        if (s === 'completed') return 'bg-green-100 text-green-600';
        if (s === 'pending') return 'bg-yellow-100 text-yellow-600';
        return 'bg-gray-100 text-gray-600';
    };

    const updateStatus = async (orderId, newStatus) => {
        try {
            await api.patch(`/order/${orderId}/status`, { status: newStatus });
            setRecentOrders((prev) => prev.map((o) => o._id === orderId ? { ...o, status: newStatus } : o));
            toast.success('Status updated');
        } catch (err) {
            toast.error(err?.response?.data?.message || 'Failed to update');
        }
    };

    if (loading) return <div className="text-center py-12 text-[#8A91AB]">Loading...</div>;

    return (
        <div className="font-sans">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-1 space-y-6">
                    <div className="bg-white p-6 shadow-md rounded-lg">
                        <h3 className="text-xl font-bold text-[#151875] mb-4">Quick Stats</h3>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center bg-[#F6F7FB] p-3 rounded">
                                <span className="text-[#8A91AB]">Total Sales</span>
                                <span className="font-bold text-[#FB2E86]">${stats.totalSales.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between items-center bg-[#F6F7FB] p-3 rounded">
                                <span className="text-[#8A91AB]">Orders</span>
                                <span className="font-bold text-[#FB2E86]">{stats.orders}</span>
                            </div>
                            <div className="flex justify-between items-center bg-[#F6F7FB] p-3 rounded">
                                <span className="text-[#8A91AB]">Products</span>
                                <span className="font-bold text-[#FB2E86]">{stats.products}</span>
                            </div>
                            <div className="flex justify-between items-center bg-[#F6F7FB] p-3 rounded">
                                <span className="text-[#8A91AB]">Users</span>
                                <span className="font-bold text-[#FB2E86]">{stats.users}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="md:col-span-2">
                    <div className="bg-white p-8 shadow-md rounded-lg">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl font-bold text-[#151875]">Recent Orders</h2>
                            <Link to="/admin/product" className="bg-[#FB2E86] text-white px-4 py-2 rounded text-sm hover:bg-[#e02676]">Manage Products</Link>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="border-b border-[#E1E1E4] text-[#1D3178]">
                                        <th className="py-3">Order ID</th>
                                        <th className="py-3">Customer</th>
                                        <th className="py-3">Date</th>
                                        <th className="py-3">Status</th>
                                        <th className="py-3 text-right">Amount</th>
                                        <th className="py-3 text-right">Update Status</th>
                                    </tr>
                                </thead>
                                <tbody className="text-[#8A91AB]">
                                    {recentOrders.length === 0 ? (
                                        <tr><td colSpan="6" className="py-10 text-center">No orders yet</td></tr>
                                    ) : (
                                        recentOrders.map((order) => (
                                            <tr key={order._id} className="border-b border-[#F6F7FB] hover:bg-gray-50">
                                                <td className="py-4">#{order._id?.slice(-6) || '-'}</td>
                                                <td className="py-4 font-medium text-[#151875]">{order.user?.firstName} {order.user?.lastName}</td>
                                                <td className="py-4">{formatDate(order.createdAt)}</td>
                                                <td className="py-4"><span className={`px-2 py-1 rounded text-xs ${statusStyle(order.status)}`}>{order.status || 'pending'}</span></td>
                                                <td className="py-4 text-right font-medium">${(order.total || 0).toFixed(2)}</td>
                                                <td className="py-4 text-right">
                                                    <div className="flex gap-2 justify-end">
                                                        <button onClick={() => updateStatus(order._id, 'pending')} className={`text-xs px-2 py-1 rounded ${(order.status || 'pending') === 'pending' ? 'bg-yellow-200 text-yellow-800' : 'bg-gray-100 text-gray-600 hover:bg-yellow-100'}`}>Pending</button>
                                                        <button onClick={() => updateStatus(order._id, 'completed')} className={`text-xs px-2 py-1 rounded ${order.status === 'completed' ? 'bg-green-200 text-green-800' : 'bg-gray-100 text-gray-600 hover:bg-green-100'}`}>Complete</button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Admin;
