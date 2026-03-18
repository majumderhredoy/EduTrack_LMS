import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { Star, Clock, Video, Users, PlayCircle, Trophy, Award, CheckCircle, ShoppingCart, BookOpen } from 'lucide-react';

const API_URL = 'http://localhost/EduTrack%20LMS/backend/api.php';

const Home = () => {
    const [courses, setCourses] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [coursesRes, categoriesRes] = await Promise.all([
                    axios.get(`${API_URL}?action=getCourses`),
                    axios.get(`${API_URL}?action=getCategories`)
                ]);

                setCourses(coursesRes.data);
                setCategories(categoriesRes.data);
                setLoading(false);
            } catch (error) {
                console.error("Error fetching data:", error);
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const renderStars = (rating) => {
        return (
            <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                    <Star
                        key={i}
                        className={`h-4 w-4 ${i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-slate-300'}`}
                    />
                ))}
            </div>
        );
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-screen">
                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-emerald-600"></div>
            </div>
        );
    }

    return (
        <div className="bg-white">
            {/* Hero Section */}
            <section className="relative bg-gradient-to-r from-slate-950 to-emerald-950 overflow-hidden">
                {/* Abstract background shapes */}
                <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3">
                    <svg className="w-[600px] h-[600px] opacity-20 text-emerald-500" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                        <path fill="currentColor" d="M47.7,-57.2C59.5,-47.3,64.9,-29.4,68.2,-11.1C71.5,7.2,72.6,26,63.8,40.4C55.1,54.8,36.4,64.8,17.4,69.5C-1.5,74.2,-20.7,73.6,-36.5,65.3C-52.4,57,-64.8,41,-70.5,22.4C-76.2,3.8,-75,-17.3,-66,-34.5C-57,-51.7,-40.1,-65.1,-23.4,-68.8C-6.8,-72.5,9.6,-66.6,25.8,-60.8C42,-55.1,58.5,-49,47.7,-57.2Z" transform="translate(100 100) scale(1.1)" />
                    </svg>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-20 pb-24 lg:pt-32 lg:pb-40">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>

                            <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-white leading-tight tracking-tight mb-8">
                                Unlock your <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-orange-400">
                                    Successful Career
                                </span>
                            </h1>
                            <p className="text-lg md:text-xl text-slate-300 max-w-2xl mb-10 leading-relaxed font-light">
                                Top-rated courses from industry experts. Learn skills that the global market demands. Start your journey today!
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <button
                                    onClick={() => navigate('/signup')}
                                    className="px-8 py-4 bg-orange-500 text-white font-bold rounded-full hover:bg-orange-600 transition-all shadow-lg hover:shadow-orange-500/20 hover:-translate-y-1 text-lg"
                                >
                                    Get Started Now
                                </button>
                                <button
                                    onClick={() => window.scrollTo({ top: 1200, behavior: 'smooth' })}
                                    className="px-8 py-4 bg-transparent border-2 border-slate-500 text-white font-bold rounded-full hover:border-white transition-all text-lg focus:ring-4 focus:ring-slate-500/50"
                                >
                                    Explore Courses
                                </button>
                            </div>

                            <div className="mt-12 flex items-center gap-6">
                                <div className="flex -space-x-4">
                                    <img className="w-12 h-12 rounded-full border-2 border-slate-900 object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100" alt="Student" />
                                    <img className="w-12 h-12 rounded-full border-2 border-slate-900 object-cover" src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=100" alt="Student" />
                                    <img className="w-12 h-12 rounded-full border-2 border-slate-900 object-cover" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100" alt="Student" />
                                    <div className="w-12 h-12 rounded-full border-2 border-slate-900 bg-emerald-500 flex items-center justify-center text-white text-xs font-bold">+50k</div>
                                </div>
                                <div>
                                    <p className="text-white font-black text-lg tracking-tight">50,000+ Students</p>
                                    <p className="text-emerald-400 text-xs font-black uppercase tracking-widest">Enrolled from all over BD</p>
                                </div>
                            </div>
                        </div>

                        <div className="hidden lg:block relative">
                            <div className="absolute inset-0 bg-emerald-500/20 blur-[100px] rounded-full animate-pulse"></div>
                            <img
                                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800"
                                alt="Students Learning in Bangladesh"
                                className="relative z-10 rounded-[3rem] shadow-2xl border-4 border-white/10 grayscale-[0.2] hover:grayscale-0 transition-all duration-700"
                            />

                            {/* Floating badge */}
                            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-5 shadow-2xl border border-slate-100 flex items-center gap-4 animate-bounce hover:animate-none">
                                <div className="bg-green-100 p-3 rounded-xl">
                                    <Award className="h-8 w-8 text-green-600" />
                                </div>
                                <div>
                                    <div className="text-2xl font-black text-slate-800">98%</div>
                                    <div className="text-sm font-medium text-slate-500">Completion Rate</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-16 bg-slate-50 border-b border-slate-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
                        <div className="flex flex-col md:flex-row items-center md:items-start gap-4 p-6 rounded-2xl hover:bg-white hover:shadow-xl transition-all duration-300">
                            <div className="bg-emerald-100 p-4 rounded-full text-emerald-600">
                                <PlayCircle className="h-8 w-8" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-slate-800 mb-2">Learn at your pace</h3>
                                <p className="text-slate-500">Enjoy lifetime access to courses on EduTrack's website and app</p>
                            </div>
                        </div>
                        <div className="flex flex-col md:flex-row items-center md:items-start gap-4 p-6 rounded-2xl hover:bg-white hover:shadow-xl transition-all duration-300">
                            <div className="bg-orange-100 p-4 rounded-full text-orange-600">
                                <Trophy className="h-8 w-8" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-slate-800 mb-2">Industry experts</h3>
                                <p className="text-slate-500">Learn from real-world professionals leading top organizations</p>
                            </div>
                        </div>
                        <div className="flex flex-col md:flex-row items-center md:items-start gap-4 p-6 rounded-2xl hover:bg-white hover:shadow-xl transition-all duration-300">
                            <div className="bg-emerald-100 p-4 rounded-full text-emerald-600">
                                <CheckCircle className="h-8 w-8" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-slate-800 mb-2">Build your portfolio</h3>
                                <p className="text-slate-500">Earn certificates and build projects to showcase your skills</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Course Categories */}
            <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center md:text-left mb-12">
                    <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800 mb-4 tracking-tight">Explore Top Categories</h2>
                    <p className="text-lg text-slate-500 max-w-2xl">Discover courses that match your interests and goals.</p>
                </div>

                <div className="flex overflow-x-auto pb-6 -mx-4 px-4 sm:mx-0 sm:px-0 gap-4 no-scrollbar">
                    {categories.map((category) => (
                        <button
                            key={category.id}
                            className="px-6 py-4 rounded-full font-bold whitespace-nowrap transition-all duration-200 shadow-sm border-2 border-transparent bg-slate-100 text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200"
                        >
                            {category.name}
                        </button>
                    ))}
                </div>
            </section>

            {/* Featured Courses */}
            <section className="bg-slate-50 py-24 border-t border-slate-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800 mb-4 tracking-tight">Featured Courses</h2>
                            <p className="text-lg text-slate-500 max-w-2xl">Hand-picked courses to help you achieve your goals faster.</p>
                        </div>
                        <a href="#" className="hidden md:inline-flex items-center gap-2 font-bold text-emerald-600 hover:text-emerald-800 transition-colors group">
                            View all courses
                            <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                        </a>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {courses.length > 0 ? (
                            courses.slice(0, 8).map((course) => (
                                <Link
                                    to={`/course/${course.id}`}
                                    key={course.id}
                                    className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 border border-slate-200 flex flex-col h-full transform hover:-translate-y-2"
                                >
                                    <div className="relative aspect-video overflow-hidden">
                                        <img
                                            src={course.image_url || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=800&auto=format&fit=crop'}
                                            alt={course.title}
                                            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                                        />
                                        {course.bestseller === "1" && (
                                            <span className="absolute top-3 inset-x-3 bg-gradient-to-r from-yellow-400 to-yellow-600 text-black text-xs font-black uppercase tracking-wider py-1.5 px-3 rounded-lg shadow-lg max-w-max">
                                                Bestseller
                                            </span>
                                        )}
                                        <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent transition-colors duration-300"></div>
                                    </div>

                                    <div className="p-6 flex flex-col flex-grow">
                                        <h3 className="font-bold text-slate-800 text-lg mb-2 line-clamp-2 leading-snug group-hover:text-emerald-600 transition-colors">
                                            {course.title}
                                        </h3>

                                        <p className="text-sm text-slate-500 mb-4 font-medium flex-grow">{course.instructor}</p>

                                        <div className="flex items-center space-x-2 mb-4">
                                            <span className="text-yellow-600 font-extrabold text-sm">{parseFloat(course.rating).toFixed(1)}</span>
                                            {renderStars(parseFloat(course.rating))}
                                            <span className="text-slate-400 text-xs font-medium">({parseInt(course.reviews).toLocaleString()})</span>
                                        </div>

                                        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                                            <span className="font-extrabold text-2xl text-slate-900">৳{course.price}</span>
                                            <button className="opacity-0 group-hover:opacity-100 transition-opacity bg-emerald-50 text-emerald-700 p-2 rounded-full hover:bg-emerald-100">
                                                <ShoppingCart className="h-5 w-5" />
                                            </button>
                                        </div>
                                    </div>
                                </Link>
                            ))
                        ) : (
                            <div className="col-span-full py-12 text-center text-slate-500">
                                <div className="inline-block p-4 rounded-full bg-slate-100 mb-4">
                                    <BookOpen className="h-8 w-8 text-slate-400" />
                                </div>
                                <p className="text-lg">No courses found. Add some courses from the admin panel.</p>
                            </div>
                        )}
                    </div>

                    <div className="mt-12 text-center md:hidden">
                        <button className="w-full py-4 border-2 border-slate-300 text-slate-700 font-bold rounded-xl hover:bg-slate-50">
                            View all courses
                        </button>
                    </div>
                </div>
            </section>

            {/* Trust Section */}
            <section className="py-24 bg-emerald-600 text-center">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6 tracking-tight">Trusted by over 14,000 companies and millions of learners around the world</h2>
                    <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 mt-12 opacity-70">
                        {/* Abstract company logos using svgs */}
                        <svg className="h-8 w-auto text-white" viewBox="0 0 100 30" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M10 15a5 5 0 100-10 5 5 0 000 10zm15 0a5 5 0 100-10 5 5 0 000 10zm15 0a5 5 0 100-10 5 5 0 000 10zM10 30a5 5 0 100-10 5 5 0 000 10zm15 0a5 5 0 100-10 5 5 0 000 10zm15 0a5 5 0 100-10 5 5 0 000 10z" /></svg>
                        <svg className="h-10 w-auto text-white" viewBox="0 0 100 40" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><polygon points="50,0 100,20 50,40 0,20" /></svg>
                        <svg className="h-8 w-auto text-white" viewBox="0 0 100 30" fill="none" stroke="currentColor" strokeWidth="4" xmlns="http://www.w3.org/2000/svg"><rect x="5" y="5" width="90" height="20" rx="4" /></svg>
                        <svg className="h-10 w-auto text-white" viewBox="0 0 100 40" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><circle cx="20" cy="20" r="20" /><circle cx="50" cy="20" r="15" /><circle cx="80" cy="20" r="10" /></svg>
                        <svg className="h-8 w-auto text-white" viewBox="0 0 100 30" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg"><path d="M10 25L30 5L50 25L70 5L90 25" /></svg>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
