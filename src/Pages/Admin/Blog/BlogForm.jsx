/**
 * Blog Form - Create or edit a blog post
 * If URL has :id (edit mode), loads existing blog and updates it on submit.
 */

import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api } from '../../../api/axios';
import { toast } from 'react-toastify';

function BlogForm() {
    const navigate = useNavigate();
    const { id } = useParams();
    const isEdit = !!id;
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({ title: '', desc: '', author: 'Admin' });
    const [image, setImage] = useState(null);
    const [imagePreview, setImagePreview] = useState('');

    useEffect(() => {
        if (isEdit) {
            const fetchBlog = async () => {
                try {
                    const res = await api.get(`/blog/${id}`);
                    const blog = res.data?.data;
                    if (blog) {
                        setFormData({ title: blog.title, desc: blog.desc || '', author: blog.author || 'Admin' });
                        setImagePreview(blog.image || '');
                    } else {
                        toast.error('Blog not found');
                        navigate('/admin/blog');
                    }
                } catch (e) {
                    toast.error('Failed to load blog');
                    navigate('/admin/blog');
                }
            };
            fetchBlog();
        }
    }, [id, isEdit, navigate]);

    const handleChange = (e) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleImageChange = (e) => {
        const files = e.target.files;
        const file = files && files[0];
        if (file) {
            setImage(file);
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const data = new FormData();
            data.append('title', formData.title);
            data.append('desc', formData.desc);
            data.append('author', formData.author);
            if (image) {
                data.append('image', image);
            }

            if (isEdit) {
                await api.patch(`/blog/${id}`, data, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
                toast.success('Blog updated!');
            } else {
                await api.post('/blog', data, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
                toast.success('Blog created!');
            }
            navigate('/admin/blog');
        } catch (err) {
            const errorMessage = err.response && err.response.data && err.response.data.message
                ? err.response.data.message
                : 'Failed';
            toast.error(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-xl mx-auto bg-white p-8 rounded-2xl shadow-md">
            <h2 className="text-2xl font-bold mb-6 text-[#151875]">{isEdit ? 'Edit Blog' : 'Create Blog'}</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Title</label>
                    <input type="text" name="title" value={formData.title} onChange={handleChange} required className="w-full px-4 py-2 border border-[#C2C5E1] rounded-lg" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Description</label>
                    <textarea name="desc" rows="4" value={formData.desc} onChange={handleChange} className="w-full px-4 py-2 border border-[#C2C5E1] rounded-lg" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Author</label>
                    <input type="text" name="author" value={formData.author} onChange={handleChange} className="w-full px-4 py-2 border border-[#C2C5E1] rounded-lg" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Blog Image</label>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="w-full px-4 py-2 border border-[#C2C5E1] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FB2E86]"
                    />
                    {imagePreview && (
                        <div className="mt-3">
                            <img src={imagePreview} alt="Preview" className="w-full h-48 object-cover rounded-lg" />
                        </div>
                    )}
                </div>
                <button type="submit" disabled={loading} className="w-full bg-[#FB2E86] text-white py-3 rounded-lg font-bold disabled:opacity-60">
                    {loading ? 'Saving...' : (isEdit ? 'Update Blog' : 'Create Blog')}
                </button>
            </form>
        </div>
    );
}

export default BlogForm;
