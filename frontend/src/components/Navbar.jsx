import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingCart, Menu, X, BookOpen, User, Bell, LogOut, LayoutDashboard } from 'lucide-react';
import axios from 'axios';

const API_URL = 'http://localhost/EduTrack%20LMS/backend/api.php';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [user, setUser] = useState(null);
    const [cartCount, setCartCount] = useState(0);
    const navigate = useNavigate();

    useEffect(() => {
        const checkUser = () => {
            const storedUser = localStorage.getItem('user');
            if (storedUser) {
                setUser(JSON.parse(storedUser));
            } else {
                setUser(null);
            }
        };

        const fetchCartCount = async () => {
            const storedUser = localStorage.getItem('user');
            if (storedUser) {
                const u = JSON.parse(storedUser);
                try {
                    const res = await axios.get(`${API_URL}?action=getCart&user_id=${u.id}`);
                    setCartCount(res.data.length);
                } catch (e) {
                    console.error(e);
                }
            } else {
                setCartCount(0);
            }
        };

        checkUser();
        fetchCartCount();

        window.addEventListener('storage', checkUser);
        window.addEventListener('cartUpdate', fetchCartCount);
        return () => {
            window.removeEventListener('storage', checkUser);
            window.removeEventListener('cartUpdate', fetchCartCount);
        };
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('user');
        setUser(null);
        navigate('/');
    };

    return (
        <nav className="fixed top-0 w-full bg-white border-b border-slate-200 z-50 transition-shadow duration-300 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">

                    {/* Logo */}
                    <div className="flex items-center flex-shrink-0 cursor-pointer" onClick={() => navigate('/')}>
                        <div className="bg-emerald-600 p-2 rounded-lg mr-2">
                            <BookOpen className="h-6 w-6 text-white" />
                        </div>
                        <span className="font-bold text-2xl text-slate-800 tracking-tight">
                            Edu<span className="text-orange-500">Track</span>
                        </span>
                    </div>

                    {/* Categories Dropdown (Desktop) */}
                    <div className="hidden md:flex items-center ml-8 text-slate-600 hover:text-emerald-600 cursor-pointer transition-colors font-bold uppercase text-[10px] tracking-widest">
                        Browse Courses
                    </div>

                    {/* Search Bar */}
                    <div className="hidden md:flex flex-1 max-w-2xl px-6">
                        <div className="relative w-full">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Search className="h-5 w-5 text-slate-400" />
                            </div>
                            <input
                                type="text"
                                className="block w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-full leading-5 bg-slate-50 placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-orange-500 focus:border-orange-500 sm:text-sm transition-all duration-200"
                                placeholder="What do you want to learn today in BD?"
                            />
                        </div>
                    </div>

                    {/* Right Navigation */}
                    <div className="hidden md:flex items-center space-x-6">
                        {user && (
                            <Link to="/dashboard" className="text-slate-600 hover:text-emerald-600 font-bold transition-colors">My Learning</Link>
                        )}
                        {(user?.role === 'instructor' || user?.role === 'admin') && (
                            <Link to="/admin" className="px-4 py-2 bg-emerald-50 text-emerald-700 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-emerald-100 transition-all border border-emerald-100">Instructor Panel</Link>
                        )}
                        <div className="flex items-center space-x-5 text-slate-600">
                            <button onClick={() => navigate('/cart')} className="hover:text-emerald-600 transition-colors relative">
                                <ShoppingCart className="h-6 w-6" />
                                {cartCount > 0 && (
                                    <span className="absolute -top-1.5 -right-2 bg-orange-500 text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
                                        {cartCount}
                                    </span>
                                )}
                            </button>
                            <button className="hover:text-emerald-600 transition-colors">
                                <Bell className="h-6 w-6" />
                            </button>
                        </div>

                        <div className="flex items-center space-x-3">
                            {user ? (
                                <div className="flex items-center gap-4">
                                    <div className="flex items-center gap-3 px-3 py-1.5 bg-slate-50 border border-slate-100 rounded-full">
                                        <div className="w-8 h-8 rounded-full bg-emerald-600 flex items-center justify-center text-white text-xs font-bold">
                                            {user.name.charAt(0).toUpperCase()}
                                        </div>
                                        <span className="text-sm font-bold text-slate-700">{user.name}</span>
                                    </div>
                                    <button
                                        onClick={handleLogout}
                                        className="p-2 text-slate-400 hover:text-rose-600 transition-colors"
                                        title="Logout"
                                    >
                                        <LogOut className="h-5 w-5" />
                                    </button>
                                </div>
                            ) : (
                                <>
                                    <button
                                        onClick={() => navigate('/login')}
                                        className="px-5 py-2 border border-slate-300 text-slate-700 font-medium rounded-full hover:bg-slate-50 transition-colors"
                                    >
                                        Log in
                                    </button>
                                    <button
                                        onClick={() => navigate('/signup')}
                                        className="px-5 py-2 bg-orange-500 text-white font-medium rounded-full hover:bg-orange-600 transition-colors shadow-sm"
                                    >
                                        Sign up
                                    </button>
                                </>
                            )}
                        </div>
                    </div>

                    {/* Mobile menu button */}
                    <div className="flex md:hidden items-center">
                        <button className="mr-4 text-slate-600 hover:text-emerald-600 relative">
                            <ShoppingCart className="h-6 w-6" />
                        </button>
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="text-slate-500 hover:text-slate-700 focus:outline-none"
                        >
                            {isMenuOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden bg-white border-b border-slate-200 shadow-xl overflow-hidden h-screen fixed w-full top-16 left-0">
                    <div className="px-4 pt-4 pb-3 space-y-1">
                        <div className="relative w-full mb-4">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Search className="h-5 w-5 text-slate-400" />
                            </div>
                            <input
                                type="text"
                                className="block w-full pl-10 pr-3 py-3 border border-slate-300 rounded-full leading-5 bg-slate-50 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                placeholder="Search for anything..."
                            />
                        </div>

                        {user ? (
                            <div className="space-y-1">
                                <div className="px-3 py-4 flex items-center gap-4 border-b border-slate-100">
                                    <div className="w-12 h-12 rounded-full bg-emerald-600 flex items-center justify-center text-white text-lg font-bold">
                                        {user.name.charAt(0).toUpperCase()}
                                    </div>
                                    <div>
                                        <div className="font-bold text-slate-800">{user.name}</div>
                                        <div className="text-xs text-slate-500">{user.email}</div>
                                    </div>
                                </div>
                                {(user?.role === 'instructor' || user?.role === 'admin') && (
                                    <Link to="/admin" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-3 px-3 py-4 text-base font-medium text-slate-700 hover:bg-slate-50">
                                        <LayoutDashboard className="h-5 w-5" /> Instructor Dashboard
                                    </Link>
                                )}
                                <button onClick={handleLogout} className="w-full flex items-center gap-3 px-3 py-4 text-base font-medium text-rose-600 hover:bg-rose-50">
                                    <LogOut className="h-5 w-5" /> Log Out
                                </button>
                            </div>
                        ) : (
                            <>
                                <Link to="/admin" onClick={() => setIsMenuOpen(false)} className="block px-3 py-3 text-base font-medium text-slate-700 hover:text-indigo-600 hover:bg-slate-50 rounded-md">Instructor Dashboard</Link>
                                <a href="#" className="block px-3 py-3 text-base font-medium text-slate-700 hover:text-indigo-600 hover:bg-slate-50 rounded-md">Categories</a>
                                <div className="mt-6 space-y-3 px-3">
                                    <button
                                        onClick={() => { setIsMenuOpen(false); navigate('/login'); }}
                                        className="w-full px-5 py-3 border border-slate-300 text-slate-700 font-medium rounded-full hover:bg-slate-50"
                                    >
                                        Log in
                                    </button>
                                    <button
                                        onClick={() => { setIsMenuOpen(false); navigate('/signup'); }}
                                        className="w-full px-5 py-3 bg-slate-800 text-white font-medium rounded-full hover:bg-slate-700"
                                    >
                                        Sign up
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
