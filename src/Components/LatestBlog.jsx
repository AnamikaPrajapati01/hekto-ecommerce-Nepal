import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiEdit2, FiCalendar } from 'react-icons/fi';
import { api } from '../api/axios';

const fallbackBlogs = [
    { _id: 1, author: 'Admin', title: 'Top essential Trends in 2024', desc: 'Discover the latest furniture trends and styles for your home.', img: '/latestblog1.jpg', createdAt: new Date() },
    { _id: 2, author: 'Admin', title: 'How to Choose the Right Furniture', desc: 'Tips and tricks for selecting the perfect pieces.', img: '/latestblog.jpg', createdAt: new Date() },
    { _id: 3, author: 'Admin', title: 'Home Decoration Ideas', desc: 'Creative ideas to transform your living space.', img: '/latestblog3.jpg', createdAt: new Date() },
];

function LatestBlog() {
    const [blogs, setBlogs] = useState(fallbackBlogs);

    useEffect(() => {
        const fetchBlogs = async () => {
            try {
                const res = await api.get('/blog');
                const data = res.data?.data || [];
                if (data.length > 0) setBlogs(data.slice(0, 3));
            } catch {
                // keep fallback
            }
        };
        fetchBlogs();
    }, []);

    const formatDate = (d) => {
        if (!d) return '';
        return new Date(d).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' });
    };

    return (
        <div className="py-20 font-sans bg-white">
            <div className="container mx-auto px-4 max-w-7xl">
                <h2 className="text-4xl font-bold text-[#151875] text-center mb-16">Latest Blog</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {blogs.map((blog) => (
                        <div key={blog._id} className="bg-white shadow-lg rounded-md overflow-hidden group hover:shadow-xl transition-shadow">
                            <div className="h-[320px] overflow-hidden">
                                <img src={blog.image || '/latestblog1.jpg'} alt={blog.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                            </div>
                            <div className="p-6">
                                <div className="flex gap-6 text-[#151875] text-sm mb-3 font-medium">
                                    <div className="flex items-center gap-1">
                                        <FiEdit2 size={14} className="text-[#FB2E86]" />
                                        <span>{blog.author}</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <FiCalendar size={14} className="text-[#FFA454]" />
                                        <span>{formatDate(blog.createdAt)}</span>
                                    </div>
                                </div>
                                <h3 className="text-[#151875] font-bold text-xl mb-3 group-hover:text-[#FB2E86] transition-colors">{blog.title}</h3>
                                <p className="text-[#72718F] mb-4 leading-relaxed">{blog.desc}</p>
                                <Link to="/blog" className="text-[#151875] font-semibold underline decoration-2 underline-offset-4 group-hover:text-[#FB2E86] transition-colors">Read More</Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default LatestBlog;
