import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
    Play, Award, Users, BookOpen, Star, ArrowRight, Zap,
    Code, BarChart, Palette, Globe, Shield, TrendingUp, CheckCircle, GraduationCap
} from 'lucide-react';
import api from '../lib/api';
import CourseCard from '../components/CourseCard';
import { Spinner } from '../components/ui';

const CATEGORIES = [
    { name: 'Web Development', icon: Code, color: 'from-blue-500 to-cyan-500' },
    { name: 'Data Science', icon: BarChart, color: 'from-purple-500 to-pink-500' },
    { name: 'Design', icon: Palette, color: 'from-orange-500 to-amber-500' },
    { name: 'Business', icon: TrendingUp, color: 'from-emerald-500 to-teal-500' },
    { name: 'Language', icon: Globe, color: 'from-rose-500 to-red-500' },
    { name: 'Cybersecurity', icon: Shield, color: 'from-slate-500 to-gray-600' },
];

const STATS = [
    { value: '50,000+', label: 'Students Enrolled', icon: Users },
    { value: '500+', label: 'Expert Courses', icon: BookOpen },
    { value: '4.9★', label: 'Average Rating', icon: Star },
    { value: '98%', label: 'Completion Rate', icon: Award },
];

import { useAuthStore } from '../store/authStore';

