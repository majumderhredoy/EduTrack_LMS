import React, { useEffect, useState } from 'react';
import api from '../../lib/api';
import {
    Users, UserCheck, Shield, Trash2, Search, Filter,
    ArrowLeft, Mail, Calendar, MoreVertical, CheckCircle, XCircle
} from 'lucide-react';
import { Spinner, StatCard, EmptyState } from '../../components/ui';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

const AdminUsers = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [roleFilter, setRoleFilter] = useState('');
    const [search, setSearch] = useState('');

    const fetchUsers = async () => {
        setLoading(true);
        try {
            const res = await api.get(`/admin/users?role=${roleFilter}`);
            setUsers(res.data.users);
        } catch (err) {
            toast.error("Error loading users");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, [roleFilter]);

    const updateUser = async (id, data) => {
        try {
            await api.put(`/admin/users/${id}`, data);
            toast.success("User updated successfully");
            fetchUsers();
        } catch (err) {
            toast.error("Update failed");
        }
    };

    const deleteUser = async (id) => {
        if (!window.confirm("Permanently delete this user?")) return;
        try {
            await api.delete(`/admin/users/${id}`);
            toast.success("User removed from platform");
            fetchUsers();
        } catch (err) {
            toast.error("Deletion failed");
        }
    };

    const filteredUsers = users.filter(u =>
        u.name.toLowerCase().includes(search.toLowerCase()) ||
        u.email.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="pt-24 pb-20 min-h-screen bg-[#f8fafc]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-16">
                    <div>
                        <div className="inline-block px-3 py-1 bg-indigo-50 text-indigo-700 text-[10px] font-black uppercase tracking-widest rounded-full mb-4">Administration</div>
                        <h1 className="text-5xl font-black text-slate-900 tracking-tighter uppercase">User <span className="gradient-text">Registry</span></h1>
                        <p className="text-slate-500 text-lg font-medium mt-1">Monitor and manage platform members across all roles.</p>
                    </div>
                    <Link to="/admin" className="px-6 py-3 bg-white border border-slate-100 text-slate-600 rounded-2xl flex items-center gap-2 hover:bg-slate-50 transition-all font-black text-[11px] uppercase tracking-widest shadow-sm">
                        <ArrowLeft className="h-4 w-4" /> Back to Panel
                    </Link>
                </div>

                {/* Filters */}
                <div className="flex flex-col md:flex-row gap-6 mb-12 items-center">
                    <div className="flex-1 relative group w-full">
                        <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 group-focus-within:text-indigo-600 transition-colors" />
                        <input
                            type="text"
                            placeholder="Identify members by name or email..."
                            className="w-full pl-14 pr-6 py-4 bg-white border-0 focus:ring-4 focus:ring-indigo-100/50 rounded-[2rem] text-slate-900 font-bold placeholder:text-slate-300 shadow-sm transition-all outline-none"
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                        />
                    </div>
                    <div className="flex gap-2 flex-wrap justify-center">
                        {['', 'student', 'instructor', 'admin'].map(r => (
                            <button
                                key={r}
                                onClick={() => setRoleFilter(r)}
                                className={`px-6 py-3.5 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${roleFilter === r ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-100' : 'bg-white text-slate-400 border border-slate-100 hover:border-indigo-100 hover:text-indigo-600'
                                    }`}
                            >
                                {r || 'Full Registry'}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Users Table */}
                <div className="card overflow-hidden p-0 border-slate-100 shadow-xl shadow-slate-100">
                    <div className="overflow-x-auto">
                        {loading ? (
                            <div className="py-32 flex flex-col items-center justify-center gap-6">
                                <div className="w-12 h-12 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
                                <p className="text-slate-400 font-black text-[10px] uppercase tracking-[0.2em] animate-pulse">Syncing user database...</p>
                            </div>
                        ) : filteredUsers.length === 0 ? (
                            <div className="py-32 text-center">
                                <EmptyState icon={Users} title="No records found" description="No registered members match your current refinement criteria." />
                            </div>
                        ) : (
                            <table className="w-full text-left">
                                <thead className="text-[10px] text-slate-400 uppercase font-black bg-slate-50/50 border-b border-slate-100">
                                    <tr>
                                        <th className="px-8 py-5 tracking-widest text-indigo-600">Member Identity</th>
                                        <th className="px-8 py-5 tracking-widest">Authority Role</th>
                                        <th className="px-8 py-5 tracking-widest">Enrollment Date</th>
                                        <th className="px-8 py-5 tracking-widest">Status Verification</th>
                                        <th className="px-8 py-5 tracking-widest text-right">Administrative</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-50">
                                    {filteredUsers.map(u => (
                                        <tr key={u._id} className="hover:bg-indigo-50/30 transition-colors group">
                                            <td className="px-8 py-6">
                                                <div className="flex items-center gap-5">
                                                    <div className="w-12 h-12 rounded-2xl bg-white border border-slate-100 flex items-center justify-center text-indigo-600 font-black shadow-sm group-hover:scale-110 transition-transform overflow-hidden">
                                                        {u.avatar ? <img src={u.avatar} className="w-full h-full object-cover" /> : u.name?.charAt(0).toUpperCase()}
                                                    </div>
                                                    <div>
                                                        <p className="text-base font-black text-slate-900 mb-0.5 leading-tight">{u.name}</p>
                                                        <p className="text-xs text-slate-400 font-medium">{u.email}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-8 py-6">
                                                <div className="flex items-center">
                                                    <select
                                                        className="bg-white border-2 border-slate-50 text-[10px] font-black uppercase tracking-widest text-slate-600 rounded-xl px-4 py-2 focus:outline-none focus:border-indigo-100 hover:bg-slate-50 transition-all cursor-pointer"
                                                        value={u.role}
                                                        onChange={(e) => updateUser(u._id, { role: e.target.value })}
                                                    >
                                                        <option value="student">Student</option>
                                                        <option value="instructor">Instructor</option>
                                                        <option value="admin">Admin</option>
                                                    </select>
                                                </div>
                                            </td>
                                            <td className="px-8 py-6">
                                                <div className="flex flex-col">
                                                    <p className="text-xs font-black text-slate-900">{new Date(u.createdAt).toLocaleDateString('en-GB')}</p>
                                                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">System Join</p>
                                                </div>
                                            </td>
                                            <td className="px-8 py-6">
                                                <button
                                                    onClick={() => updateUser(u._id, { isApproved: !u.isApproved })}
                                                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${u.isApproved
                                                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                                                            : 'bg-rose-50 text-rose-700 border border-rose-100'
                                                        }`}
                                                >
                                                    {u.isApproved ? <><CheckCircle className="h-3.5 w-3.5" /> Activated</> : <><XCircle className="h-3.5 w-3.5" /> Suspended</>}
                                                </button>
                                            </td>
                                            <td className="px-8 py-6 text-right">
                                                <button
                                                    onClick={() => deleteUser(u._id)}
                                                    className="w-10 h-10 flex items-center justify-center text-slate-300 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all ml-auto"
                                                >
                                                    <Trash2 className="h-5 w-5" />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminUsers;
