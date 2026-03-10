import React from 'react'
import { BiUser } from 'react-icons/bi';
import { CgProductHunt } from 'react-icons/cg';
import { MdDashboard } from "react-icons/md";
import { useNavigate } from 'react-router-dom';

const menu = [
    {
        path: "/admin",
        title: "Home",
        icon: <MdDashboard />
    },
    {
        path: "/admin/category",
        title: "Category",
        icon: <CgProductHunt />
    },
    {
        path: "/admin/product",
        title: "Product",
        icon: <CgProductHunt />
    },
    {
        path: "/admin/user",
        title: "User",
        icon: <BiUser />
    },
    {
        path: "/admin/banner",
        title: "Banner",
        icon: <CgProductHunt />
    },
    {
        path: "/admin/blog",
        title: "Blog",
        icon: <CgProductHunt />
    },
]

function SideBar() {
    const navigate = useNavigate()
    return (
        <div className="h-screen bg-[#151875] text-white w-64 fixed left-0 top-0 overflow-y-auto pt-20">
            <div className='p-6 border-b border-white/10 mb-6'>
                <h2 className='text-2xl font-bold'>Admin Panel</h2>
            </div>
            <div className='flex flex-col gap-2'>
                {
                    menu.map((el) => {
                        return (
                            <div
                                key={el.title}
                                className='flex items-center gap-4 px-8 py-4 hover:bg-white/10 cursor-pointer transition-colors'
                                onClick={() => navigate(el.path)}
                            >
                                <span className="text-xl">{el.icon}</span>
                                <p className="text-lg font-medium">{el.title}</p>
                            </div>
                        )
                    })
                }
            </div>
        </div>
    )
}

export default SideBar;
