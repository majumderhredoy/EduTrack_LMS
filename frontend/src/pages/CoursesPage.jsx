import React, { useState, useEffect } from 'react';
import { useNavigate, Link, useSearchParams } from 'react-router-dom';
import { Search, Filter, X, ChevronDown, BookOpen, SlidersHorizontal } from 'lucide-react';
import api from '../lib/api';
import CourseCard from '../components/CourseCard';
import { Spinner, EmptyState } from '../components/ui';

const CATEGORIES = ['All', 'Web Development', 'Data Science', 'Design', 'Business', 'Language', 'Cybersecurity', 'Marketing', 'Photography', 'Music'];
const LEVELS = ['All', 'Beginner', 'Intermediate', 'Advanced', 'All Levels'];
const SORT_OPTIONS = [
    { value: 'createdAt', label: 'Newest First' },
    { value: 'popular', label: 'Most Popular' },
    { value: 'rating', label: 'Highest Rated' },
    { value: 'price_asc', label: 'Price: Low to High' },
    { value: 'price_desc', label: 'Price: High to Low' },
];

const CoursesPage = () => {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [total, setTotal] = useState(0);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [showFilters, setShowFilters] = useState(false);
    const [searchParams, setSearchParams] = useSearchParams();

    const [filters, setFilters] = useState({
        search: searchParams.get('search') || '',
        category: searchParams.get('category') || 'All',
        level: 'All',
        sort: 'createdAt'
    });

    const fetchCourses = async (p = 1) => {
        setLoading(true);
        try {
            const params = new URLSearchParams({ page: p, limit: 12, sort: filters.sort });
            if (filters.search) params.set('search', filters.search);
            if (filters.category && filters.category !== 'All') params.set('category', filters.category);
            if (filters.level && filters.level !== 'All') params.set('level', filters.level);

            const res = await api.get(`/courses?${params}`);
            setCourses(res.data.courses || []);
            setTotal(res.data.total || 0);
            setTotalPages(res.data.pages || 1);
            setPage(p);
        } catch (e) {
            setCourses([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchCourses(1); }, [filters]);

    const handleSearch = (e) => {
        e.preventDefault();
        fetchCourses(1);
    };

    return (
        <div className="pt-20 min-h-screen bg-slate-50/30">
            {/* Header */}
            <div className="bg-white border-b border-slate-100 py-20 px-4 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-50/50 rounded-full blur-[100px] -mr-48 -mt-48" />
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-violet-50/50 rounded-full blur-[100px] -ml-48 -mb-48" />
                
                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="inline-block px-4 py-1.5 bg-indigo-50 text-indigo-700 text-[11px] font-black uppercase tracking-widest rounded-full mb-6">Course Catalog</div>
                    <h1 className="text-5xl md:text-7xl font-black text-slate-900 mb-6 tracking-tighter">
                        Find Your Next <br /> <span className="gradient-text">Masterpiece</span>
                    </h1>
                    <p className="text-slate-500 text-xl mb-12 max-w-2xl font-medium">Explore over {total.toLocaleString()} expert-led programs designed to elevate your career and skills.</p>

                    {/* Search & Filter Bar */}
                    <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4 max-w-3xl">
                        <div className="flex-1 relative group">
                            <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                            <input
                                type="text"
                                value={filters.search}
                                onChange={e => setFilters(f => ({ ...f, search: e.target.value }))}
                                placeholder="Search our 500+ premium courses..."
                                className="input-field pl-14 py-4 pr-6 bg-slate-50 border-0 focus:bg-white text-base shadow-sm hover:shadow-md h-full"
                            />
                        </div>
                        <div className="flex gap-3">
                            <button type="submit" className="btn-primary px-10 h-14 text-sm font-black uppercase tracking-widest shadow-xl shadow-indigo-100">
                                Search
                            </button>
                            <button 
                                type="button" 
                                onClick={() => setShowFilters(!showFilters)} 
                                className={`h-14 w-14 flex items-center justify-center rounded-2xl border-2 transition-all ${showFilters ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-white border-slate-100 text-slate-600 hover:border-indigo-200'}`}
                            >
                                <SlidersHorizontal className="h-6 w-6" />
                            </button>
                        </div>
                    </form>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                {/* Advanced Filters Drawer */}
                {showFilters && (
                    <div className="bg-white rounded-[2.5rem] border border-slate-100 p-8 shadow-2xl mb-12 animate-slide-up">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                            <div>
                                <label className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4 block">Levels</label>
                                <div className="flex flex-wrap gap-2">
                                    {LEVELS.map(lvl => (
                                        <button
                                            key={lvl}
                                            onClick={() => setFilters(f => ({ ...f, level: lvl }))}
                                            className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all ${filters.level === lvl
                                                    ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-100'
                                                    : 'bg-slate-50 text-slate-500 hover:bg-slate-100 border border-transparent'
                                                }`}
                                        >
                                            {lvl}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div>
                                <label className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4 block">Sort By</label>
                                <div className="grid grid-cols-2 gap-2">
                                    {SORT_OPTIONS.map(opt => (
                                        <button
                                            key={opt.value}
                                            onClick={() => setFilters(f => ({ ...f, sort: opt.value }))}
                                            className={`px-4 py-2.5 rounded-xl text-xs font-black text-left transition-all ${filters.sort === opt.value
                                                    ? 'bg-slate-900 text-white'
                                                    : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
                                                }`}
                                        >
                                            {opt.label}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div className="flex flex-col justify-center bg-indigo-50/50 p-6 rounded-3xl border border-indigo-100/50">
                                <h4 className="text-sm font-black text-indigo-700 mb-2">Refine Results</h4>
                                <p className="text-xs text-indigo-600/70 font-medium mb-4 leading-relaxed">Adjust your preferences to find the perfect learning path precisely for your needs.</p>
                                <button
                                    onClick={() => setFilters({ search: '', category: 'All', level: 'All', sort: 'createdAt' })}
                                    className="text-xs font-black text-rose-500 hover:text-rose-600 underline text-left"
                                >
                                    Reset All Filters
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Category Selection Pills */}
                <div className="flex gap-4 overflow-x-auto pb-8 mb-12 no-scrollbar scroll-smooth">
                    {CATEGORIES.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setFilters(f => ({ ...f, category: cat }))}
                            className={`flex-shrink-0 px-8 py-3.5 rounded-2xl text-sm font-black transition-all ${filters.category === cat
                                    ? 'bg-indigo-600 text-white shadow-2xl shadow-indigo-100'
                                    : 'bg-white text-slate-500 border-2 border-slate-50 hover:border-indigo-100 hover:text-indigo-600'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Results UI */}
                <div className="flex flex-col md:flex-row items-center justify-between mb-10 gap-4">
                    <p className="text-slate-400 text-sm font-bold">
                        Showing <span className="text-slate-900">{courses.length}</span> of <span className="text-slate-900">{total}</span> premium results
                    </p>
                </div>

                {loading ? (
                    <div className="flex flex-col items-center justify-center py-40 gap-6">
                        <Spinner size="lg" />
                        <p className="text-slate-400 font-bold text-sm tracking-widest uppercase animate-pulse">Curating your results...</p>
                    </div>
                ) : courses.length === 0 ? (
                    <div className="bg-white rounded-[3rem] p-20 text-center border-2 border-dashed border-slate-100">
                        <div className="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center mx-auto mb-8">
                            <BookOpen className="h-10 w-10 text-slate-300" />
                        </div>
                        <h3 className="text-2xl font-black text-slate-900 mb-4">No results found</h3>
                        <p className="text-slate-500 max-w-sm mx-auto mb-10 font-medium">We couldn't find any courses matching your current search or filter criteria. Try expanding your horizons!</p>
                        <button onClick={() => setFilters({ search: '', category: 'All', level: 'All', sort: 'createdAt' })} className="btn-primary">
                            Reset Filters
                        </button>
                    </div>
                ) : (
                    <>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                            {courses.map(course => <CourseCard key={course._id} course={course} />)}
                        </div>

                        {/* Premium Pagination */}
                        {totalPages > 1 && (
                            <div className="flex items-center justify-center gap-4 mt-20">
                                <button 
                                    disabled={page === 1} 
                                    onClick={() => fetchCourses(page - 1)} 
                                    className="px-8 py-4 bg-white border border-slate-100 text-slate-600 rounded-2xl shadow-sm hover:shadow-md disabled:opacity-30 disabled:hover:shadow-none font-black text-xs uppercase tracking-widest transition-all"
                                >
                                    Prev
                                </button>
                                <div className="flex gap-2">
                                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                                        <button
                                            key={p}
                                            onClick={() => fetchCourses(p)}
                                            className={`w-12 h-12 rounded-2xl font-black transition-all ${page === p ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-100' : 'bg-white text-slate-500 border border-slate-100 hover:bg-slate-50'}`}
                                        >
                                            {p}
                                        </button>
                                    ))}
                                </div>
                                <button 
                                    disabled={page === totalPages} 
                                    onClick={() => fetchCourses(page + 1)} 
                                    className="px-8 py-4 bg-white border border-slate-100 text-slate-600 rounded-2xl shadow-sm hover:shadow-md disabled:opacity-30 disabled:hover:shadow-none font-black text-xs uppercase tracking-widest transition-all"
                                >
                                    Next
                                </button>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

export default CoursesPage;
