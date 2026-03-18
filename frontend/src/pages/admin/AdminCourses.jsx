import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import api from '../../lib/api';
import {
    BookOpen, CheckCircle, XCircle, Star, Eye, Trash2,
    Search, Shield, Layout, Filter, ArrowLeft, MoreHorizontal,
    ChevronRight, Calendar, User
} from 'lucide-react';
import { Spinner, EmptyState } from '../../components/ui';
import toast from 'react-hot-toast';

const AdminCourses = () => {
    const [searchParams] = useSearchParams();
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [tab, setTab] = useState(searchParams.get('status') || 'pending');

    const fetchCourses = async () => {
        setLoading(true);
        try {
            const res = await api.get(`/admin/courses?status=${tab}`);
            setCourses(res.data.courses);
        } catch (err) {
            toast.error("Error loading course catalog");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCourses();
    }, [tab]);

    const toggleApproval = async (id, status) => {
        try {
            await api.put(`/admin/courses/${id}/approve`, { status });
            toast.success(`Course ${status === 'approved' ? 'published' : 'rejected'}`);
            fetchCourses();
        } catch (err) {
            toast.error("Action failed");
        }
    };

    const toggleFeature = async (id, currentFeature) => {
        try {
            await api.put(`/admin/courses/${id}/approve`, { isFeatured: !currentFeature });
            toast.success(currentFeature ? "Removed from featured" : "Course featured!");
            fetchCourses();
        } catch (err) {
            toast.error("Action failed");
        }
    };

    const deleteCourse = async (id) => {
        if (!window.confirm("Permanently delete this course?")) return;
        try {
            await api.delete(`/admin/courses/${id}`);
            toast.success("Course purged from system");
            fetchCourses();
        } catch (err) {
            toast.error("Error deleting course");
        }
    };

    return (
        <div className="min-h-screen bg-[#f8fafc]">
            <main className="p-4 md:p-12 lg:p-16">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-16">
                        <div>
                            <div className="inline-block px-3 py-1 bg-indigo-50 text-indigo-700 text-[10px] font-black uppercase tracking-widest rounded-full mb-4">Content Moderation</div>
                            <h1 className="text-5xl font-black text-slate-900 tracking-tighter uppercase">Manage <span className="gradient-text">Courses</span></h1>
                            <p className="text-slate-500 text-lg font-medium mt-1">Review, moderate and feature premium instructor content.</p>
                        </div>
                        <Link to="/admin" className="px-6 py-3 bg-white border border-slate-100 text-slate-600 rounded-2xl flex items-center gap-2 hover:bg-slate-50 transition-all font-black text-[11px] uppercase tracking-widest shadow-sm">
                            <ArrowLeft className="h-4 w-4" /> Back to Panel
                        </Link>
                    </div>

                    <div className="card border-slate-100 overflow-hidden p-0 shadow-xl shadow-slate-100">
                        <div className="flex border-b border-slate-50 overflow-x-auto no-scrollbar">
                            {['pending', 'approved', 'rejected'].map(t => (
                                <button
                                    key={t}
                                    onClick={() => setTab(t)}
                                    className={`px-10 py-6 text-[10px] font-black uppercase tracking-widest transition-all relative shrink-0 ${tab === t 
                                        ? 'text-indigo-600' 
                                        : 'text-slate-400 hover:text-slate-900 hover:bg-slate-50'
                                    }`}
                                >
                                    {t} Content
                                    {t === 'pending' && courses.length > 0 && (
                                        <span className="ml-3 px-2 py-0.5 bg-rose-500 text-white rounded-full text-[8px] animate-pulse">
                                            {courses.length}
                                        </span>
                                    )}
                                    {tab === t && <div className="absolute bottom-0 left-0 right-0 h-1 bg-indigo-600"></div>}
                                </button>
                            ))}
                        </div>

                        <div className="p-8">
                            {loading ? (
                                <div className="py-32 flex flex-col items-center justify-center gap-6">
                                    <div className="w-12 h-12 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
                                    <p className="text-slate-400 font-black text-[10px] uppercase tracking-[0.2em] animate-pulse">Syncing course catalog...</p>
                                </div>
                            ) : courses.length === 0 ? (
                                <div className="py-32 text-center">
                                    <EmptyState icon={BookOpen} title={`No ${tab} courses found`} description="Everything is currently up to date in this moderation queue." />
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 gap-6">
                                    {courses.map(course => (
                                        <div key={course._id} className="group bg-slate-50/50 p-6 rounded-[2rem] border-2 border-transparent hover:border-indigo-100 hover:bg-white transition-all flex flex-col xl:flex-row gap-8">
                                            <div className="w-full xl:w-64 h-40 bg-white rounded-2xl overflow-hidden shrink-0 border border-slate-100 shadow-sm relative group-hover:shadow-md transition-all">
                                                <img src={course.thumbnail} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt="" />
                                                <div className="absolute top-3 left-3 flex gap-2">
                                                    {course.isFeatured && (
                                                        <span className="px-3 py-1 bg-amber-400 text-amber-900 text-[8px] font-black uppercase tracking-widest rounded-lg shadow-lg">Featured</span>
                                                    )}
                                                </div>
                                            </div>

                                            <div className="flex-1 min-w-0">
                                                <div className="flex flex-col lg:flex-row justify-between items-start gap-4 mb-6">
                                                    <div>
                                                        <p className="text-[10px] text-indigo-600 font-black uppercase tracking-[0.2em] mb-2">{course.category} • {course.level}</p>
                                                        <h3 className="text-2xl font-black text-slate-900 leading-tight group-hover:text-indigo-600 transition-colors truncate">{course.title}</h3>
                                                    </div>
                                                    <div className="flex flex-col items-end shrink-0">
                                                        <span className="text-3xl font-black text-slate-900 tracking-tight">
                                                            ৳{(course.discountPrice > 0 ? course.discountPrice : course.price).toLocaleString()}
                                                        </span>
                                                        {course.discountPrice > 0 && (
                                                            <span className="text-xs text-slate-400 line-through font-bold">৳{course.price.toLocaleString()}</span>
                                                        )}
                                                    </div>
                                                </div>

                                                <div className="flex flex-wrap gap-8 py-6 border-y border-slate-100 mb-8">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-10 h-10 rounded-xl bg-white border border-slate-100 flex items-center justify-center text-slate-400 shadow-sm"><User className="h-4 w-4" /></div>
                                                        <div>
                                                            <p className="text-[9px] uppercase font-black text-slate-400 tracking-widest">Instructor</p>
                                                            <p className="text-sm font-black text-slate-700 truncate">{course.instructor?.name || 'Academic Expert'}</p>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-10 h-10 rounded-xl bg-white border border-slate-100 flex items-center justify-center text-slate-400 shadow-sm"><Calendar className="h-4 w-4" /></div>
                                                        <div>
                                                            <p className="text-[9px] uppercase font-black text-slate-400 tracking-widest">Submitted</p>
                                                            <p className="text-sm font-black text-slate-700">{new Date(course.createdAt).toLocaleDateString('en-GB')}</p>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-10 h-10 rounded-xl bg-white border border-slate-100 flex items-center justify-center text-slate-400 shadow-sm"><BookOpen className="h-4 w-4" /></div>
                                                        <div>
                                                            <p className="text-[9px] uppercase font-black text-slate-400 tracking-widest">Lessons</p>
                                                            <p className="text-sm font-black text-slate-700">{course.lessons?.length || 0} Modules</p>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="flex flex-wrap items-center gap-4">
                                                    <Link to={`/courses/${course._id}`} className="px-6 py-3 bg-white border-2 border-slate-50 text-slate-600 rounded-xl text-[10px] font-black uppercase tracking-widest hover:border-indigo-100 hover:text-indigo-600 hover:bg-white transition-all flex items-center gap-2">
                                                        <Eye className="h-4 w-4" /> Review Content
                                                    </Link>

                                                    {tab === 'pending' && (
                                                        <>
                                                            <button onClick={() => toggleApproval(course._id, 'approved')} className="px-6 py-3 bg-indigo-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-700 shadow-lg shadow-indigo-100 flex items-center gap-2 transition-all">
                                                                <CheckCircle className="h-4 w-4" /> Approve & Publish
                                                            </button>
                                                            <button onClick={() => toggleApproval(course._id, 'rejected')} className="px-6 py-3 bg-rose-50 text-rose-600 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-rose-100 border border-rose-100 flex items-center gap-2 transition-all">
                                                                <XCircle className="h-4 w-4" /> Reject
                                                            </button>
                                                        </>
                                                    )}

                                                    {tab === 'approved' && (
                                                        <button
                                                            onClick={() => toggleFeature(course._id, course.isFeatured)}
                                                            className={`px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 transition-all ${course.isFeatured 
                                                                ? 'bg-amber-400 text-amber-900 shadow-lg shadow-amber-100' 
                                                                : 'bg-white border-2 border-slate-50 text-amber-600 hover:border-amber-100 hover:bg-amber-50'
                                                            }`}
                                                        >
                                                            <Star className={`h-4 w-4 ${course.isFeatured ? 'fill-current' : ''}`} />
                                                            {course.isFeatured ? "Featured Content" : "Add to Featured"}
                                                        </button>
                                                    )}

                                                    {tab === 'rejected' && (
                                                        <button onClick={() => toggleApproval(course._id, 'approved')} className="px-6 py-3 bg-indigo-50 text-indigo-600 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-100 border border-indigo-100 flex items-center gap-2 transition-all">
                                                            <CheckCircle className="h-4 w-4" /> Re-Approve Content
                                                        </button>
                                                    )}

                                                    <button onClick={() => deleteCourse(course._id)} className="ml-auto w-12 h-12 flex items-center justify-center text-slate-300 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all">
                                                        <Trash2 className="h-5 w-5" />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

// Internal icon helpers for standalone page
const UsersIcon = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>;
const LogOutIcon = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>;

export default AdminCourses;
