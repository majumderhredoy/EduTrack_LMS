import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Trash2, ShoppingBag, ArrowRight, ShieldCheck, ChevronLeft } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import toast from 'react-hot-toast';

const CartPage = () => {
    const [cartItems, setCartItems] = useState([]);
    const [loading, setLoading] = useState(false);
    const { user } = useAuthStore();
    const navigate = useNavigate();

    // Simulation of getting cart items
    useEffect(() => {
        const savedCart = JSON.parse(localStorage.getItem('cart') || '[]');
        setCartItems(savedCart);
    }, []);

    const removeFromCart = (id) => {
        const updatedCart = cartItems.filter(item => item._id !== id);
        setCartItems(updatedCart);
        localStorage.setItem('cart', JSON.stringify(updatedCart));
        window.dispatchEvent(new Event('cartUpdate'));
        toast.success("Removed from cart");
    };

    const handleProceedToPayment = () => {
        if (!user) {
            toast.error("Please login to proceed");
            navigate('/login');
            return;
        }
        if (cartItems.length === 0) {
            toast.error("Your cart is empty");
            return;
        }
        navigate('/checkout');
    };

    const total = cartItems.reduce((acc, item) => acc + (item.discountPrice > 0 ? item.discountPrice : item.price), 0);

    if (loading) {
        return (
            <div className="flex flex-col justify-center items-center h-screen bg-[#f8fafc] gap-6">
                <div className="w-12 h-12 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
                <p className="text-slate-400 font-black text-[10px] uppercase tracking-widest animate-pulse">Initializing Secure Portal...</p>
            </div>
        );
    }

    return (
        <div className="bg-[#f8fafc] min-h-screen pt-32 pb-24 px-4">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
                    <div>
                        <Link to="/courses" className="inline-flex items-center gap-2 text-indigo-600 font-black text-[10px] uppercase tracking-widest mb-6 hover:translate-x-[-4px] transition-transform">
                            <ChevronLeft className="h-4 w-4" /> Keep Exploring
                        </Link>
                        <h1 className="text-6xl font-black text-slate-900 tracking-tighter uppercase leading-[0.9]">Checkout <span className="gradient-text">Queue</span></h1>
                        <p className="text-slate-500 text-lg font-medium mt-2">Finalize your enrollment in premium masterclasses.</p>
                    </div>
                    <div className="flex items-center gap-4 bg-white/50 backdrop-blur-xl px-8 py-4 rounded-[2rem] border border-white shadow-sm self-start">
                        <div className="flex items-center gap-3">
                            <div className="w-2.5 h-2.5 bg-indigo-600 rounded-full shadow-[0_0_10px_rgba(79,70,229,0.5)]" />
                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-900 text-indigo-600">Cart</span>
                        </div>
                        <div className="h-px w-8 bg-slate-200" />
                        <div className="flex items-center gap-3">
                            <div className="w-2.5 h-2.5 bg-slate-200 rounded-full" />
                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Payment</span>
                        </div>
                    </div>
                </div>

                {cartItems.length === 0 ? (
                    <div className="bg-white rounded-[3rem] p-24 text-center shadow-xl shadow-slate-100/50 border border-slate-50 animate-fade-in">
                        <div className="w-32 h-32 bg-slate-50 rounded-[2.5rem] flex items-center justify-center mx-auto mb-10 rotate-3">
                            <ShoppingBag className="h-12 w-12 text-slate-200" />
                        </div>
                        <h2 className="text-4xl font-black text-slate-900 mb-4 tracking-tighter uppercase">Your queue is empty</h2>
                        <p className="text-slate-500 mb-12 max-w-sm mx-auto font-medium text-xl leading-relaxed">It looks like you haven't discovered your next skill breakthrough yet.</p>
                        <Link to="/courses" className="btn-primary inline-flex mt-10">
                            Discover Masterclasses <ArrowRight className="h-5 w-5" />
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                        {/* Cart Items List */}
                        <div className="lg:col-span-7 space-y-8">
                            <div className="flex items-center justify-between px-2">
                                <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Enrolling in {cartItems.length} Programs</h3>
                            </div>
                            
                            <div className="space-y-6">
                                {cartItems.map((item) => (
                                    <div key={item._id} className="group bg-white p-6 rounded-[2.5rem] border border-slate-100 hover:border-indigo-100/50 hover:shadow-2xl hover:shadow-indigo-50/50 transition-all flex flex-col sm:flex-row gap-8 relative overflow-hidden">
                                        <div className="w-full sm:w-48 h-36 bg-slate-50 rounded-[1.5rem] overflow-hidden shrink-0 border border-slate-50">
                                            <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                        </div>
                                        <div className="flex-1 flex flex-col justify-between py-2">
                                            <div>
                                                <div className="flex items-center gap-3 mb-3">
                                                    <span className="px-3 py-1 bg-indigo-50 text-indigo-600 text-[9px] font-black uppercase tracking-widest rounded-lg">{item.category}</span>
                                                    <span className="text-[9px] font-black text-slate-300 uppercase tracking-widest">{item.level}</span>
                                                </div>
                                                <h3 className="text-[22px] font-black text-slate-900 leading-tight group-hover:text-indigo-600 transition-colors uppercase tracking-tighter">{item.title}</h3>
                                            </div>
                                            <div className="flex items-center justify-between mt-6">
                                                <div className="flex flex-col">
                                                    <span className="text-2xl font-black text-slate-900 tracking-tighter">৳ {(item.discountPrice > 0 ? item.discountPrice : item.price).toLocaleString()}</span>
                                                    {item.discountPrice > 0 && <span className="text-xs text-slate-300 line-through font-bold leading-none">৳ {item.price.toLocaleString()}</span>}
                                                </div>
                                                <button
                                                    onClick={() => removeFromCart(item._id)}
                                                    className="w-12 h-12 rounded-2xl bg-slate-50 text-slate-300 hover:bg-rose-50 hover:text-rose-500 transition-all flex items-center justify-center border border-transparent hover:border-rose-100"
                                                >
                                                    <Trash2 className="h-5 w-5" />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Order Summary + Proceed */}
                        <div className="lg:col-span-12 xl:col-span-5">
                            <div className="bg-white rounded-[3rem] p-10 lg:sticky lg:top-32 border border-slate-100 shadow-2xl shadow-slate-200/50 overflow-hidden relative">
                                <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50/30 rounded-full blur-[60px] -mr-32 -mt-32" />

                                <h2 className="text-3xl font-black text-slate-900 mb-8 tracking-tighter uppercase relative z-10">
                                    Order <span className="gradient-text">Summary</span>
                                </h2>

                                {/* Items mini-list */}
                                <div className="space-y-4 mb-8 relative z-10">
                                    {cartItems.map(item => (
                                        <div key={item._id} className="flex items-center justify-between gap-3">
                                            <div className="flex items-center gap-3 min-w-0">
                                                <div className="w-10 h-10 rounded-xl overflow-hidden shrink-0 bg-slate-50">
                                                    <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover" />
                                                </div>
                                                <p className="text-sm font-bold text-slate-700 truncate">{item.title}</p>
                                            </div>
                                            <p className="font-black text-slate-900 text-sm shrink-0">৳{(item.discountPrice > 0 ? item.discountPrice : item.price).toLocaleString()}</p>
                                        </div>
                                    ))}
                                </div>

                                {/* Total */}
                                <div className="flex items-center justify-between p-6 bg-slate-900 rounded-[2rem] text-white shadow-2xl mb-8 relative z-10">
                                    <div>
                                        <p className="text-[10px] font-black text-indigo-300/70 uppercase tracking-[0.2em] mb-1">Total Amount</p>
                                        <p className="text-4xl font-black tracking-tighter">৳ {total.toLocaleString()}</p>
                                    </div>
                                    <ShieldCheck className="h-10 w-10 text-indigo-400 opacity-30" />
                                </div>

                                {/* Proceed Button */}
                                <button
                                    onClick={handleProceedToPayment}
                                    className="btn-primary w-full h-16 shadow-[0_20px_40px_-10px_rgba(79,70,229,0.4)] relative z-10"
                                >
                                    Proceed to Payment <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                                </button>

                                <div className="mt-6 flex items-center justify-center gap-3 pt-6 border-t border-slate-50 relative z-10">
                                    <ShieldCheck className="h-5 w-5 text-emerald-500" />
                                    <p className="text-[9px] font-black uppercase tracking-[0.15em] text-slate-400">
                                        SECURE CHECKOUT · 256-BIT ENCRYPTED
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CartPage;
