import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import PageHeader from '../Components/PageHeader';
import { FiCheck } from 'react-icons/fi';

function OrderCompleted() {
    const location = useLocation();
    const order = location.state?.order;

    return (
        <div className="container mx-auto px-4 max-w-7xl font-sans mb-20 text-center relative">
            <div className="max-w-2xl mx-auto border-b-2 border-dashed border-[#D2D2D2] pb-16 relative">
                <div className="w-20 h-20 rounded-full bg-[#F6F7FB] flex items-center justify-center mx-auto mb-6 shadow-inner">
                    <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-md">
                        <FiCheck size={40} className="text-[#FF1788]" />
                    </div>
                </div>

                <h2 className="text-[#101750] font-bold text-4xl mb-6">Your Order Is Completed!</h2>

                {order && (
                    <div className="bg-[#F6F7FB] p-4 rounded-lg mb-6 text-left inline-block">
                        <p className="text-[#151875] font-medium">Order ID: #{order._id?.slice(-8) || 'N/A'}</p>
                        <p className="text-[#8A8FB9] text-sm">Total: ${(order.total || 0).toFixed(2)}</p>
                        <p className="text-[#8A8FB9] text-sm">Status: {order.status || 'Pending'}</p>
                    </div>
                )}

                <p className="text-[#8D92A7] leading-relaxed mb-8">
                    Thank you for your order! Your order is being processed and will be completed within 3-6
                    hours. You will receive an email confirmation when your order is completed.
                </p>

                <Link to="/shop" className="bg-[#FF1788] text-white px-8 py-3 rounded-sm font-bold text-sm hover:bg-[#d61372] transition-colors">
                    Continue Shopping
                </Link>
            </div>
        </div>
    );
}

export default OrderCompleted;
