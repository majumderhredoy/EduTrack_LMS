import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import api from '../../lib/api';
import {
    Users, BookOpen, DollarSign, Clock, Shield, Search,
    Settings, CheckCircle, XCircle, TrendingUp, Layout, Menu,
    LogOut, Bell, ChevronRight, GraduationCap, ArrowRight
} from 'lucide-react';
import { Spinner, StatCard } from '../../components/ui';
import { useAuthStore } from '../../store/authStore';
import toast from 'react-hot-toast';

const AdminDashboard = () => {
    const { logout, user } = useAuthStore();
    const navigate = useNavigate();
    const location = useLocation();
    const isActive = (path) => location.pathname === path;
    const [stats, setStats] = useState(null);
    const [latestEnrollments, setLatestEnrollments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAdminData = async () => {
            try {
                const [statsRes, enrRes] = await Promise.all([
                    api.get('/admin/stats'),
                    api.get('/admin/enrollments')
                ]);
                setStats(statsRes.data);
                setLatestEnrollments(enrRes.data);
            } catch (err) {
                toast.error("Error loading admin data");
                navigate('/');
            } finally {
                setLoading(false);
            }
        };
        fetchAdminData();
    }, [navigate]);

    if (loading) return (
        <div className="h-screen flex items-center justify-center bg-white">
            <div className="w-12 h-12 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
        </div>
    );

    return (
        <div className="min-h-screen bg-slate-50 flex">
            {/* Professional Sidebar */}
            <aside className="w-72 bg-white border-r border-slate-200 hidden lg:flex flex-col fixed inset-y-0 shadow-sm z-50">
                <div className="p-8 border-b border-slate-100">
                    <Link to="/" className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-100">
                            <Shield className="h-6 w-6 text-white" />
                        </div>
                        <span className="text-2xl font-black text-slate-900 uppercase tracking-tighter">Admin<span className="text-indigo-600">Core</span></span>
                    </Link>
                </div>

                <nav className="flex-1 p-6 space-y-2 overflow-y-auto">
                    <Link to="/admin" className={`flex items-center gap-3 px-5 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${isActive('/admin') ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-200' : 'text-slate-500 hover:bg-slate-50 hover:text-indigo-600 active:scale-95'}`}>
                        <Layout className="h-4 w-4" /> Dashboard
                    </Link>
                    <Link to="/admin/courses" className="flex items-center gap-3 px-5 py-4 text-slate-500 hover:text-indigo-600 hover:bg-slate-50 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all active:scale-95 group">
                        <BookOpen className="h-4 w-4 text-slate-300 group-hover:text-indigo-600" /> Catalog
                    </Link>
                    <Link to="/admin/users" className="flex items-center gap-3 px-5 py-4 text-slate-500 hover:text-indigo-600 hover:bg-slate-50 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all active:scale-95 group">
                        <Users className="h-4 w-4 text-slate-300 group-hover:text-indigo-600" /> Students
                    </Link>

                    <p className="px-4 text-[10px] font-black text-slate-400 uppercase tracking-widest mt-10 mb-4">Financial Operations</p>
                    <Link to="/admin/payments" className="flex items-center gap-3 px-5 py-4 text-slate-500 hover:text-indigo-600 hover:bg-slate-50 rounded-2xl text-xs font-black uppercase tracking-widest transition-all group">
                        <DollarSign className="h-4 w-4 text-slate-300 group-hover:text-indigo-600" /> Revenue
                    </Link>

                    <p className="px-4 text-[10px] font-black text-slate-400 uppercase tracking-widest mt-10 mb-4">Configuration</p>
                    <button className="w-full flex items-center gap-3 px-5 py-4 text-slate-500 hover:text-indigo-600 hover:bg-slate-50 rounded-2xl text-xs font-black uppercase tracking-widest transition-all group text-left">
                        <Settings className="h-4 w-4 text-slate-300 group-hover:text-indigo-600" /> Site Settings
                    </button>
                </nav>

                <div className="p-6 border-t border-slate-100">
                    <button
                        onClick={() => { logout(); navigate('/login'); }}
                        className="w-full flex items-center gap-4 px-5 py-4 text-rose-500 hover:bg-rose-50 rounded-2xl text-xs font-black uppercase tracking-widest transition-all"
                    >
                        <LogOut className="h-4 w-4" /> Sign Out
                    </button>
                </div>
            </aside>

            {/* Main Interface */}
            <main className="flex-1 lg:ml-72 p-6 md:p-12">
                {/* Header Context */}
                <header className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-16">
                    <div>
                        <div className="inline-block px-3 py-1 bg-indigo-50 text-indigo-700 text-[10px] font-black uppercase tracking-widest rounded-full mb-4">System Console</div>
                        <h2 className="text-4xl font-black text-slate-900 tracking-tighter uppercase">Platform <span className="gradient-text">Insights</span></h2>
                        <p className="text-slate-500 text-lg font-medium mt-1">Global monitoring of revenue, users and content.</p>
                    </div>
                    
                    <div className="flex items-center gap-6">
                        <div className="relative">
                            <button className="w-12 h-12 flex items-center justify-center text-slate-400 hover:text-indigo-600 bg-white border border-slate-100 rounded-2xl transition-all shadow-sm">
                                <Bell className="h-6 w-6" />
                                <span className="absolute top-3 right-3 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-white"></span>
                            </button>
                        </div>
                        <div className="flex items-center gap-4 px-6 py-3 bg-white border border-slate-100 rounded-2xl shadow-sm">
                            <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white text-sm font-black shadow-lg shadow-indigo-100">
                                {user?.name?.[0] || 'A'}
                            </div>
                            <div className="hidden sm:block">
                                <p className="text-xs font-black text-slate-900 uppercase tracking-tight leading-none mb-1">{user?.name}</p>
                                <p className="text-[9px] text-slate-400 uppercase font-black tracking-widest">Master Admin</p>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Dashboard Stats */}
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-8 mb-16">
                    <StatCard label="Net Revenue" value={`৳${(stats?.totalRevenue || 0).toLocaleString()}`} icon={DollarSign} color="indigo" change={12} />
                    <StatCard label="Total Users" value={stats?.totalUsers || 0} icon={Users} color="slate" change={8} />
                    <StatCard label="Waiting Approval" value={stats?.pendingCourses || 0} icon={Clock} color="rose" />
                    <StatCard label="Enrollments" value={stats?.totalEnrollments || 0} icon={BookOpen} color="indigo" change={15} />
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-12 gap-12">
                    {/* Live Transactions Section */}
                    <div className="xl:col-span-8">
                        <div className="card shadow-2xl shadow-slate-200/50 p-0 border-indigo-50 overflow-hidden bg-white">
                            <div className="p-8 border-b border-slate-50 flex justify-between items-center bg-white">
                                <h3 className="text-slate-900 font-black text-sm uppercase tracking-widest flex items-center gap-3">
                                    <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                                    Live Ledger
                                </h3>
                                <Link to="/admin/payments" className="text-[11px] font-black text-indigo-600 hover:text-indigo-800 uppercase tracking-widest border-b border-transparent hover:border-indigo-600 transition-all">Manage All</Link>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead className="text-[10px] text-slate-400 uppercase font-black bg-slate-50/50">
                                        <tr>
                                            <th className="px-8 py-5">Full Member Details</th>
                                            <th className="px-8 py-5">Product/Course</th>
                                            <th className="px-8 py-5">Value</th>
                                            <th className="px-8 py-5">Purchased On</th>
                                            <th className="px-8 py-5 text-right">Verification</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-50">
                                        {latestEnrollments.slice(0, 5).map((enr, i) => (
                                            <tr key={i} className="hover:bg-slate-50/50 transition-colors group">
                                                <td className="px-8 py-6">
                                                    <div>
                                                        <p className="text-sm font-black text-slate-900 uppercase tracking-tight group-hover:text-indigo-700 transition-colors">{enr.student?.name}</p>
                                                        <p className="text-[11px] text-slate-400 font-medium">{enr.student?.email}</p>
                                                    </div>
                                                </td>
                                                <td className="px-8 py-6">
                                                    <p className="text-sm text-slate-600 font-medium truncate max-w-[180px]">{enr.course?.title}</p>
                                                </td>
                                                <td className="px-8 py-6">
                                                    <p className="text-sm font-black text-slate-900 font-sans tracking-tight">৳{enr.amount}</p>
                                                </td>
                                                <td className="px-8 py-6 text-[11px] font-black text-slate-400 uppercase tracking-widest">
                                                    {new Date(enr.enrolledAt).toLocaleDateString('en-US', { day: '2-digit', month: 'short' })}
                                                </td>
                                                <td className="px-8 py-6 text-right">
                                                    <span className={`px-3 py-1 text-[9px] font-black uppercase tracking-widest rounded-lg border shadow-sm ${
                                                        enr.status === 'paid' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                                                        enr.status === 'pending' ? 'bg-amber-50 text-amber-700 border-amber-100' :
                                                        'bg-rose-50 text-rose-700 border-rose-100'
                                                    }`}>{enr.status}</span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    {/* Operational Shortcuts */}
                    <div className="xl:col-span-4 space-y-10">
                        <div className="card p-8 bg-slate-900 text-white shadow-2xl shadow-indigo-200 order-first xl:order-none">
                            <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-indigo-400 mb-6">Action Required</h3>
                            <div className="space-y-4">
                                <div className="p-5 bg-white/5 rounded-2xl border border-white/5 flex items-center justify-between group hover:bg-white/10 transition-all cursor-pointer">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 bg-amber-500 rounded-2xl flex items-center justify-center text-slate-900 shadow-lg shadow-amber-500/20">
                                            <BookOpen className="h-6 w-6" />
                                        </div>
                                        <div>
                                            <p className="text-base font-black tracking-tight">{stats.pendingCourses} Courses</p>
                                            <p className="text-[10px] text-indigo-300 uppercase font-black tracking-widest">Review Pipeline</p>
                                        </div>
                                    </div>
                                    <ChevronRight className="h-5 w-5 text-indigo-400 group-hover:translate-x-1 transition-transform" />
                                </div>

                                <div className="p-5 bg-white/5 rounded-2xl border border-white/5 flex items-center justify-between group hover:bg-white/10 transition-all cursor-pointer">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 bg-indigo-500 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-indigo-500/20">
                                            <Users className="h-6 w-6" />
                                        </div>
                                        <div>
                                            <p className="text-base font-black tracking-tight">0 Pending</p>
                                            <p className="text-[10px] text-indigo-300 uppercase font-black tracking-widest">KYC Requests</p>
                                        </div>
                                    </div>
                                    <ChevronRight className="h-5 w-5 text-indigo-400 group-hover:translate-x-1 transition-transform" />
                                </div>
                            </div>
                            <Link to="/admin/courses" className="mt-8 btn-primary">
                                Platform Core <ArrowRight className="h-4 w-4" />
                            </Link>
                        </div>

                        <div className="card p-8 bg-white border-slate-100 shadow-xl shadow-slate-100">
                            <h3 className="text-[11px] font-black uppercase tracking-widest text-slate-400 mb-8">System Access</h3>
                            <div className="grid grid-cols-2 gap-4">
                                {['Security', 'Analytics', 'Coupons', 'Audit'].map((tag) => (
                                    <button key={tag} className="p-4 bg-slate-50 border border-slate-100 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-500 hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-100 transition-all shadow-sm">
                                        {tag}
                                    </button>
                                ))}
                            </div>
                            <div className="mt-10 p-5 bg-indigo-50 rounded-2xl flex items-center gap-4">
                                <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white">
                                    <TrendingUp className="h-5 w-5" />
                                </div>
                                <div>
                                    <p className="text-[10px] text-indigo-600 uppercase font-black tracking-widest">Platform Growth</p>
                                    <p className="text-sm font-black text-indigo-900 tracking-tight">+18.4% This Week</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default AdminDashboard;
