import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { Mail, Lock, LogIn, ArrowRight, GraduationCap } from 'lucide-react';
import toast from 'react-hot-toast';

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login, loading } = useAuthStore();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = await login({ email, password });
        if (res.success) {
            toast.success(`Welcome back!`);
            if (res.role === 'admin') navigate('/admin');
            else if (res.role === 'instructor') navigate('/instructor');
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
                    <div className="inline-block px-4 py-1.5 bg-indigo-50 text-indigo-700 text-[11px] font-black uppercase tracking-widest rounded-full mb-8">E-Learning Excellence</div>
                    <h2 className="text-6xl font-black text-slate-900 leading-[1.1] mb-8 tracking-tighter">
                        Unlock your <br /> <span className="gradient-text">potential</span> today.
                    </h2>
                    <p className="text-slate-500 text-xl max-w-md font-medium leading-relaxed">
                        Join our community of over 50,000 learners mastering skills from the world's best instructors.
                    </p>
                </div>

                <div className="relative z-10 p-8 bg-white/40 backdrop-blur-xl rounded-[2rem] border border-white/50 flex items-center gap-5">
                    <div className="flex -space-x-3">
                         {[1, 2, 3, 4].map(i => (
                            <img key={i} src={`https://i.pravatar.cc/150?u=${i+20}`} className="w-10 h-10 rounded-full border-4 border-white shadow-sm" alt="user" />
                         ))}
                    </div>
                    <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest leading-tight">
                        50k+ <span className="text-slate-900">Active Minds</span> already joined
                    </p>
                </div>
            </div>

            {/* Right side: Modern Login Form */}
            <div className="flex-1 flex items-center justify-center p-8 md:p-20 bg-white">
                <div className="w-full max-w-sm animate-fade-in">
                    <div className="mb-12 text-center md:text-left">
                        <h1 className="text-4xl font-black text-slate-900 mb-3 tracking-tighter">WELCOME BACK</h1>
                        <p className="text-slate-500 text-lg font-medium">Continue your professional journey today.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                            <div className="relative group">
                                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-300 group-focus-within:text-indigo-500 transition-colors" />
                                <input
                                    type="email"
                                    required
                                    className="w-full pl-14 pr-6 py-4 bg-slate-50 border-0 focus:bg-white focus:ring-4 focus:ring-indigo-100/50 rounded-2xl text-slate-900 font-bold placeholder:text-slate-300 transition-all outline-none h-14"
                                    placeholder="your@email.com"
                                    value={email}
                                    onChange={e => setEmail(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between items-center ml-1">
                                <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Password</label>
                                <a href="#" className="text-[10px] font-black text-indigo-600 hover:text-indigo-700 uppercase tracking-widest transition-colors">Forgot?</a>
                            </div>
                            <div className="relative group">
                                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-300 group-focus-within:text-indigo-500 transition-colors" />
                                <input
                                    type="password"
                                    required
                                    className="w-full pl-14 pr-6 py-4 bg-slate-50 border-0 focus:bg-white focus:ring-4 focus:ring-indigo-100/50 rounded-2xl text-slate-900 font-bold placeholder:text-slate-300 transition-all outline-none h-14"
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={e => setPassword(e.target.value)}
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
                                    <span>Processing</span>
                                </div>
                            ) : (
                                <>
                                    Secure Log In <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </button>
                    </form>

                    <div className="mt-12 text-center">
                        <p className="text-slate-500 font-medium mb-6">Don't have an account yet?</p>
                        <Link to="/register" className="btn-secondary w-full py-5">
                            Create Account
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
