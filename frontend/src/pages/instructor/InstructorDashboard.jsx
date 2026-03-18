import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../../lib/api';
import {
    Plus, Users, DollarSign, BookOpen, Star, MoreVertical,
    Edit3, Trash2, Eye, Layout, Sliders, Play
} from 'lucide-react';
import { Spinner, StatCard, EmptyState } from '../../components/ui';
import toast from 'react-hot-toast';

const InstructorDashboard = () => {
    const navigate = useNavigate();
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({
        totalStudents: 0,
        totalRevenue: 0,
        avgRating: 0,
        activeCourses: 0
    });

    const fetchData = async () => {
        try {
            const res = await api.get('/courses/my-courses');
            setCourses(res.data);

            const students = res.data.reduce((acc, curr) => acc + (initEnrollments(curr)), 0);
            const revenue = res.data.reduce((acc, curr) => acc + (curr.revenue || 0), 0);
            const ratings = res.data.filter(c => (c.rating || 0) > 0);
            const avg = ratings.length > 0 ? ratings.reduce((acc, curr) => acc + (curr.rating || 0), 0) / ratings.length : 0;

            setStats({
                totalStudents: students,
                totalRevenue: revenue,
                avgRating: avg.toFixed(1),
                activeCourses: res.data.length
            });
        } catch (err) {
            toast.error("Error loading dashboard data");
        } finally {
            setLoading(false);
        }
    };

    const initEnrollments = (c) => parseInt(c.totalEnrollments || 0);

    useEffect(() => {
        fetchData();
    }, []);

    const deleteCourse = async (id) => {
        if (!window.confirm("Are you sure you want to delete this course? This action cannot be undone.")) return;
        try {
            await api.delete(`/courses/${id}`);
            toast.success("Course deleted successfully");
            fetchData();
        } catch (err) {
            toast.error("Error deleting course");
        }
    };

    if (loading) return (
        <div className="flex justify-center items-center h-screen bg-white">
            <div className="w-12 h-12 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
        </div>
    );

    return (
        <div className="pt-24 pb-20 min-h-screen bg-[#f8fafc]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-16">
                    <div>
                        <div className="inline-block px-3 py-1 bg-indigo-50 text-indigo-700 text-[10px] font-black uppercase tracking-widest rounded-full mb-4">Instructor Portal</div>
                        <h1 className="text-5xl font-black text-slate-900 tracking-tighter uppercase">Your <span className="gradient-text">Studio</span></h1>
                        <p className="text-slate-500 text-lg font-medium mt-1">Manage your intellectual property and track performance.</p>
                    </div>
                    <Link to="/instructor/create" className="btn-primary">
                        <Plus className="h-5 w-5" /> Start New Project
                    </Link>
                </div>

                {/* Performance Metrics */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
                    <StatCard label="Student Reach" value={stats.totalStudents} icon={Users} color="indigo" />
                    <StatCard label="Net Earnings" value={`৳${stats.totalRevenue.toLocaleString()}`} icon={DollarSign} color="emerald" />
                    <StatCard label="Course Quality" value={`${stats.avgRating}★`} icon={Star} color="amber" />
                    <StatCard label="Active Portfolio" value={stats.activeCourses} icon={BookOpen} color="indigo" />
                </div>

                {/* Navigation Tabs */}
                <div className="flex items-center gap-10 mb-12 border-b border-slate-100">
                    <button className="text-indigo-600 border-b-4 border-indigo-600 pb-5 text-sm font-black uppercase tracking-widest">Active Content</button>
                    <button className="text-slate-400 pb-5 hover:text-indigo-500 transition-colors text-sm font-black uppercase tracking-widest">Market Insights</button>
                    <button className="text-slate-400 pb-5 hover:text-indigo-500 transition-colors text-sm font-black uppercase tracking-widest">Settings</button>
                </div>

                {/* Course List */}
                <div className="space-y-8">
                    {courses.length === 0 ? (
                        <EmptyState
                            icon={Layout}
                            title="Your library is currently empty"
                            description="Start sharing your knowledge with students from over 190 countries."
                            action={<Link to="/instructor/create" className="btn-primary">Launch Course</Link>}
                        />
                    ) : (
                        <div className="grid grid-cols-1 gap-8">
                            {courses.map((course) => (
                                <div key={course._id} className="premium-card p-6 flex flex-col md:flex-row gap-8 group">
                                    <div className="w-full md:w-80 h-44 bg-slate-50 rounded-2xl overflow-hidden shrink-0 shadow-inner border border-slate-100 transition-transform duration-500 group-hover:scale-[1.02] active:scale-[0.98]">
                                        <img src={course.thumbnail} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt={course.title} />
                                    </div>

                                    <div className="flex-1 flex flex-col justify-between py-2">
                                        <div>
                                            <div className="flex justify-between items-start gap-4">
                                                <h3 className="text-2xl font-black text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors leading-tight uppercase tracking-tight">{course.title}</h3>
                                                <div className="flex items-center gap-2 shrink-0">
                                                    <span className={`px-3 py-1 text-[9px] font-black uppercase tracking-widest rounded-lg border ${
                                                        course.isApproved === 'approved' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                                                        course.isApproved === 'pending' ? 'bg-amber-50 text-amber-700 border-amber-100' :
                                                        'bg-rose-50 text-rose-700 border-rose-100'
                                                    }`}>
                                                        {course.isApproved}
                                                    </span>
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-6">
                                                <div className="flex flex-col gap-1">
                                                    <span className="text-[10px] uppercase font-black text-slate-400 tracking-widest">Students</span>
                                                    <span className="text-base font-black text-slate-900">{course.totalEnrollments}</span>
                                                </div>
                                                <div className="flex flex-col gap-1">
                                                    <span className="text-[10px] uppercase font-black text-slate-400 tracking-widest">Revenue</span>
                                                    <span className="text-base font-black text-slate-900">৳{(course.revenue || 0).toLocaleString()}</span>
                                                </div>
                                                <div className="flex flex-col gap-1">
                                                    <span className="text-[10px] uppercase font-black text-slate-400 tracking-widest">Content</span>
                                                    <span className="text-base font-black text-slate-900">{course.lessons?.length || 0} Modules</span>
                                                </div>
                                                <div className="flex flex-col gap-1">
                                                    <span className="text-[10px] uppercase font-black text-slate-400 tracking-widest">Performance</span>
                                                    <span className="text-base font-black text-amber-600 flex items-center gap-1.5 font-sans">
                                                        {course.rating} <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex flex-wrap items-center gap-4 mt-10">
                                            <Link to={`/courses/${course._id}`} className="px-5 py-2.5 bg-slate-50 text-slate-600 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-100 transition-all flex items-center gap-2 border border-slate-100">
                                                <Eye className="h-3.5 w-3.5" /> Preview
                                            </Link>
                                            <Link to={`/instructor/courses/${course._id}/edit`} className="px-5 py-2.5 bg-indigo-50 text-indigo-700 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-100 transition-all flex items-center gap-2 border border-indigo-100">
                                                <Edit3 className="h-3.5 w-3.5" /> Configure
                                            </Link>
                                            <Link to={`/instructor/courses/${course._id}/lessons`} className="px-5 py-2.5 bg-emerald-50 text-emerald-700 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-emerald-100 transition-all flex items-center gap-2 border border-emerald-100">
                                                <Play className="h-3.5 w-3.5" /> Curriculum
                                            </Link>
                                            <button
                                                onClick={() => deleteCourse(course._id)}
                                                className="px-5 py-2.5 bg-rose-50 text-rose-600 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-rose-100 transition-all flex items-center gap-2 border border-rose-100 ml-auto"
                                            >
                                                <Trash2 className="h-3.5 w-3.5" /> Archive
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
    );
};

export default InstructorDashboard;
