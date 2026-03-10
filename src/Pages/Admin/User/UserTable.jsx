import React, { useEffect, useState } from 'react';
import { api } from '../../../api/axios';
import { toast } from 'react-toastify';

function UserTable() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const res = await api.get('/user');
                setUsers(res.data?.data || []);
            } catch (err) {
                toast.error('Failed to fetch users');
            } finally {
                setLoading(false);
            }
        };
        fetchUsers();
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this user?')) return;
        try {
            await api.delete(`/user/${id}`);
            setUsers((prev) => prev.filter((u) => u._id !== id));
            toast.success('User deleted');
        } catch (err) {
            toast.error(err?.response?.data?.message || 'Delete failed');
        }
    };

    if (loading) return <div className="text-center py-12">Loading...</div>;

    return (
        <div className="bg-white p-6 rounded-2xl shadow-md">
            <h2 className="text-2xl font-bold text-[#151875] mb-6">Users</h2>
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b border-[#E1E1E4] text-[#1D3178]">
                            <th className="py-3 px-4">Name</th>
                            <th className="py-3 px-4">Email</th>
                            <th className="py-3 px-4">Role</th>
                            <th className="py-3 px-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="text-[#8A91AB]">
                        {users.length > 0 ? users.map((u) => (
                            <tr key={u._id} className="border-b border-[#F6F7FB] hover:bg-gray-50">
                                <td className="py-4 px-4 font-medium text-[#151875]">{u.firstName} {u.lastName}</td>
                                <td className="py-4 px-4">{u.email}</td>
                                <td className="py-4 px-4">{u.role || 'buyer'}</td>
                                <td className="py-4 px-4 text-right">
                                    <button onClick={() => handleDelete(u._id)} className="text-red-500 hover:underline">Delete</button>
                                </td>
                            </tr>
                        )) : (
                            <tr><td colSpan="4" className="py-10 text-center">No users found</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default UserTable;
