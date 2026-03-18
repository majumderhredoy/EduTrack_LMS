import React, { useState } from 'react';
import { useNavigate, Link, useSearchParams } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { User, Mail, Lock, UserPlus, ArrowRight, GraduationCap, Laptop, BookOpen, Shield } from 'lucide-react';
import toast from 'react-hot-toast';

const RegisterPage = () => {
    const [searchParams] = useSearchParams();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: searchParams.get('role') || 'student'
    });

    const { register, loading } = useAuthStore();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = await register(formData);
        if (res.success) {
            toast.success(`Account created successfully!`);
            if (formData.role === 'instructor') navigate('/instructor');
            else navigate('/dashboard');
        } else {
            toast.error(res.message);
        }
    };

    return (
        <div className="min-h-screen bg-white flex flex-col md:flex-row">
            {/* Left side: Premium Branding Panel */}
            <div className="hidden md:flex md:w-5/12 bg-slate-50 p-16 flex-col justify-between relative overflow-hidden border-r border-slate-100">
                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-100/40 rounded-full blur-[120px] -mr-48 -mt-48 opacity-70" />
                <div className="absolute bottom-0 left-0 w-80 h-80 bg-violet-100/40 rounded-full blur-[100px] -ml-20 -mb-20 opacity-70" />

                <Link to="/" className="flex items-center gap-3 relative z-10 group">
                    <div className="w-12 h-12 bg-white shadow-xl shadow-indigo-100 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                        <GraduationCap className="h-7 w-7 text-indigo-600" />
                    </div>
                    <span className="text-2xl font-black text-slate-900 tracking-tighter uppercase">Edu<span className="gradient-text">Track</span></span>
                </Link>

                <div className="relative z-10">
                    <div className="inline-block px-4 py-1.5 bg-indigo-50 text-indigo-700 text-[11px] font-black uppercase tracking-widest rounded-full mb-8">Join the community</div>
                    <h2 className="text-6xl font-black text-slate-900 leading-[1.1] mb-8 tracking-tighter">
                        Start your <br /> <span className="gradient-text">mastery</span> journey.
                    </h2>
                    <p className="text-slate-500 text-xl max-w-md font-medium leading-relaxed">
                        Access world-class education from anywhere. Your path to excellence starts today.
                    </p>
                </div>

                <div className="relative z-10 space-y-6">
                    {[
                        { icon: BookOpen, text: '500+ Handpicked Courses', color: 'text-indigo-600', bg: 'bg-indigo-50' },
                        { icon: Laptop, text: 'Learn at your own pace', color: 'text-violet-600', bg: 'bg-violet-50' },
                        { icon: Shield, text: 'Verified Certificates', color: 'text-emerald-600', bg: 'bg-emerald-50' }
                    ].map((feature, i) => (
                        <div key={i} className="flex items-center gap-4 text-slate-700">
                            <div className={`w-10 h-10 rounded-xl ${feature.bg} flex items-center justify-center shadow-sm`}>
                                <feature.icon className={`h-5 w-5 ${feature.color}`} />
                            </div>
                            <span className="font-black text-sm uppercase tracking-tight">{feature.text}</span>
                        </div>
                    ))}
                </div>
                
                <div className="relative z-10 p-8 bg-white/40 backdrop-blur-xl rounded-[2rem] border border-white/50 flex items-center gap-5">
                    <div className="flex -space-x-3">
                         {[1, 2, 3, 4].map(i => (
                            <img key={i} src={`https://i.pravatar.cc/150?u=${i+10}`} className="w-10 h-10 rounded-full border-4 border-white shadow-sm" alt="user" />
                         ))}
                    </div>
                    <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest leading-tight">
                        Join families of <span className="text-slate-900">50K+ Active Minds</span>
                    </p>
                </div>
            </div>

            {/* Right side: Registration Form */}
            <div className="flex-1 flex items-center justify-center p-8 md:p-20 bg-white">
                <div className="w-full max-w-md animate-fade-in">
                    <div className="mb-12 text-center md:text-left">
                        <h1 className="text-4xl font-black text-slate-900 mb-3 tracking-tighter">CREATE ACCOUNT</h1>
                        <p className="text-slate-500 text-lg font-medium">Start your learning journey with EduTrack today.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-2 gap-4">
                            <button
                                type="button"
                                onClick={() => setFormData(p => ({ ...p, role: 'student' }))}
                                className={`p-4 rounded-2xl border-2 transition-all text-center flex flex-col items-center gap-2 group active:scale-[0.98] ${formData.role === 'student'
                                        ? 'border-indigo-600 bg-indigo-600 text-white shadow-xl shadow-indigo-100'
                                        : 'border-slate-50 bg-slate-50 text-slate-400 hover:border-indigo-100/30'
                                    }`}
                            >
                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${formData.role === 'student' ? 'bg-white/20 scale-110' : 'bg-white shadow-sm'}`}>
                                    <GraduationCap className={`h-5 w-5 transition-colors ${formData.role === 'student' ? 'text-white' : 'text-slate-400'}`} />
                                </div>
                                <span className={`text-[10px] font-black uppercase tracking-[0.2em] transition-colors ${formData.role === 'student' ? 'text-white' : 'text-slate-400 font-bold'}`}>Student</span>
                            </button>
                            <button
                                type="button"
                                onClick={() => setFormData(p => ({ ...p, role: 'instructor' }))}
                                className={`p-4 rounded-2xl border-2 transition-all text-center flex flex-col items-center gap-2 group active:scale-[0.98] ${formData.role === 'instructor'
                                        ? 'border-indigo-600 bg-indigo-600 text-white shadow-xl shadow-indigo-100'
                                        : 'border-slate-50 bg-slate-50 text-slate-400 hover:border-indigo-100/30'
                                    }`}
                            >
                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${formData.role === 'instructor' ? 'bg-white/20 scale-110' : 'bg-white shadow-sm'}`}>
                                    <UserPlus className={`h-5 w-5 transition-colors ${formData.role === 'instructor' ? 'text-white' : 'text-slate-400'}`} />
                                </div>
                                <span className={`text-[10px] font-black uppercase tracking-[0.2em] transition-colors ${formData.role === 'instructor' ? 'text-white' : 'text-slate-400 font-bold'}`}>Instructor</span>
                            </button>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                            <div className="relative group">
                                <User className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-300 group-focus-within:text-indigo-500 transition-colors" />
                                <input
                                    type="text"
                                    required
                                    className="w-full pl-14 pr-6 py-4 bg-slate-50 border-0 focus:bg-white focus:ring-4 focus:ring-indigo-100/50 rounded-2xl text-slate-900 font-bold placeholder:text-slate-300 transition-all outline-none h-14"
                                    placeholder="John Doe"
                                    value={formData.name}
                                    onChange={e => setFormData(p => ({ ...p, name: e.target.value }))}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                            <div className="relative group">
                                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-300 group-focus-within:text-indigo-500 transition-colors" />
                                <input
                                    type="email"
                                    required
                                    className="w-full pl-14 pr-6 py-4 bg-slate-50 border-0 focus:bg-white focus:ring-4 focus:ring-indigo-100/50 rounded-2xl text-slate-900 font-bold placeholder:text-slate-300 transition-all outline-none h-14"
                                    placeholder="john@example.com"
                                    value={formData.email}
                                    onChange={e => setFormData(p => ({ ...p, email: e.target.value }))}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">Secure Password</label>
                            <div className="relative group">
                                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-300 group-focus-within:text-indigo-500 transition-colors" />
                                <input
                                    type="password"
                                    required
                                    className="w-full pl-14 pr-6 py-4 bg-slate-50 border-0 focus:bg-white focus:ring-4 focus:ring-indigo-100/50 rounded-2xl text-slate-900 font-bold placeholder:text-slate-300 transition-all outline-none h-14"
                                    placeholder="••••••••"
                                    value={formData.password}
                                    onChange={e => setFormData(p => ({ ...p, password: e.target.value }))}
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="btn-primary w-full h-16"
                        >
                            {loading ? (
                                <div className="flex items-center gap-3">
                                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    <span>Creating Account</span>
                                </div>
                            ) : (
                                <>
                                    Ignite Journey <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </button>
                    </form>

                    <div className="mt-12 text-center">
                        <p className="text-slate-500 font-medium mb-6">Already have an account?</p>
                        <Link to="/login" className="btn-secondary w-full py-5">
                            Sign in to Console
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RegisterPage;
