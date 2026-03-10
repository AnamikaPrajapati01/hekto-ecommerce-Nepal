import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../../../api/axios';
import { toast } from 'react-toastify';

function CategoryTable() {
    const navigate = useNavigate();
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const res = await api.get('/category');
                setCategories(res.data?.data || []);
            } catch (err) {
                toast.error('Failed to fetch categories');
            } finally {
                setLoading(false);
            }
        };
        fetchCategories();
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this category? Products using it will lose the category.')) return;
        try {
            await api.delete(`/category/${id}`);
            setCategories((prev) => prev.filter((c) => c._id !== id));
            toast.success('Category deleted');
        } catch (err) {
            toast.error(err?.response?.data?.message || 'Delete failed');
        }
    };

    if (loading) return <div className="text-center py-12">Loading...</div>;

    return (
        <div className="bg-white p-6 rounded-2xl shadow-md">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-[#151875]">Categories</h2>
                <button
                    onClick={() => navigate('/admin/category/create')}
                    className="bg-[#19D16F] text-white px-6 py-2 rounded-lg font-semibold hover:bg-[#15b25d] transition-colors"
                >
                    Create Category
                </button>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b border-[#E1E1E4] text-[#1D3178]">
                            <th className="py-3 px-4">#</th>
                            <th className="py-3 px-4">Image</th>
                            <th className="py-3 px-4">Title</th>
                            <th className="py-3 px-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="text-[#8A91AB]">
                        {categories.length > 0 ? categories.map((cat, idx) => (
                            <tr key={cat._id} className="border-b border-[#F6F7FB] hover:bg-gray-50">
                                <td className="py-4 px-4">{idx + 1}</td>
                                <td className="py-4 px-4">
                                    {cat.image ? (
                                        <img src={cat.image} alt={cat.title} className="w-16 h-16 object-cover rounded" />
                                    ) : (
                                        <div className="w-16 h-16 bg-gray-200 rounded flex items-center justify-center text-xs text-gray-500">No image</div>
                                    )}
                                </td>
                                <td className="py-4 px-4 font-medium text-[#151875]">{cat.title}</td>
                                <td className="py-4 px-4 text-right">
                                    <button onClick={() => navigate(`/admin/category/edit/${cat._id}`)} className="text-[#FB2E86] hover:underline mr-4">Edit</button>
                                    <button onClick={() => handleDelete(cat._id)} className="text-red-500 hover:underline">Delete</button>
                                </td>
                            </tr>
                        )) : (
                            <tr><td colSpan="4" className="py-10 text-center">No categories found. Create one to organize products.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default CategoryTable;
