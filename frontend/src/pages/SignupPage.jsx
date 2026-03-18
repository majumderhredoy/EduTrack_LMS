import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { Mail, Lock, User, ArrowRight, BookOpen, AlertCircle, ShieldCheck, GraduationCap } from 'lucide-react';

const API_URL = 'http://localhost/EduTrack%20LMS/backend/api.php';

const SignupPage = () => {
    const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'student' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const res = await axios.post(`${API_URL}?action=signup`, formData);
            if (res.data.status === 'success') {
                localStorage.setItem('user', JSON.stringify(res.data.user));
                window.dispatchEvent(new Event('storage'));
                navigate('/');
            } else {
                setError(res.data.message);
            }
        } catch (err) {
            setError('Connection failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-white flex flex-col md:flex-row">
            {/* Left side: Premium Branding */}
            <div className="hidden md:flex md:w-1/2 bg-slate-50 p-12 flex-col justify-between relative overflow-hidden border-r border-slate-100">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-100/50 rounded-full blur-[100px] -mr-48 -mt-48 opacity-60" />
                <div className="absolute bottom-0 left-0 w-80 h-80 bg-rose-100/50 rounded-full blur-[80px] -ml-20 -mb-20 opacity-60" />

                <Link to="/" className="flex items-center gap-3 relative z-10">
                    <div className="w-12 h-12 bg-white shadow-xl shadow-indigo-100 rounded-2xl flex items-center justify-center">
                        <GraduationCap className="h-7 w-7 text-indigo-600" />
                    </div>
                    <span className="text-2xl font-black text-slate-900 tracking-tighter">EduTrack</span>
                </Link>

                <div className="relative z-10">
                    <div className="inline-block px-4 py-1.5 bg-indigo-50 text-indigo-700 text-[11px] font-black uppercase tracking-widest rounded-full mb-8">Join the community</div>
                    <h2 className="text-6xl font-black text-slate-900 leading-[1.1] mb-8 tracking-tighter">
                        Start your <br /> <span className="gradient-text">learning</span> story.
                    </h2>
                    <p className="text-slate-500 text-xl max-w-md font-medium leading-relaxed">
                        Access the world's best education from anywhere, at any time. Your professional growth starts here.
                    </p>
                </div>

                <div className="flex items-center gap-6 relative z-10">
                    <div className="flex -space-x-3">
                        {[5, 6, 7, 8].map(i => (
                            <div key={i} className="w-12 h-12 rounded-full border-4 border-white bg-slate-100 shadow-sm overflow-hidden">
                                <img src={`https://i.pravatar.cc/150?u=${i + 20}`} alt="user" />
                            </div>
                        ))}
                    </div>
                    <p className="text-sm font-black text-slate-900 uppercase tracking-widest">
                        Join 50k+ <span className="text-slate-400 font-bold ml-1 text-xs">Active learners</span>
                    </p>
                </div>
            </div>

            {/* Right side: Signup Form */}
            <div className="flex-1 flex items-center justify-center p-8 md:p-12 lg:p-20 bg-white">
                <div className="w-full max-w-sm">
                    <div className="text-center mb-10 md:hidden">
                        <Link to="/" className="inline-flex items-center gap-3">
                            <div className="w-10 h-10 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-200">
                                <GraduationCap className="h-6 w-6 text-white" />
                            </div>
                            <span className="text-2xl font-black text-slate-900 tracking-tighter">EduTrack</span>
                        </Link>
                    </div>

                    <div className="mb-10 text-center md:text-left">
                        <h1 className="text-4xl font-black text-slate-900 mb-3 tracking-tight">Create Account</h1>
                        <p className="text-slate-500 font-medium">Be part of the future of education.</p>
                    </div>

                    {error && (
                        <div className="mb-8 p-4 bg-rose-50 border border-rose-100 rounded-2xl flex items-center gap-3 text-rose-600 text-xs font-black uppercase tracking-widest animate-shake">
                            <AlertCircle className="h-5 w-5 shrink-0" />
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="space-y-2">
                            <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                            <div className="relative group">
                                <User className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-300 group-focus-within:text-indigo-500 transition-colors" />
                                <input
                                    type="text"
                                    required
                                    className="input-field pl-14 py-4 pr-6 bg-slate-50 border-0 focus:bg-white text-base shadow-sm hover:shadow-md h-14"
                                    placeholder="John Doe"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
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
                                    className="input-field pl-14 py-4 pr-6 bg-slate-50 border-0 focus:bg-white text-base shadow-sm hover:shadow-md h-14"
                                    placeholder="name@example.com"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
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
                                    className="input-field pl-14 py-4 pr-6 bg-slate-50 border-0 focus:bg-white text-base shadow-sm hover:shadow-md h-14"
                                    placeholder="••••••••"
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="space-y-3">
                            <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">Account Type</label>
                            <div className="grid grid-cols-2 gap-3">
                                <button
                                    type="button"
                                    onClick={() => setFormData({ ...formData, role: 'student' })}
                                    className={`h-12 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border-2 ${formData.role === 'student' ? 'border-indigo-600 bg-indigo-600 text-white shadow-lg shadow-indigo-100' : 'border-slate-50 bg-slate-50 text-slate-500 hover:border-slate-100 hover:bg-slate-100'}`}
                                >
                                    Student
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setFormData({ ...formData, role: 'instructor' })}
                                    className={`h-12 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border-2 ${formData.role === 'instructor' ? 'border-indigo-600 bg-indigo-600 text-white shadow-lg shadow-indigo-100' : 'border-slate-50 bg-slate-50 text-slate-500 hover:border-slate-100 hover:bg-slate-100'}`}
                                >
                                    Instructor
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full btn-primary h-14 flex items-center justify-center gap-3 group text-sm font-black uppercase tracking-widest shadow-xl shadow-indigo-50 mt-4"
                        >
                            {loading ? 'Creating Account...' : (
                                <>
                                    Get Started Free <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </button>
                    </form>

                    <div className="mt-12 text-center">
                        <p className="text-slate-500 font-medium pb-4">Already have an account?</p>
                        <Link to="/login" className="inline-block px-10 py-4 rounded-2xl border-2 border-slate-100 text-slate-900 font-black text-xs uppercase tracking-widest hover:border-indigo-100 hover:bg-slate-50 transition-all">
                            Log In Here
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SignupPage;
