import React, { useEffect, useState } from 'react';
import { 
    CheckCircle, XCircle, Clock, Search, Filter, 
    ArrowLeft, DollarSign, User, BookOpen, ExternalLink,
    AlertCircle, ShieldCheck, CreditCard
} from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../../lib/api';
import toast from 'react-hot-toast';

const AdminPayments = () => {
    const [enrollments, setEnrollments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');

    const fetchEnrollments = async () => {
        try {
            setLoading(true);
            const res = await api.get('/admin/enrollments');
            setEnrollments(res.data || []);
        } catch (err) {
            toast.error("Failed to load transactions");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEnrollments();
    }, []);

    const handleVerify = async (id) => {
        try {
            await api.put(`/admin/enrollments/${id}/verify`);
            toast.success("Transaction verified successfully");
            fetchEnrollments();
        } catch (err) {
            toast.error("Verification failed");
        }
    };

    const handleReject = async (id) => {
        if (!window.confirm("Are you sure you want to reject this transaction?")) return;
        try {
            await api.put(`/admin/enrollments/${id}/reject`);
            toast.success("Transaction rejected");
            fetchEnrollments();
        } catch (err) {
            toast.error("Process failed");
        }
    };

    const filtered = enrollments.filter(enr => {
        const matchesSearch = 
            enr.student?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            enr.transactionId?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            enr.course?.title?.toLowerCase().includes(searchTerm.toLowerCase());
        
        const matchesStatus = filterStatus === 'all' || enr.status === filterStatus;
        
        return matchesSearch && matchesStatus;
    });

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center bg-white">
            <div className="w-12 h-12 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
        </div>
    );

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            {/* Header */}
            <header className="bg-white border-b border-slate-100 sticky top-0 z-30">
                <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
                    <div className="flex items-center gap-6">
                        <Link to="/admin" className="p-3 bg-slate-50 text-slate-400 hover:text-indigo-600 rounded-2xl transition-all">
                            <ArrowLeft className="h-5 w-5" />
                        </Link>
                        <div>
                            <h1 className="text-2xl font-black text-slate-900 tracking-tighter uppercase">Revenue <span className="gradient-text">Protocol</span></h1>
                            <p className="text-xs font-black text-slate-400 uppercase tracking-widest mt-1">Manual payment verification portal</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="px-5 py-2.5 bg-indigo-50 text-indigo-700 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                            <ShieldCheck className="h-3.5 w-3.5" /> Security Active
                        </div>
                    </div>
                </div>
            </header>

            {/* Content */}
            <main className="max-w-7xl mx-auto w-full px-6 py-12">
                {/* Insights Row */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                    <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-200/50">
                        <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-600 mb-6">
                            <Clock className="h-6 w-6" />
                        </div>
                        <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">Pending Validation</p>
                        <h3 className="text-3xl font-black text-slate-900 tracking-tighter">{enrollments.filter(e => e.status === 'pending').length}</h3>
                    </div>
                    <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-200/50">
                        <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 mb-6">
                            <CheckCircle className="h-6 w-6" />
                        </div>
                        <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">Successful Orders</p>
                        <h3 className="text-3xl font-black text-slate-900 tracking-tighter">{enrollments.filter(e => e.status === 'paid').length}</h3>
                    </div>
                    <div className="bg-indigo-600 p-8 rounded-[2rem] shadow-xl shadow-indigo-100 text-white">
                        <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-white mb-6">
                            <DollarSign className="h-6 w-6" />
                        </div>
                        <p className="text-xs font-black text-indigo-200 uppercase tracking-widest mb-1">Gross Inflow</p>
                        <h3 className="text-3xl font-black tracking-tighter">৳{enrollments.filter(e => e.status === 'paid').reduce((acc, curr) => acc + (curr.amount || 0), 0).toLocaleString()}</h3>
                    </div>
                </div>

                {/* Filters */}
                <div className="flex flex-col md:flex-row gap-6 mb-8">
                    <div className="flex-1 relative">
                        <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                        <input 
                            type="text"
                            placeholder="Search by Student Name or Transaction ID..."
                            className="w-full pl-14 pr-6 py-5 bg-white border border-slate-100 rounded-[1.5rem] focus:outline-none focus:ring-4 focus:ring-indigo-50 text-sm font-medium transition-all"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="flex items-center gap-3 bg-white px-4 py-2 border border-slate-100 rounded-[1.5rem]">
                        <Filter className="h-4 w-4 text-slate-400 ml-2" />
                        <select 
                            className="bg-transparent border-none focus:ring-0 text-xs font-black uppercase tracking-widest p-3 pr-8 cursor-pointer"
                            value={filterStatus}
                            onChange={(e) => setFilterStatus(e.target.value)}
                        >
                            <option value="all">Every State</option>
                            <option value="pending">Pending Only</option>
                            <option value="paid">Verified Only</option>
                            <option value="rejected">Rejected Only</option>
                        </select>
                    </div>
                </div>

                {/* Table */}
                <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-2xl shadow-slate-200/50 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="bg-slate-50/50">
                                    <th className="px-8 py-6 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Transaction Details</th>
                                    <th className="px-8 py-6 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Member & Product</th>
                                    <th className="px-8 py-6 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Method & Value</th>
                                    <th className="px-8 py-6 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Temporal Log</th>
                                    <th className="px-8 py-6 text-right text-[10px] font-black text-slate-400 uppercase tracking-widest">Executive Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {filtered.length === 0 ? (
                                    <tr>
                                        <td colSpan="5" className="px-8 py-20 text-center">
                                            <div className="flex flex-col items-center gap-4">
                                                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center">
                                                    <AlertCircle className="h-8 w-8 text-slate-300" />
                                                </div>
                                                <p className="text-slate-400 text-sm font-black uppercase tracking-widest">No matching records found</p>
                                            </div>
                                        </td>
                                    </tr>
                                ) : (
                                    filtered.map((enr) => (
                                        <tr key={enr._id} className="hover:bg-slate-50/50 transition-colors group">
                                            <td className="px-8 py-8">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600">
                                                        <CreditCard className="h-6 w-6" />
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-black text-slate-900 tracking-tight">{enr.transactionId || 'N/A'}</p>
                                                        <div className="flex items-center gap-2 mt-1">
                                                            <span className={`px-2 py-0.5 rounded-md text-[9px] font-black uppercase tracking-[0.1em] ${
                                                                enr.status === 'paid' ? 'bg-emerald-50 text-emerald-600' :
                                                                enr.status === 'pending' ? 'bg-amber-50 text-amber-600' : 'bg-rose-50 text-rose-600'
                                                            }`}>
                                                                {enr.status}
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-8 py-8">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-500 font-bold text-sm">
                                                        {enr.student?.name?.[0] || 'U'}
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-black text-slate-900 leading-none mb-1">{enr.student?.name}</p>
                                                        <p className="text-xs text-slate-400 font-medium max-w-[200px] truncate">{enr.course?.title}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-8 py-8">
                                                <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-1">{enr.paymentMethod}</p>
                                                <p className="text-lg font-black text-slate-900 tracking-tighter">৳{(enr.amount || 0).toLocaleString()}</p>
                                            </td>
                                            <td className="px-8 py-8">
                                                <p className="text-xs font-black text-slate-900 leading-none mb-1">
                                                    {new Date(enr.enrolledAt).toLocaleDateString()}
                                                </p>
                                                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                                                    {new Date(enr.enrolledAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                </p>
                                            </td>
                                            <td className="px-8 py-8 text-right">
                                                {enr.status === 'pending' ? (
                                                    <div className="flex items-center justify-end gap-3">
                                                        <button 
                                                            onClick={() => handleReject(enr._id)}
                                                            className="w-10 h-10 flex items-center justify-center bg-rose-50 text-rose-500 hover:bg-rose-500 hover:text-white rounded-xl transition-all"
                                                            title="Reject Payment"
                                                        >
                                                            <XCircle className="h-5 w-5" />
                                                        </button>
                                                        <button 
                                                            onClick={() => handleVerify(enr._id)}
                                                            className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-indigo-100 hover:bg-indigo-700 hover:-translate-y-0.5 transition-all flex items-center gap-2"
                                                        >
                                                            <CheckCircle className="h-4 w-4" /> Verify
                                                        </button>
                                                    </div>
                                                ) : (
                                                    <div className="flex items-center justify-end gap-2 text-slate-300">
                                                        <CheckCircle className="h-5 w-5" />
                                                        <span className="text-[10px] font-black uppercase tracking-widest">Processed</span>
                                                    </div>
                                                )}
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default AdminPayments;
