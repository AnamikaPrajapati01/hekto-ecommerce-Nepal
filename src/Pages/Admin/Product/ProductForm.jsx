/**
 * Product Form - Create or edit a product
 * If URL has :id (edit mode), loads existing product and updates it on submit.
 */

import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api } from '../../../api/axios';
import { toast } from 'react-toastify';

function ProductForm() {
    const navigate = useNavigate();
    const { id } = useParams();
    const isEdit = !!id;
    const [loading, setLoading] = useState(false);
    const [categories, setCategories] = useState([]);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        category: '',
        price: '',
    });
    const [imageFile, setImageFile] = useState(null);
    const [currentImageUrl, setCurrentImageUrl] = useState('');
    const [filePreviewUrl, setFilePreviewUrl] = useState('');

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const res = await api.get('/category');
                const list = res.data?.data || res.data?.categories || [];
                setCategories(Array.isArray(list) ? list : []);
            } catch (e) {
                toast.error('Failed to load categories');
            }
        };
        fetchCategories();
    }, []);

    useEffect(() => {
        if (isEdit && id) {
            const fetchProduct = async () => {
                try {
                    const res = await api.get(`/product/${id}`);
                    const p = res.data?.data;
                    if (p) {
                        const categoryId = p.category
                            ? (typeof p.category === 'object' && p.category._id ? p.category._id : p.category)
                            : '';
                        setFormData({
                            title: p.title || '',
                            description: p.description || '',
                            category: String(categoryId || ''),
                            price: p.price != null ? String(p.price) : '',
                        });
                        setCurrentImageUrl(p.image || p.img || '');
                    }
                } catch (e) {
                    toast.error('Failed to load product');
                    navigate('/admin/product');
                }
            };
            fetchProduct();
        }
    }, [id, isEdit, navigate]);

    useEffect(() => {
        if (!imageFile) {
            setFilePreviewUrl('');
            return;
        }
        const url = URL.createObjectURL(imageFile);
        setFilePreviewUrl(url);
        return () => URL.revokeObjectURL(url);
    }, [imageFile]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            if (isEdit) {
                const payload = new FormData();
                payload.append('title', formData.title);
                payload.append('description', formData.description);
                payload.append('category', formData.category || '');
                payload.append('price', formData.price);
                if (imageFile) payload.append('image', imageFile);
                await api.patch(`/product/${id}`, payload, { headers: { 'Content-Type': 'multipart/form-data' } });
                toast.success('Product updated!');
            } else {
                const payload = new FormData();
                payload.append('title', formData.title);
                payload.append('description', formData.description);
                payload.append('category', formData.category || '');
                payload.append('price', formData.price);
                if (imageFile) payload.append('image', imageFile);
                await api.post('/product', payload, { headers: { 'Content-Type': 'multipart/form-data' } });
                toast.success('Product created!');
            }
            navigate('/admin/product');
        } catch (err) {
            const errorMessage = err.response && err.response.data && err.response.data.message
                ? err.response.data.message
                : 'Operation failed';
            toast.error(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-xl mx-auto bg-white p-8 rounded-2xl shadow-md">
            <h2 className="text-2xl font-bold mb-6 text-[#151875]">{isEdit ? 'Edit Product' : 'Create Product'}</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Title</label>
                    <input type="text" name="title" value={formData.title} onChange={handleChange} required className="w-full px-4 py-2 border border-[#C2C5E1] rounded-lg" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Description</label>
                    <textarea name="description" rows="4" value={formData.description} onChange={handleChange} className="w-full px-4 py-2 border border-[#C2C5E1] rounded-lg" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Category</label>
                    <select name="category" value={formData.category || ''} onChange={handleChange} className="w-full px-4 py-2 border border-[#C2C5E1] rounded-lg">
                        <option value="">Select category</option>
                        {categories.map((c) => (
                            <option key={c._id} value={String(c._id)}>{c.title || c.name || 'Unnamed'}</option>
                        ))}
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Price</label>
                    <input type="number" name="price" step="0.01" value={formData.price} onChange={handleChange} required className="w-full px-4 py-2 border border-[#C2C5E1] rounded-lg" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Image</label>
                    <input type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files?.[0] || null)} className="text-sm" />
                    {isEdit && <p className="text-xs text-gray-500 mt-1">Leave empty to keep current image</p>}
                    {(currentImageUrl || filePreviewUrl) && (
                        <div className="mt-3">
                            <p className="text-xs text-gray-500 mb-2">{filePreviewUrl ? 'New image (preview):' : 'Current image:'}</p>
                            <img
                                src={filePreviewUrl || currentImageUrl}
                                alt="Product"
                                className="w-40 h-40 object-contain border border-[#E7E6EF] rounded-lg bg-[#F6F7FB]"
                            />
                        </div>
                    )}
                </div>
                <button type="submit" disabled={loading} className="w-full bg-[#FB2E86] text-white py-3 rounded-lg font-bold disabled:opacity-60">
                    {loading ? 'Saving...' : (isEdit ? 'Update Product' : 'Create Product')}
                </button>
            </form>
        </div>
    );
}

export default ProductForm;
