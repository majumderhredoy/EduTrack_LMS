import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Users, Clock, Lock, Play } from 'lucide-react';

const CourseCard = ({ course, isDark = false }) => {
    const price = course.discountPrice > 0 ? course.discountPrice : course.price;
    const hasDiscount = course.discountPrice > 0 && course.discountPrice < course.price;

    return (
        <Link 
            to={`/courses/${course._id}`} 
            className={`card group flex flex-col h-full border-0 shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden ${isDark ? 'bg-indigo-700/50 border border-white/10' : 'bg-white'}`}
        >
            {/* Thumbnail */}
            <div className="relative aspect-[16/10] overflow-hidden">
                <img
                    src={course.thumbnail || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600'}
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600'; }}
                />
                
                {/* Play Hover Overlay */}
                <div className="absolute inset-0 bg-indigo-600/20 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center">
                    <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-2xl scale-50 group-hover:scale-100 transition-transform duration-500">
                        <Play className="h-7 w-7 text-indigo-600 fill-indigo-600 ml-1" />
                    </div>
                </div>

                {/* Status Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                    {course.isFeatured && (
                        <span className="bg-amber-400 text-amber-950 text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-lg shadow-lg">Featured</span>
                    )}
                </div>

                {price === 0 && (
                    <div className="absolute top-4 right-4">
                        <span className="bg-emerald-500 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-lg shadow-lg">Free</span>
                    </div>
                )}
            </div>

            {/* Content Body */}
            <div className="p-6 flex flex-col flex-1 gap-4">
                <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-md ${isDark ? 'bg-white/10 text-indigo-100' : 'bg-indigo-50 text-indigo-600'}`}>
                        {course.category || 'Course'}
                    </span>
                    <div className="flex items-center gap-1">
                        <Star className="h-3.5 w-3.5 text-amber-400 fill-amber-400" />
                        <span className={`text-xs font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>{parseFloat(course.rating || 5.0).toFixed(1)}</span>
                    </div>
                </div>

                <h3 className={`font-black text-lg leading-tight line-clamp-2 transition-colors duration-300 ${isDark ? 'text-white group-hover:text-indigo-200' : 'text-slate-900 group-hover:text-indigo-600'}`}>
                    {course.title}
                </h3>

                {/* Footer Stats */}
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100/50">
                    <div className="flex items-center gap-2">
                        {price === 0 ? (
                            <span className="text-xl font-black text-emerald-500">Free</span>
                        ) : (
                            <div className="flex flex-col">
                                {hasDiscount && (
                                    <span className={`text-[10px] font-bold line-through opacity-50 ${isDark ? 'text-indigo-200' : 'text-slate-400'}`}>৳{course.price.toLocaleString()}</span>
                                )}
                                <span className={`text-xl font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>৳{price.toLocaleString()}</span>
                            </div>
                        )}
                    </div>
                    
                    <div className="flex -space-x-2">
                        {[1,2,3].map(i => (
                            <div key={i} className={`w-8 h-8 rounded-full border-2 overflow-hidden ${isDark ? 'border-indigo-600' : 'border-white'}`}>
                                <img src={`https://i.pravatar.cc/100?u=${course._id}${i}`} className="w-full h-full object-cover" />
                            </div>
                        ))}
                        <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-[10px] font-black ${isDark ? 'border-indigo-600 bg-indigo-500 text-white' : 'border-white bg-slate-100 text-slate-600'}`}>
                            +1k
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default CourseCard;
