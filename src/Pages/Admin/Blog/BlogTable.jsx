import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../../../api/axios';
import { toast } from 'react-toastify';

function BlogTable() {
    const navigate = useNavigate();
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchBlogs();
    }, []);

    const fetchBlogs = async () => {
        try {
            const res = await api.get('/blog');
            setBlogs(res.data?.data || []);
        } catch (err) {
            toast.error('Failed to fetch blogs');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this blog?')) return;
        try {
            await api.delete(`/blog/${id}`);
            setBlogs((prev) => prev.filter((b) => b._id !== id));
            toast.success('Blog deleted successfully');
        } catch (err) {
            toast.error(err?.response?.data?.message || 'Delete failed');
        }
    };

    if (loading) return <div className="text-center py-12">Loading...</div>;

    return (
        <div className="bg-white p-6 rounded-2xl shadow-md">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-[#151875]">Blogs</h2>
                <button onClick={() => navigate('/admin/blog/create')} className="bg-[#19D16F] text-white px-6 py-2 rounded-lg font-semibold hover:bg-[#15b25d]">
                    Create Blog
                </button>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b border-[#E1E1E4] text-[#1D3178]">
                            <th className="py-3 px-4">Image</th>
                            <th className="py-3 px-4">Title</th>
                            <th className="py-3 px-4">Author</th>
                            <th className="py-3 px-4">Date</th>
                            <th className="py-3 px-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="text-[#8A91AB]">
                        {blogs.length > 0 ? blogs.map((b) => (
                            <tr key={b._id} className="border-b border-[#F6F7FB] hover:bg-gray-50">
                                <td className="py-4 px-4">
                                    <img src={b.image || '/latestblog1.jpg'} alt={b.title} className="w-16 h-16 object-cover rounded" />
                                </td>
                                <td className="py-4 px-4 font-medium text-[#151875]">{b.title}</td>
                                <td className="py-4 px-4">{b.author}</td>
                                <td className="py-4 px-4">{new Date(b.createdAt).toLocaleDateString()}</td>
                                <td className="py-4 px-4 text-right">
                                    <button onClick={() => navigate(`/admin/blog/edit/${b._id}`)} className="text-[#FB2E86] hover:underline mr-4">Edit</button>
                                    <button onClick={() => handleDelete(b._id)} className="text-red-500 hover:underline">Delete</button>
                                </td>
                            </tr>
                        )) : (
                            <tr><td colSpan="5" className="py-10 text-center">No blogs yet</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default BlogTable;
