import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../../../api/axios';
import { toast } from 'react-toastify';

function ProductTable() {
    const navigate = useNavigate();
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await api.get('/product');
                setProducts(res.data?.data || []);
            } catch (err) {
                toast.error('Failed to fetch products');
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this product?')) return;
        try {
            await api.delete(`/product/${id}`);
            setProducts((prev) => prev.filter((p) => p._id !== id));
            toast.success('Product deleted');
        } catch (err) {
            toast.error(err?.response?.data?.message || 'Delete failed');
        }
    };

    if (loading) return <div className="text-center py-12">Loading...</div>;

    return (
        <div className="bg-white p-6 rounded-2xl shadow-md">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-[#151875]">Products</h2>
                <button
                    onClick={() => navigate('/admin/product/create')}
                    className="bg-[#19D16F] text-white px-6 py-2 rounded-lg font-semibold hover:bg-[#15b25d] transition-colors"
                >
                    Create Product
                </button>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b border-[#E1E1E4] text-[#1D3178]">
                            <th className="py-3 px-4">Image</th>
                            <th className="py-3 px-4">Title</th>
                            <th className="py-3 px-4">Category</th>
                            <th className="py-3 px-4">Price</th>
                            <th className="py-3 px-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="text-[#8A91AB]">
                        {products.length > 0 ? products.map((p) => (
                            <tr key={p._id} className="border-b border-[#F6F7FB] hover:bg-gray-50">
                                <td className="py-4 px-4">
                                    <img src={p.image || '/chair1.png'} alt={p.title} className="w-12 h-12 object-contain rounded" />
                                </td>
                                <td className="py-4 px-4 font-medium text-[#151875]">{p.title}</td>
                                <td className="py-4 px-4">{p.category?.title || '-'}</td>
                                <td className="py-4 px-4">${p.price?.toFixed(2) || '0.00'}</td>
                                <td className="py-4 px-4 text-right">
                                    <button onClick={() => navigate(`/admin/product/edit/${p._id}`)} className="text-[#FB2E86] hover:underline mr-4">Edit</button>
                                    <button onClick={() => handleDelete(p._id)} className="text-red-500 hover:underline">Delete</button>
                                </td>
                            </tr>
                        )) : (
                            <tr><td colSpan="5" className="py-10 text-center">No products found</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default ProductTable;