const HomePage = () => {
    const { user } = useAuthStore();
    const [featured, setFeatured] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        api.get('/courses/featured')
            .then(res => setFeatured(res.data.slice(0, 8)))
            .catch(() => { })
            .finally(() => setLoading(false));
    }, []);

    const handleInstructorClick = () => {
        if (!user) {
            navigate('/register?role=instructor');
        } else if (user.role === 'instructor' || user.role === 'admin') {
            navigate('/instructor');
        } else {
            // Student wants to become instructor - maybe a prompt or direct to register
            navigate('/register?role=instructor');
        }
    };

    return (
        <div className="pt-20 min-h-screen bg-slate-50/50">
            {/* Hero */}
            <section className="relative overflow-hidden pt-16 pb-32">
                {/* Decorative background blurs */}
                <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-indigo-200/40 rounded-full filter blur-[100px] -z-10 animate-pulse-slow" />
                <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-violet-100/50 rounded-full filter blur-[120px] -z-10 animate-pulse-slow" style={{ animationDelay: '2s' }} />

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
                        {/* Left text */}
                        <div className="flex-1 text-center lg:text-left animate-slide-up">
                            <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 border border-indigo-100 rounded-full text-indigo-700 text-xs font-black uppercase tracking-widest mb-8">
                                <Zap className="h-4 w-4 fill-indigo-500 text-indigo-500" /> The Future of Learning
                            </div>

                            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-slate-900 leading-[0.9] mb-8 tracking-tighter uppercase">
                                Unlock Your
                                <br />
                                <span className="gradient-text">Potential</span> with <span className="text-indigo-600">EduTrack.</span>
                            </h1>

                            <p className="text-lg text-slate-600 leading-relaxed mb-12 max-w-xl font-medium">
                                Master real-world skills through our smart and modern Learning Management System. From professional coding to creative design — EduTrack helps you learn, practice, and grow with structured courses, quizzes, and assignments.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start mb-16">
                                <button onClick={() => navigate('/courses')} className="btn-primary">
                                    Explore Courses <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                                </button>
                                <button onClick={handleInstructorClick} className="btn-secondary">
                                    {(!user || (user.role !== 'instructor' && user.role !== 'admin')) ? 'Become Instructor' : 'Academy Hub'}
                                </button>
                            </div>

                            {/* Trust signals */}
                            <div className="flex flex-wrap gap-8 justify-center lg:justify-start">
                                {['Lifetime Access', 'Expert Support', 'Verified Certificates'].map(item => (
                                    <div key={item} className="flex items-center gap-2.5 text-sm font-bold text-slate-500">
                                        <div className="w-6 h-6 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center">
                                            <CheckCircle className="h-3.5 w-3.5 text-emerald-500" />
                                        </div>
                                        {item}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right visual - Overlapping Cards Style */}
                        <div className="flex-1 relative hidden lg:block">
                            <div className="relative z-10 scale-110">
                                {/* Main Image Card */}
                                <div className="card aspect-[4/3] relative group shadow-2xl shadow-indigo-200/20 overflow-hidden">
                                    <img 
                                        src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80" 
                                        alt="Student Learning" 
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 to-transparent" />
                                </div>

                                {/* Floating Stat Card - Slightly Adjusted for balance */}
                                <div className="absolute -top-10 -right-6 glass p-6 rounded-3xl shadow-2xl animate-bounce-slow">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 bg-orange-500/10 rounded-2xl flex items-center justify-center">
                                            <Star className="h-6 w-6 text-orange-500 fill-orange-500" />
                                        </div>
                                        <div>
                                            <p className="text-2xl font-black text-slate-900 leading-none">4.9/5</p>
                                            <p className="text-[11px] text-slate-400 font-bold uppercase tracking-widest mt-1">Platform Rating</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section className="bg-white border-y border-slate-100 py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
                        {STATS.map(({ value, label, icon: Icon }) => (
                            <div key={label} className="text-center">
                                <Icon className="h-8 w-8 text-indigo-500 mx-auto mb-4 opacity-30" />
                                <div className="text-4xl lg:text-5xl font-black text-slate-900 mb-2 tracking-tighter">{value}</div>
                                <div className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">{label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Categories */}
            <section className="py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-6">
                    <div>
                        <div className="inline-block px-4 py-1.5 bg-indigo-50 text-indigo-700 text-[11px] font-black uppercase tracking-widest rounded-full mb-4">Categories</div>
                        <h2 className="section-title mb-0">Discover Most Popular <br /> Topics to Explore</h2>
                    </div>
                    <Link to="/courses" className="btn-secondary group">
                        Browse All Categories <ArrowRight className="h-5 w-5 inline ml-2 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                    {CATEGORIES.map(({ name, icon: Icon, color }) => (
                        <Link
                            key={name}
                            to={`/courses?category=${encodeURIComponent(name)}`}
                            className="group card p-8 text-center"
                        >
                            <div className={`w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center shadow-lg group-hover:rotate-6 transition-transform duration-500`}>
                                <Icon className="h-8 w-8 text-white" />
                            </div>
                            <p className="font-black text-sm text-slate-800 tracking-tight">{name}</p>
                            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-2 group-hover:text-indigo-600 transition-colors">Courses ↗</p>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Featured Courses */}
            <section className="py-32 bg-indigo-600 relative overflow-hidden">
                {/* Visual accents for dark section */}
                <div className="absolute top-0 right-0 w-1/3 h-full bg-indigo-500 skew-x-12 translate-x-1/2 opacity-20" />
                <div className="absolute bottom-0 left-0 w-1/4 h-full bg-violet-700 -skew-x-12 -translate-x-1/2 opacity-30" />

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
                        <div className="text-white">
                            <div className="inline-block px-4 py-1.5 bg-white/10 text-white text-[11px] font-black uppercase tracking-widest rounded-full mb-4">Handpicked</div>
                            <h2 className="text-4xl md:text-6xl font-black mb-0 tracking-tight">Featured Courses</h2>
                            <p className="text-indigo-100 text-lg mt-4 font-medium opacity-80">Highest rated courses by our learners worldwide</p>
                        </div>
                        {user && user.role === 'admin' && (
                            <Link to="/admin" className="hidden lg:flex px-4 py-2 bg-rose-50 text-rose-600 rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-rose-100 transition-all border border-rose-100">Mastery Console</Link>
                        )}
                        <Link to="/courses" className="btn-primary">
                            Explore Catalog
                        </Link>
                    </div>

                    {loading ? (
                        <div className="flex justify-center py-20"><Spinner size="lg" color="white" /></div>
                    ) : featured.length === 0 ? (
                        <div className="text-center py-20 bg-indigo-700/50 rounded-[3rem] border border-white/10">
                            <BookOpen className="h-20 w-20 text-indigo-300 mx-auto mb-6 opacity-30" />
                            <p className="text-white text-xl font-bold">New masterpieces are coming soon!</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                            {featured.map(course => <CourseCard key={course._id} course={course} isDark={true} />)}
                        </div>
                    )}
                </div>
            </section>

            {/* How it works */}
            <section className="py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                <div className="text-center mb-24">
                    <div className="inline-block px-4 py-1.5 bg-indigo-50 text-indigo-700 text-[11px] font-black uppercase tracking-widest rounded-full mb-4">Process</div>
                    <h2 className="section-title">Step-by-Step Excellence</h2>
                    <p className="text-slate-500 text-lg font-medium">Getting started on your dream career is easier than you think</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {[
                        { step: '01', title: 'Find Your Spark', desc: 'Browse our curated catalog and watch free previews to find what inspires you.', icon: Zap, color: 'text-indigo-500' },
                        { step: '02', title: 'Learn with Experts', desc: 'Engage with HD video lessons, interact with instructors, and join the community.', icon: GraduationCap, color: 'text-violet-500' },
                        { step: '03', title: 'Earn Your Badge', desc: 'Complete assessments, build real-world projects, and get your verified certificate.', icon: Award, color: 'text-emerald-500' },
                    ].map(({ step, title, desc, icon: Icon, color }) => (
                        <div key={step} className="relative group">
                            <div className="absolute -top-6 left-8 text-8xl font-black text-slate-100 -z-10 group-hover:text-indigo-50 transition-colors">{step}</div>
                            <div className="p-10 pt-16">
                                <Icon className={`h-12 w-12 ${color} mb-8`} />
                                <h3 className="text-2xl font-black text-slate-900 mb-4">{title}</h3>
                                <p className="text-slate-500 leading-relaxed font-medium">{desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA */}
            <section className="py-24 px-4 bg-slate-50">
                <div className="max-w-6xl mx-auto">
                    <div className="relative overflow-hidden rounded-[3.5rem] bg-black p-16 md:p-24 text-center shadow-2xl">
                        <div className="relative z-10">
                            <h2 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tighter">Ready to Start Your <br /> Success Story?</h2>
                            <p className="text-slate-300 text-xl mb-14 max-w-2xl mx-auto font-medium">Join thousands of students who are already advancing their careers with our premium courses.</p>
                            <div className="flex flex-col sm:flex-row gap-6 justify-center">
                                <Link to="/register" className="bg-white text-black hover:bg-slate-200 transition-colors font-black text-lg px-12 py-5 rounded-2xl shadow-xl hover:-translate-y-1 active:scale-95 duration-300">
                                    Join for Free
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HomePage;
