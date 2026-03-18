import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import {
    BookOpen, Menu, X, LayoutDashboard, LogOut,
    BookMarked, Settings, Shield, ChevronDown, GraduationCap, ShoppingBag
} from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuthStore();
    const navigate = useNavigate();
    const location = useLocation();
    const [mobileOpen, setMobileOpen] = useState(false);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [cartCount, setCartCount] = useState(0);

    const updateCartCount = () => {
        const cart = JSON.parse(localStorage.getItem('cart') || '[]');
        setCartCount(cart.length);
    };

    useEffect(() => {
        updateCartCount();
        window.addEventListener('cartUpdate', updateCartCount);
        return () => window.removeEventListener('cartUpdate', updateCartCount);
    }, []);

    const handleLogout = () => {
        logout();
        navigate('/');
        setDropdownOpen(false);
    };

    const isActive = (path) => location.pathname === path;

    const navLinks = [
        { to: '/courses', label: 'Explore Courses', icon: BookMarked },
    ];

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 glass backdrop-blur-2xl bg-white/70 border-b border-slate-100/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-3 group">
                        <div className="w-10 h-10 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-xl shadow-indigo-200 group-hover:scale-110 transition-all duration-300 group-hover:rotate-6">
                            <GraduationCap className="h-6 w-6 text-white" />
                        </div>
                        <span className="text-[22px] font-black text-slate-900 tracking-tighter uppercase">
                            Edu<span className="gradient-text">Track</span>
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center gap-10 ml-12">
                        {navLinks.map(({ to, label }) => (
                            <Link
                                key={to}
                                to={to}
                                className={`text-[11px] font-black uppercase tracking-[0.2em] transition-all duration-300 hover:text-indigo-600 relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:h-0.5 after:bg-indigo-600 after:transition-all ${isActive(to) ? 'text-indigo-600 after:w-full' : 'text-slate-400 after:w-0 hover:after:w-full'}`}
                            >
                                {label}
                            </Link>
                        ))}
                    </div>

                    {/* Right side */}
                    <div className="flex items-center gap-5 ml-auto">
                        {/* Cart Shortcut */}
                        <Link to="/cart" className="relative group p-3 active:scale-90 transition-transform">
                            <ShoppingBag className={`h-5 w-5 transition-transform group-hover:-rotate-12 ${isActive('/cart') ? 'text-indigo-600' : 'text-slate-400 group-hover:text-slate-600'}`} />
                            {cartCount > 0 && (
                                <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-indigo-600 text-white text-[8px] font-black flex items-center justify-center rounded-full ring-4 ring-white shadow-lg animate-fade-in">
                                    {cartCount}
                                </span>
                            )}
                        </Link>

                        {user ? (
                            <div className="flex items-center gap-4">
                                {/* Role Badge */}
                                <div className="hidden lg:block h-8 w-px bg-slate-100 mx-2" />
                                {user.role === 'admin' && (
                                    <Link to="/admin" className="hidden lg:flex px-4 py-2 bg-rose-50 text-rose-600 rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-rose-100 transition-all border border-rose-100 active:scale-95">Super Admin</Link>
                                )}
                                {user.role === 'instructor' && (
                                    <Link to="/instructor" className="hidden lg:flex px-4 py-2 bg-indigo-50 text-indigo-600 rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-indigo-100 transition-all active:scale-95">Academy Hub</Link>
                                )}

                                {/* User Profile Portal */}
                                <div className="relative">
                                    <button
                                        onClick={() => setDropdownOpen(!dropdownOpen)}
                                        className="flex items-center gap-3 pl-3 pr-2 py-2 rounded-2xl bg-slate-50 border border-transparent hover:border-indigo-100 hover:bg-white hover:shadow-xl hover:shadow-indigo-50/50 transition-all active:scale-[0.98]"
                                    >
                                        <div className="text-right hidden sm:block">
                                            <p className="text-[11px] font-black text-slate-900 leading-none mb-1 tracking-tighter uppercase">{user.name?.split(' ')[0]}</p>
                                            <p className="text-[8px] text-slate-400 font-bold leading-none uppercase tracking-[0.2em]">Member</p>
                                        </div>
                                        <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white text-sm font-black shadow-lg shadow-indigo-100 overflow-hidden">
                                            {user.avatar ? <img src={user.avatar} className="w-full h-full object-cover" /> : user.name?.charAt(0).toUpperCase()}
                                        </div>
                                        <ChevronDown className={`h-3 w-3 text-slate-400 transition-transform duration-500 ${dropdownOpen ? 'rotate-180' : ''}`} />
                                    </button>

                                    {dropdownOpen && (
                                        <>
                                            <div className="fixed inset-0 z-10" onClick={() => setDropdownOpen(false)} />
                                            <div className="absolute right-0 top-16 z-20 w-72 bg-white border border-slate-100 rounded-[2.5rem] shadow-[0_40px_80px_-15px_rgba(0,0,0,0.1)] overflow-hidden animate-fade-in p-3 origin-top-right">
                                                <div className="p-6 bg-slate-50/50 rounded-[2rem] mb-2 flex items-center gap-4">
                                                     <div className="w-12 h-12 rounded-2xl bg-indigo-600 flex items-center justify-center text-white text-lg font-black shadow-lg">
                                                        {user.name?.charAt(0).toUpperCase()}
                                                     </div>
                                                     <div className="min-w-0">
                                                        <p className="font-black text-slate-900 text-[15px] truncate">{user.name}</p>
                                                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest truncate">{user.email}</p>
                                                     </div>
                                                </div>
                                                <div className="space-y-1">
                                                    <Link to="/dashboard" onClick={() => setDropdownOpen(false)} className="flex items-center gap-4 px-6 py-4 text-slate-600 hover:text-indigo-600 hover:bg-indigo-50/30 rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all">
                                                        <LayoutDashboard className="h-4 w-4" /> Operations Hub
                                                    </Link>
                                                    {user.role === 'instructor' && (
                                                        <Link to="/instructor" onClick={() => setDropdownOpen(false)} className="flex items-center gap-4 px-6 py-4 text-slate-600 hover:text-indigo-600 hover:bg-indigo-50/30 rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all">
                                                            <BookOpen className="h-4 w-4" /> Academy Control
                                                        </Link>
                                                    )}
                                                    {user.role === 'admin' && (
                                                        <Link to="/admin" onClick={() => setDropdownOpen(false)} className="flex items-center gap-4 px-6 py-4 text-rose-600 hover:bg-rose-50/30 rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all">
                                                            <Shield className="h-4 w-4" /> Mastery Console
                                                        </Link>
                                                    )}
                                                    <div className="h-px bg-slate-50 mx-6 my-2"></div>
                                                    <button onClick={handleLogout} className="w-full flex items-center gap-4 px-6 py-4 text-rose-500 hover:bg-rose-50 rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all">
                                                        <LogOut className="h-4 w-4" /> Kill Session
                                                    </button>
                                                </div>
                                            </div>
                                        </>
                                    )}
                                </div>
                            </div>
                        ) : (
                            <div className="flex items-center gap-4">
                                <Link to="/login" className="px-6 py-3 text-slate-600 hover:text-indigo-600 font-black text-[11px] uppercase tracking-[0.2em] transition-all hover:bg-slate-50 rounded-xl active:scale-95">
                                    Enter Portal
                                </Link>
                                <Link to="/register" className="px-8 py-3 bg-indigo-600 text-white font-black text-[11px] uppercase tracking-[0.2em] rounded-xl shadow-xl shadow-indigo-100 hover:bg-indigo-700 hover:-translate-y-0.5 active:scale-95 transition-all">
                                    Ignite Journey
                                </Link>
                            </div>
                        )}

                        {/* Mobile menu button */}
                        <button className="md:hidden w-11 h-11 flex items-center justify-center bg-slate-50 rounded-xl text-slate-600" onClick={() => setMobileOpen(!mobileOpen)}>
                            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile menu */}
            {mobileOpen && (
                <div className="md:hidden bg-white/90 backdrop-blur-2xl border-t border-slate-100 p-8 space-y-6 shadow-2xl animate-fade-in rounded-b-[3rem] absolute left-0 right-0">
                    {navLinks.map(({ to, label }) => (
                        <Link key={to} to={to} onClick={() => setMobileOpen(false)} className={`block px-8 py-5 rounded-[1.5rem] font-black uppercase tracking-widest text-[11px] ${isActive(to) ? 'bg-indigo-50 text-indigo-600' : 'text-slate-600 hover:bg-slate-50'}`}>
                            {label}
                        </Link>
                    ))}
                    <div className="h-px bg-slate-100 mx-4"></div>
                    {user ? (
                        <>
                            <Link to="/dashboard" onClick={() => setMobileOpen(false)} className="block px-8 py-5 text-slate-600 hover:bg-slate-50 rounded-[1.5rem] font-black uppercase tracking-widest text-[11px]">Operations Hub</Link>
                            <button onClick={handleLogout} className="w-full text-left px-8 py-5 text-rose-500 hover:bg-rose-50 rounded-[1.5rem] font-black uppercase tracking-widest text-[11px]">Kill Session</button>
                        </>
                    ) : (
                        <div className="flex flex-col gap-4">
                            <Link to="/login" onClick={() => setMobileOpen(false)} className="block px-8 py-5 text-center text-slate-600 bg-slate-50 rounded-[1.5rem] font-black uppercase tracking-widest text-[11px]">Enter Portal</Link>
                            <Link to="/register" onClick={() => setMobileOpen(false)} className="block px-8 py-5 text-center bg-indigo-600 text-white rounded-[1.5rem] font-black uppercase tracking-widest text-[11px] shadow-xl shadow-indigo-100">Ignite Journey</Link>
                        </div>
                    )}
                </div>
            )}
        </nav>
    );
};

export default Navbar;
