import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api } from '../../../api/axios';
import { toast } from 'react-toastify';

function CategoryForm() {
    const navigate = useNavigate();
    const { id } = useParams();
    const isEdit = !!id;
    const [loading, setLoading] = useState(false);
    const [title, setTitle] = useState('');
    const [image, setImage] = useState(null);
    const [imagePreview, setImagePreview] = useState('');

    useEffect(() => {
        if (isEdit) {
            const fetchCategory = async () => {
                try {
                    const res = await api.get('/category');
                    const cat = (res.data?.data || []).find((c) => c._id === id);
                    if (cat) {
                        setTitle(cat.title);
                        setImagePreview(cat.image || '');
                    } else {
                        toast.error('Category not found');
                    }
                } catch (e) {
                    toast.error('Failed to load category');
                    navigate('/admin/category');
                }
            };
            fetchCategory();
        }
    }, [id, isEdit, navigate]);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImage(file);
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const formData = new FormData();
            formData.append('title', title);
            if (image) {
                formData.append('image', image);
            }

            if (isEdit) {
                await api.patch(`/category/${id}`, formData, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
                toast.success('Category updated!');
            } else {
                await api.post('/category', formData, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
                toast.success('Category created!');
            }
            navigate('/admin/category');
        } catch (err) {
            toast.error(err?.response?.data?.message || 'Operation failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-xl mx-auto bg-white p-8 rounded-2xl shadow-md">
            <h2 className="text-2xl font-bold mb-6 text-[#151875]">{isEdit ? 'Edit Category' : 'Create Category'}</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Category Title</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="e.g. Furniture, Chairs, Sofas"
                        required
                        className="w-full px-4 py-2 border border-[#C2C5E1] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FB2E86]"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Category Image</label>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="w-full px-4 py-2 border border-[#C2C5E1] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FB2E86]"
                    />
                    {imagePreview && (
                        <div className="mt-3">
                            <img src={imagePreview} alt="Preview" className="w-32 h-32 object-cover rounded-lg" />
                        </div>
                    )}
                </div>
                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-[#FB2E86] text-white py-3 rounded-lg font-bold disabled:opacity-60 hover:bg-[#e02676] transition-colors"
                >
                    {loading ? 'Saving...' : (isEdit ? 'Update Category' : 'Create Category')}
                </button>
            </form>
        </div>
    );
}

export default CategoryForm;
