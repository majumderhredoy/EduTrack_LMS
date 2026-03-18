import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    Play, Lock, Clock, Users, Star, Award, CheckCircle, BookOpen,
    ChevronDown, ChevronUp, Globe, BarChart, ShoppingCart, ShoppingBag, Zap, FileText, HelpCircle
} from 'lucide-react';
import ReactPlayer from 'react-player';
import api from '../lib/api';
import { useAuthStore } from '../store/authStore';
import { LoadingScreen, Spinner } from '../components/ui';
import ReviewSection from '../components/ReviewSection';
import toast from 'react-hot-toast';

const CourseDetailPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuthStore();
    const [course, setCourse] = useState(null);
    const [loading, setLoading] = useState(true);
    const [expandedSections, setExpandedSections] = useState([0]);
    const [paying, setPaying] = useState(false);
    const [previewUrl, setPreviewUrl] = useState(null);
    const [showPlayer, setShowPlayer] = useState(false);

    useEffect(() => {
        api.get(`/courses/${id}`)
            .then(res => {
                setCourse(res.data);
                const freeLesson = res.data.lessons?.find(l => l.isFreePreview);
                if (freeLesson?.videoUrl) setPreviewUrl(freeLesson.videoUrl);
            })
            .catch(() => navigate('/courses'))
            .finally(() => setLoading(false));
    }, [id]);

    const addToCart = () => {
        const cart = JSON.parse(localStorage.getItem('cart') || '[]');
        if (cart.find(c => c._id === course._id)) {
            toast.error("Already in cart");
            return;
        }
        const updatedCart = [...cart, course];
        localStorage.setItem('cart', JSON.stringify(updatedCart));
        window.dispatchEvent(new Event('cartUpdate'));
        toast.success("Added to cart");
    };

    const handleEnroll = async () => {
        if (!user) { navigate('/login'); return; }
        if (course.price === 0) {
            setPaying(true);
            try {
                await api.post(`/enrollments/free/${course._id}`);
                toast.success('Enrolled successfully!');
                navigate(`/learn/${course._id}`);
            } catch (e) {
                toast.error(e.response?.data?.message || 'Enrollment failed');
            } finally { setPaying(false); }
        } else {
            // Check if already in cart, if not add it
            const cart = JSON.parse(localStorage.getItem('cart') || '[]');
            if (!cart.find(c => c._id === course._id)) {
                localStorage.setItem('cart', JSON.stringify([...cart, course]));
                window.dispatchEvent(new Event('cartUpdate'));
            }
            navigate(`/cart`);
        }
    };

    if (loading) return <LoadingScreen message="Loading course..." />;
    if (!course) return null;

    const price = course.discountPrice > 0 ? course.discountPrice : course.price;
    const hasDiscount = course.discountPrice > 0 && course.discountPrice < course.price;
    const freeLesson = course.lessons?.find(l => l.isFreePreview);
    const lockedCount = course.lessons?.filter(l => !l.isFreePreview).length;

    return (
        <div className="pt-20 min-h-screen bg-slate-50/50">
            {/* Hero Header */}
            <div className="bg-white border-b border-slate-100 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-50/50 rounded-full blur-[100px] -mr-48 -mt-48 opacity-70" />
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-violet-50/50 rounded-full blur-[100px] -ml-48 -mb-48 opacity-70" />
                
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 relative z-10">
                    <div className="flex flex-col lg:flex-row gap-16 items-start">
                        {/* Course Info */}
                        <div className="flex-1 lg:max-w-3xl">
                            <div className="flex flex-wrap items-center gap-3 mb-8">
                                <span className="px-4 py-1.5 bg-indigo-50 text-indigo-700 text-[11px] font-black uppercase tracking-widest rounded-lg">
                                    {course.category}
                                </span>
                                <span className="px-4 py-1.5 bg-slate-100 text-slate-600 text-[11px] font-black uppercase tracking-widest rounded-lg">
                                    {course.level}
                                </span>
                                {course.isFeatured && (
                                    <span className="px-4 py-1.5 bg-amber-50 text-amber-700 text-[11px] font-black uppercase tracking-widest rounded-lg border border-amber-100">
                                        ⭐ Featured Masterclass
                                    </span>
                                )}
                            </div>

                            <h1 className="text-4xl md:text-6xl font-black text-slate-900 leading-[1.1] mb-8 tracking-tighter">
                                {course.title}
                            </h1>
                            <p className="text-slate-500 text-xl leading-relaxed mb-10 font-medium">
                                {course.shortDescription || course.description?.substring(0, 200)}
                            </p>

                            {/* Trust Metrics */}
                            <div className="flex flex-wrap items-center gap-8 mb-10 pt-4">
                                <div className="flex items-center gap-1">
                                    {[1, 2, 3, 4, 5].map(s => (
                                        <Star key={s} className={`h-5 w-5 ${s <= Math.round(course.rating) ? 'text-orange-400 fill-orange-400' : 'text-slate-200'}`} />
                                    ))}
                                </div>
                                <span className="text-slate-900 font-black text-lg">{parseFloat(course.rating || 4.9).toFixed(1)}</span>
                                <span className="text-slate-400 text-sm font-bold uppercase tracking-widest">({course.totalRatings || 42} reviews)</span>
                            </div>
                            <div className="h-4 w-px bg-slate-200 hidden md:block"></div>
                            <div className="flex items-center gap-3">
                                <Users className="h-5 w-5 text-indigo-500" />
                                <span className="text-slate-900 font-black text-lg">{course.totalEnrollments?.toLocaleString() || '1,240'}</span>
                                <span className="text-slate-400 text-sm font-bold uppercase tracking-widest">Students Enrolled</span>
                            </div>
                        </div>

                        {/* Instructor Card */}
                        <div className="flex items-center gap-5 p-4 bg-slate-50 rounded-2xl border border-slate-100 inline-flex">
                            <div className="w-14 h-14 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-black text-xl shadow-lg shadow-indigo-200 overflow-hidden">
                                {course.instructor?.avatar
                                    ? <img src={course.instructor.avatar} className="w-full h-full object-cover" />
                                    : course.instructor?.name?.charAt(0)
                                }
                            </div>
                            <div>
                                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mb-1">Created by</p>
                                <p className="text-slate-900 font-black text-lg leading-none">{course.instructor?.name}</p>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar Purchase Card */}
                    <div className="lg:w-[400px] shrink-0 sticky top-28 z-20">
                        <div className="bg-white rounded-[2.5rem] shadow-[0_40px_80px_-15px_rgba(0,0,0,0.1)] border border-slate-100 overflow-hidden group">
                            {/* Preview Area */}
                            <div className="relative aspect-video group-hover:brightness-95 transition-all">
                                {showPlayer && previewUrl ? (
                                    <ReactPlayer url={previewUrl} width="100%" height="100%" controls playing />
                                ) : (
                                    <>
                                        <img
                                            src={course.thumbnail}
                                            alt={course.title}
                                            className="w-full h-full object-cover"
                                            onError={e => e.target.src = 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600'}
                                        />
                                        <div className="absolute inset-0 bg-slate-900/10 flex items-center justify-center group-hover:bg-slate-900/20 transition-all">
                                            <button
                                                onClick={() => setShowPlayer(true)}
                                                className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-2xl scale-90 group-hover:scale-100 transition-transform duration-500"
                                            >
                                                <Play className="h-8 w-8 text-indigo-600 fill-indigo-600 ml-1" />
                                            </button>
                                        </div>
                                        <div className="absolute bottom-6 left-0 right-0 text-center">
                                            <span className="bg-white/90 backdrop-blur-md px-6 py-2 rounded-full text-slate-900 text-xs font-black uppercase tracking-widest shadow-xl">Watch Preview</span>
                                        </div>
                                    </>
                                )}
                            </div>

                            <div className="p-10">
                                {/* Price Section */}
                                <div className="mb-10">
                                    <div className="flex items-center gap-4 mb-2">
                                        {price === 0 ? (
                                            <span className="text-5xl font-black text-emerald-500">Free</span>
                                        ) : (
                                            <>
                                                <span className="text-5xl font-black text-slate-900 tracking-tight">৳{price.toLocaleString()}</span>
                                                {hasDiscount && (
                                                    <div className="flex flex-col">
                                                        <span className="text-lg text-slate-300 line-through leading-none">৳{course.price.toLocaleString()}</span>
                                                        <span className="text-[10px] font-black text-rose-500 uppercase tracking-widest mt-1">
                                                            {Math.round(((course.price - price) / course.price) * 100)}% Discount
                                                        </span>
                                                    </div>
                                                )}
                                            </>
                                        )}
                                    </div>
                                    <p className="text-slate-400 text-xs font-bold font-black uppercase tracking-widest mt-4">Full Lifetime Access</p>
                                </div>

                                {course.isEnrolled ? (
                                    <button onClick={() => navigate(`/learn/${course._id}`)} className="w-full btn-primary h-16 flex items-center justify-center gap-3 text-base">
                                        <Zap className="h-5 w-5 fill-white" /> Continue Journey
                                    </button>
                                ) : (
                                    <div className="space-y-4">
                                        <button
                                            onClick={handleEnroll}
                                            disabled={paying}
                                            className="btn-primary min-h-[64px]"
                                        >
                                            {paying ? <Spinner size="sm" /> : (
                                                <>
                                                    {price === 0 ? <><Zap className="h-5 w-5" /> Enroll Now Free</> : <><ShoppingCart className="h-5 w-5" /> Buy Now</>}
                                                </>
                                            )}
                                        </button>
                                        <button
                                            onClick={addToCart}
                                            className="btn-secondary min-h-[64px]"
                                        >
                                            <ShoppingBag className="h-5 w-5" /> Add to Cart
                                        </button>
                                    </div>
                                )}

                                {/* Features List */}
                                <div className="mt-10 space-y-5">
                                    {[
                                        { icon: Play, text: `${course.lessons?.length || 0} Video Lessons` },
                                        { icon: Clock, text: course.totalDuration || '12.5 Hours total' },
                                        { icon: Award, text: 'Verified Certificate' },
                                        { icon: Globe, text: `Taught in ${course.language || 'English'}` },
                                    ].map((item, idx) => (
                                        <div key={idx} className="flex items-center gap-4">
                                            <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center">
                                                <item.icon className="h-4 w-4 text-indigo-600" />
                                            </div>
                                            <span className="text-sm font-bold text-slate-600">{item.text}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Content Body */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 pb-40">
                <div className="lg:max-w-4xl space-y-16">
                    {/* What you'll learn */}
                    <section className="bg-white rounded-[2.5rem] border border-slate-100 p-12 shadow-sm">
                        <h2 className="text-3xl font-black text-slate-900 mb-10 tracking-tight">Academic Objectives</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {(course.whatYouLearn || ['Master the core fundamentals', 'Build professional projects', 'Industry standard practices']).map((item, i) => (
                                <div key={i} className="flex items-start gap-4">
                                    <div className="mt-1 w-6 h-6 rounded-full bg-emerald-50 flex items-center justify-center shrink-0">
                                        <CheckCircle className="h-4 w-4 text-emerald-500" />
                                    </div>
                                    <span className="text-slate-600 font-medium leading-relaxed">{item}</span>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Curriculum */}
                    <section>
                        <div className="flex items-end justify-between mb-10">
                            <div>
                                <h2 className="text-3xl font-black text-slate-900 tracking-tight">Course Content</h2>
                                <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px] mt-2">
                                    {course.lessons?.length} Modules • {course.totalDuration}
                                </p>
                            </div>
                        </div>

                        <div className="bg-white rounded-[2.5rem] border border-slate-100 divide-y divide-slate-50 overflow-hidden shadow-sm">
                            {course.lessons?.map((lesson, idx) => (
                                <div key={lesson._id} className={`group flex items-center gap-6 p-8 transition-all ${lesson.isFreePreview ? 'hover:bg-indigo-50/50 cursor-pointer' : 'bg-white'}`}
                                    onClick={() => {
                                        if (lesson.isFreePreview) {
                                            setPreviewUrl(lesson.videoUrl);
                                            setShowPlayer(true);
                                            window.scrollTo({ top: 0, behavior: 'smooth' });
                                        }
                                    }}
                                >
                                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-110 ${lesson.isFreePreview ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' : 'bg-slate-50 text-slate-300'}`}>
                                        {lesson.isFreePreview ? <Play className="h-5 w-5 fill-white" /> : <Lock className="h-5 w-5" />}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-3 mb-1">
                                            <span className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em]">{String(idx + 1).padStart(2, '0')}</span>
                                            {lesson.isFreePreview && <span className="text-[9px] font-black text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded uppercase tracking-widest">Free Preview</span>}
                                        </div>
                                        <p className={`font-black text-lg truncate ${lesson.isFreePreview ? 'text-slate-900' : 'text-slate-400'}`}>
                                            {lesson.title}
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-xs font-black text-slate-400 uppercase tracking-widest">{lesson.duration || '10:00'}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* About */}
                    <section className="bg-white rounded-[2.5rem] border border-slate-100 p-12 shadow-sm">
                        <h2 className="text-3xl font-black text-slate-900 mb-8 tracking-tight">Full Description</h2>
                        <div className="prose prose-slate max-w-none">
                            <p className="text-slate-600 text-lg leading-relaxed whitespace-pre-line font-medium">{course.description}</p>
                        </div>
                    </section>

                    {/* Requirements */}
                    {course.requirements?.length > 0 && (
                        <section className="bg-slate-900 rounded-[2.5rem] p-12 text-white">
                            <h2 className="text-3xl font-black mb-8 tracking-tight">Prerequisites</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {course.requirements.map((req, i) => (
                                    <div key={i} className="flex gap-4">
                                        <div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                                            <CheckCircle className="h-4 w-4 text-indigo-300" />
                                        </div>
                                        <p className="text-indigo-100/80 font-medium">{req}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* ── Student Reviews ── */}
                    <ReviewSection courseId={id} isEnrolled={course.isEnrolled} />

                </div>
            </div>
        </div>
    );
};

export default CourseDetailPage;
