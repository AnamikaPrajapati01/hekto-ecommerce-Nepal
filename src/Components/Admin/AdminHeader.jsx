import React from 'react';
import { useNavigate } from 'react-router-dom';

function AdminHeader() {
    const navigate = useNavigate();
    const email = localStorage.getItem("email");

    const handleLogout = () => {
        localStorage.clear();
        navigate('/login');
    };

    return (
        <div className='bg-white shadow-sm h-16 flex items-center justify-between px-8 sticky top-0 z-10'>
            <div className='text-[#151875] font-bold text-xl'>Dashboard</div>
            <div className='flex items-center gap-4'>
                <span className='text-[#8A91AB]'>{email}</span>
                <button
                    onClick={handleLogout}
                    className='bg-[#FB2E86] text-white px-4 py-2 rounded text-sm hover:bg-[#e02676] transition-colors'
                >
                    Logout
                </button>
            </div>
        </div>
    )
}

export default AdminHeader;
