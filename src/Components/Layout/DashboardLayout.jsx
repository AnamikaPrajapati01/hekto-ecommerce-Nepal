/**
 * DashboardLayout - Wrapper for admin pages.
 * Checks if user is logged in and is admin. If not, redirects to login or home.
 */

import React, { useEffect } from 'react'
import SideBar from '../Admin/SideBar'
import AdminHeader from '../Admin/AdminHeader'
import { Navigate, Outlet } from 'react-router-dom'
import { toast } from 'react-toastify'

function DashboardLayout() {
    const token = localStorage.getItem("token");
    const savedUser = localStorage.getItem("user");
    const user = savedUser ? JSON.parse(savedUser) : null;
    const role = user ? user.role : null;

    useEffect(() => {
        if (!token) {
            toast.error("Please login first!")
        }
    }, [token])

    if (!token) {
        return <Navigate to={"/login"} replace />
    }

    if (role !== "admin" && role !== "superadmin") {
        toast.error("Unauthorized access!")
        return <Navigate to={"/"} replace />
    }

    return (
        <div className='flex'>
            <SideBar />
            <div className='flex-1 ml-64 bg-[#F6F7FB] min-h-screen'>
                <AdminHeader />
                <div className='p-8'>
                    <Outlet />
                </div>
            </div>
        </div>
    )
}

export default DashboardLayout;
