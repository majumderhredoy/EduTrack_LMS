import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../lib/api';
import { useAuthStore } from '../../store/authStore';
import {
    BookOpen, Clock, Award, Star, TrendingUp, PlayCircle,
    Search, Filter, ChevronRight, Layout
} from 'lucide-react';
import { Spinner, StatCard, ProgressBar, EmptyState } from '../../components/ui';

const StudentDashboard = () => {
    const { user } = useAuthStore();
    const [enrollments, setEnrollments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({
        enrolled: 0,
        completed: 0,
        certificates: 0,
        overallProgress: 0
    });

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const res = await api.get('/enrollments/my');
                setEnrollments(res.data);

                // Calculate basic stats
                const completed = res.data.filter(e => e.isCompleted).length;
                const totalProgress = res.data.length > 0
                    ? res.data.reduce((acc, curr) => acc + (curr.progressPercent || 0), 0) / res.data.length
                    : 0;

                setStats({
                    enrolled: res.data.length,
                    completed,
                    certificates: completed,
                    overallProgress: Math.round(totalProgress)
                });
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    if (loading) return (
        <div className="pt-24 min-h-screen container mx-auto px-4 flex justify-center">
            <Spinner size="lg" />
        </div>
    );

    return (
        <div className="pt-24 pb-20 min-h-screen bg-slate-950">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
                    <div>
                        <h1 className="text-3xl font-black text-white mb-2">My <span className="gradient-text">Learning</span></h1>
                        <p className="text-slate-400">Welcome back, {user?.name.split(' ')[0]}! Continue from where you left off.</p>
                    </div>
                    <Link to="/courses" className="btn-primary flex items-center gap-2">
                        <BookOpen className="h-4 w-4" /> Browse More Courses
                    </Link>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    <StatCard label="Enrolled Courses" value={stats.enrolled} icon={BookOpen} color="blue" />
                    <StatCard label="Completed" value={stats.completed} icon={Award} color="emerald" />
                    <StatCard label="Certificates" value={stats.certificates} icon={Award} color="amber" />
                    <StatCard label="Overall Progress" value={`${stats.overallProgress}%`} icon={TrendingUp} color="purple" />
                </div>

                {/* Main Content Areas */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                    {/* Courses List */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-xl font-bold text-white flex items-center gap-2">
                                <Layout className="h-5 w-5 text-emerald-500" />
                                Current Courses
                            </h2>
                        </div>

                        {enrollments.length === 0 ? (
                            <EmptyState
                                icon={BookOpen}
                                title="No courses yet"
                                description="You haven't enrolled in any courses. Start your learning journey today!"
                                action={<Link to="/courses" className="btn-primary">Explore Courses</Link>}
                            />
                        ) : (
                            <div className="space-y-4">
                                {enrollments.map((enr) => (
                                    <Link
                                        key={enr._id}
                                        to={`/learn/${enr.course._id}`}
                                        className="card group flex flex-col sm:flex-row overflow-hidden hover:border-emerald-500/50 transition-all"
                                    >
                                        <div className="w-full sm:w-48 h-32 shrink-0">
                                            <img
                                                src={enr.course.thumbnail}
                                                alt={enr.course.title}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                                            />
                                        </div>
                                        <div className="p-5 flex-1 flex flex-col justify-between">
                                            <div>
                                                <div className="flex justify-between items-start mb-1">
                                                    <h3 className="font-bold text-white group-hover:text-emerald-400 transition-colors">{enr.course.title}</h3>
                                                    {enr.isCompleted && <span className="badge bg-emerald-500/20 text-emerald-400">Completed</span>}
                                                </div>
                                                <p className="text-slate-400 text-sm mb-4">Instructor: {enr.course.instructor?.name}</p>
                                            </div>
                                            <ProgressBar percent={enr.progressPercent || 0} />
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Right Sidebar: Recommended or Stats */}
                    <div className="space-y-8">
                        <div className="card p-6 border-emerald-500/20 bg-emerald-500/5">
                            <h3 className="font-bold text-white mb-4 flex items-center gap-2">
                                <Star className="h-5 w-5 text-amber-400 fill-amber-400" />
                                Featured Tip
                            </h3>
                            <p className="text-sm text-slate-300 leading-relaxed mb-6">
                                Staying consistent is the key to mastering new skills. Try to spend at least 30 minutes every day on your courses.
                            </p>
                            <div className="flex items-center gap-3 p-3 bg-slate-900/50 rounded-xl border border-white/5">
                                <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                                    <Clock className="h-5 w-5 text-emerald-400" />
                                </div>
                                <div>
                                    <p className="text-xs text-slate-400">Time spent today</p>
                                    <p className="text-sm font-bold text-white">45 Minutes</p>
                                </div>
                            </div>
                        </div>

                        <div className="card p-6">
                            <h3 className="font-bold text-white mb-6">Learning Path</h3>
                            <div className="space-y-6">
                                {[
                                    { label: 'Next Lesson', topic: 'Modern UI/UX Principles', course: 'Web Design Masterclass', time: '12m' },
                                    { label: 'Upcoming Quiz', topic: 'React State Management', course: 'React Pro Guide', time: 'Tomorrow' }
                                ].map((item, i) => (
                                    <div key={i} className="relative pl-6 border-l border-slate-700">
                                        <div className="absolute left-[-5px] top-0 w-2.5 h-2.5 rounded-full bg-emerald-500" />
                                        <p className="text-[10px] uppercase font-black text-emerald-500 mb-1">{item.label}</p>
                                        <p className="text-sm font-bold text-white mb-0.5">{item.topic}</p>
                                        <p className="text-xs text-slate-500 mb-2">{item.course}</p>
                                        <span className="text-[10px] px-2 py-0.5 bg-slate-800 rounded text-slate-400">{item.time}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

// Internal icon helper
const CheckCircleIcon = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

export default StudentDashboard;
