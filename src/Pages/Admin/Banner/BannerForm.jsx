import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { api } from "../../../api/axios";

function BannerForm() {
    const navigate = useNavigate()
    const [formData, setFormData] = useState({
        title: "",
        quote: "",
        description: "",
        product: "",
    });
    const [image, setImage] = useState(null);
    const [imagePreview, setImagePreview] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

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
            const data = new FormData();
            data.append('title', formData.title);
            data.append('quote', formData.quote);
            data.append('description', formData.description);
            if (formData.product) data.append('product', formData.product);
            if (image) data.append('image', image);

            const response = await api.post('/banner', data, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            toast.success(response?.data?.message || "Banner created successfully!");
            navigate(-1)
        } catch (err) {
            console.error(err);
            toast.error(err?.response?.data?.message || "Banner creation failed")
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-xl mx-auto bg-white p-8 rounded-2xl shadow-md">
            <h2 className="text-2xl font-bold mb-6 text-[#151875]">
                Create New Banner
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">
                        Title
                    </label>
                    <input
                        type="text"
                        name="title"
                        placeholder="Furniture for new year"
                        value={formData.title}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-[#C2C5E1] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FB2E86]"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">
                        Quote
                    </label>
                    <input
                        type="text"
                        name="quote"
                        placeholder="Best Furniture deal"
                        value={formData.quote}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-[#C2C5E1] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FB2E86]"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">
                        Description
                    </label>
                    <textarea
                        name="description"
                        rows="4"
                        placeholder="Enter banner description..."
                        value={formData.description}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-[#C2C5E1] rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-[#FB2E86]"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">
                        Product ID (Optional)
                    </label>
                    <input
                        type="text"
                        name="product"
                        placeholder="6971e41d9f0eb4716f0e5ff5"
                        value={formData.product}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-[#C2C5E1] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FB2E86]"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">
                        Banner Image
                    </label>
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

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-[#FB2E86] text-white py-3 rounded-lg font-bold hover:bg-[#e02676] transition-colors disabled:opacity-60"
                >
                    {loading ? "Saving..." : "Save Banner"}
                </button>
            </form>
        </div>
    );
}

export default BannerForm;
