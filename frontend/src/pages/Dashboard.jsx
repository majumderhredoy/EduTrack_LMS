import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import {
    BookOpen, PlayCircle, Trophy, Clock,
    ChevronRight, Layout, Search, Filter, ShieldCheck, ArrowRight
} from 'lucide-react';

const API_URL = 'http://localhost/EduTrack%20LMS/backend/api.php';

const Dashboard = () => {
    const [enrolledCourses, setEnrolledCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState(null);
    const [totalCourseFees, setTotalCourseFees] = useState(0);
    const navigate = useNavigate();

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (!storedUser) {
            navigate('/login');
            return;
        }
        const u = JSON.parse(storedUser);
        setUser(u);
        fetchEnrolledCourses(u.id);
    }, []);

    const fetchEnrolledCourses = async (userId) => {
        try {
            const res = await axios.get(`${API_URL}?action=getEnrollments&user_id=${userId}`);
            setEnrolledCourses(res.data);
            const fees = res.data.reduce((sum, item) => sum + parseFloat(item.amount || 0), 0);
            setTotalCourseFees(fees);
            setLoading(false);
        } catch (error) {
            console.error(error);
            setLoading(false);
        }
    };

    if (loading) return (
        <div className="flex justify-center items-center h-screen bg-white">
            <div className="w-12 h-12 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
        </div>
    );

    return (
        <div className="bg-[#f8fafc] min-h-screen pt-24 pb-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">

                {/* Dashboard Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-16">
                    <div>
                        <div className="inline-block px-3 py-1 bg-indigo-50 text-indigo-700 text-[10px] font-black uppercase tracking-widest rounded-full mb-4">Student Portal</div>
                        <h1 className="text-5xl font-black text-slate-900 tracking-tighter">Welcome back, <span className="gradient-text">{user?.name}</span>! 👋</h1>
                        <p className="text-slate-500 font-medium text-lg mt-2">You have completed 45% of your path this month.</p>
                    </div>
                    
                    <div className="flex flex-wrap gap-4">
                        <div className="card p-6 flex items-center gap-5 border-indigo-100/50">
                            <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center shadow-inner">
                                <BookOpen className="h-7 w-7" />
                            </div>
                            <div>
                                <div className="text-2xl font-black text-slate-900 tracking-tighter">{enrolledCourses.length}</div>
                                <div className="text-[10px] uppercase font-black text-slate-400 tracking-widest">Enrolled Courses</div>
                            </div>
                        </div>
                        
                        <div className="card p-6 flex items-center gap-5 border-indigo-100/50">
                            <div className="w-14 h-14 bg-violet-50 text-violet-600 rounded-2xl flex items-center justify-center shadow-inner">
                                <Trophy className="h-7 w-7" />
                            </div>
                            <div>
                                <div className="text-2xl font-black text-slate-900 tracking-tighter">1,240</div>
                                <div className="text-[10px] uppercase font-black text-slate-400 tracking-widest">Achieved Points</div>
                            </div>
                        </div>

                        <div className="card p-6 flex items-center gap-5 border-indigo-100/50">
                            <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center shadow-inner">
                                <ShieldCheck className="h-7 w-7" />
                            </div>
                            <div>
                                <div className="text-2xl font-black text-slate-900 tracking-tighter leading-none">৳ {totalCourseFees.toLocaleString()}</div>
                                <div className="text-[10px] uppercase font-black text-slate-400 tracking-widest mt-1">Total Investment</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* My Courses Section */}
                <div className="space-y-10">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                        <h2 className="text-3xl font-black text-slate-900 tracking-tighter flex items-center gap-4">
                            <div className="w-10 h-10 bg-white shadow-lg rounded-xl flex items-center justify-center">
                                <Layout className="h-6 w-6 text-indigo-600" />
                            </div>
                            Your Learning Path
                        </h2>
                        <div className="flex items-center gap-3 bg-white px-6 py-3 rounded-2xl border border-slate-100 shadow-sm group focus-within:border-indigo-200 transition-all">
                            <Search className="h-4 w-4 text-slate-300 group-focus-within:text-indigo-500" />
                            <input type="text" placeholder="Search courses..." className="bg-transparent outline-none text-sm font-black text-slate-900 placeholder:text-slate-300 placeholder:font-medium" />
                        </div>
                    </div>

                    {enrolledCourses.length === 0 ? (
                        <div className="bg-white rounded-[3rem] p-24 text-center shadow-2xl shadow-indigo-100/20 border border-slate-50">
                            <div className="w-24 h-24 bg-slate-50 rounded-[2rem] flex items-center justify-center mx-auto mb-10 rotate-3">
                                <BookOpen className="h-10 w-10 text-slate-200" />
                            </div>
                            <h3 className="text-3xl font-black text-slate-900 tracking-tight">Expand your horizon</h3>
                            <p className="text-slate-500 mt-3 mb-12 max-w-sm mx-auto font-medium text-lg leading-relaxed">It seems you haven't started your path yet. Browse our premium courses to begin.</p>
                            <Link to="/courses" className="btn-primary px-10 py-4 flex items-center gap-3 mx-auto w-fit shadow-xl shadow-indigo-100">
                                Browse Catalog <ChevronRight className="h-5 w-5" />
                            </Link>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                            {enrolledCourses.map((enrollment) => (
                                <div key={enrollment.id} className="card overflow-hidden group hover:-translate-y-2 transition-all duration-500 flex flex-col h-full bg-white">
                                    <div className="aspect-[16/10] relative overflow-hidden bg-slate-100">
                                        <img src={enrollment.image_url} alt={enrollment.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
                                        <div className="absolute inset-0 bg-indigo-900/10 group-hover:bg-indigo-900/20 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100">
                                            <div className="w-14 h-14 bg-white/95 rounded-2xl flex items-center justify-center shadow-2xl transform scale-50 group-hover:scale-100 transition-all duration-500">
                                                <PlayCircle className="h-8 w-8 text-indigo-600" />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="p-8 flex-1 flex flex-col">
                                        <div className="flex items-center gap-2 mb-6">
                                            <span className="px-3 py-1 bg-indigo-50 text-indigo-700 text-[10px] font-black uppercase tracking-widest rounded-lg">Course Active</span>
                                            {enrollment.payment_status === 'paid' ? (
                                                <span className="px-2.5 py-1 bg-emerald-50 text-emerald-700 text-[9px] font-black uppercase tracking-widest rounded-lg flex items-center gap-1.5 shadow-sm">
                                                    <ShieldCheck className="h-3 w-3" /> Verified
                                                </span>
                                            ) : (
                                                <span className="px-2.5 py-1 bg-amber-50 text-amber-700 text-[9px] font-black uppercase tracking-widest rounded-lg">Pending Validation</span>
                                            )}
                                        </div>
                                        <h3 className="text-xl font-black text-slate-900 mb-6 group-hover:text-indigo-600 transition-colors line-clamp-2 leading-tight uppercase tracking-tight">
                                            {enrollment.title}
                                        </h3>
                                        
                                        <div className="mt-auto space-y-4">
                                            <div className="flex justify-between items-end">
                                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Completion Progress</p>
                                                <span className="text-sm font-black text-indigo-600 tracking-tight">45%</span>
                                            </div>
                                            <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden shadow-inner flex">
                                                <div className="bg-indigo-600 h-full rounded-full transition-all duration-1000 shadow-[0_0_12px_rgba(79,70,229,0.3)]" style={{ width: '45%' }}></div>
                                            </div>
                                            
                                            <Link to={`/course/${enrollment.course_id}`} className="btn-primary w-full py-4 mt-6 flex items-center justify-center gap-3 uppercase text-[11px] tracking-[0.2em] shadow-lg shadow-indigo-100 group">
                                                Continue Path <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                                            </Link>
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

export default Dashboard;
