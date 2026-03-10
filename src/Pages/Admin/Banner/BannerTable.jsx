import { api } from '../../../api/axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

function BannerTable() {
    const navigate = useNavigate()
    const [data, setData] = useState([])

    useEffect(() => {
        const fetchBanner = async () => {
            try {
                const response = await api.get('/banner');
                setData(response.data.data);
            } catch (err) {
                toast.error("Banner fetch failed");
            }
        };
        fetchBanner();
    }, []);

    return (
        <div className="bg-white p-6 rounded-2xl shadow-md">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-[#151875]">Banners</h2>
                <button
                    onClick={() => navigate("create")}
                    className='bg-[#19D16F] text-white px-6 py-2 rounded-lg font-semibold hover:bg-[#15b25d] transition-colors'
                >
                    Create Banner
                </button>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b border-[#E1E1E4] text-[#1D3178]">
                            <th className="py-3 px-4">Image</th>
                            <th className="py-3 px-4">Title</th>
                            <th className="py-3 px-4">Quote</th>
                            <th className="py-3 px-4">Description</th>
                            <th className="py-3 px-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="text-[#8A91AB]">
                        {data.length > 0 ? data.map((banner) => (
                            <tr key={banner._id} className="border-b border-[#F6F7FB] hover:bg-gray-50">
                                <td className="py-4 px-4">
                                    {banner.image ? (
                                        <img src={banner.image} alt={banner.title} className="w-20 h-12 object-cover rounded" />
                                    ) : (
                                        <div className="w-20 h-12 bg-gray-200 rounded flex items-center justify-center text-xs text-gray-500">No image</div>
                                    )}
                                </td>
                                <td className="py-4 px-4 font-medium text-[#151875]">{banner.title}</td>
                                <td className="py-4 px-4">{banner.quote}</td>
                                <td className="py-4 px-4 truncate max-w-xs">{banner.description}</td>
                                <td className="py-4 px-4 text-right">
                                    <button className="text-[#FB2E86] hover:underline">Edit</button>
                                </td>
                            </tr>
                        )) : (
                            <tr>
                                <td colSpan="5" className="py-10 text-center">No banners found</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default BannerTable;
