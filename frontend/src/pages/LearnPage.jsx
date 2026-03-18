import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import ReactPlayer from 'react-player';
import api from '../lib/api';
import {
    Play, CheckCircle, Lock, Menu, ChevronLeft, ChevronRight,
    FileText, HelpCircle, Download, Share2, Award,
    List, MessageSquare, Info, Star
} from 'lucide-react';
import { Spinner, LoadingScreen, ProgressBar } from '../components/ui';
import toast from 'react-hot-toast';

const LearnPage = () => {
    const { courseId } = useParams();
    const navigate = useNavigate();
    const [course, setCourse] = useState(null);
    const [activeLesson, setActiveLesson] = useState(null);
    const [progress, setProgress] = useState({ completedLessons: [] });
    const [loading, setLoading] = useState(true);
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [activeTab, setActiveTab] = useState('curriculum');

    useEffect(() => {
        const fetchLearningData = async () => {
            try {
                const [courseRes, progressRes] = await Promise.all([
                    api.get(`/courses/${courseId}`),
                    api.get(`/progress/${courseId}`)
                ]);

                if (!courseRes.data.isEnrolled && courseRes.data.instructor?._id !== progressRes.data.student) {
                    toast.error("You are not enrolled in this course");
                    navigate(`/courses/${courseId}`);
                    return;
                }

                setCourse(courseRes.data);
                setProgress(progressRes.data);

                // Auto-select first lesson or last watched
                const lastWatched = progressRes.data.lastWatchedLesson;
                const initialLesson = courseRes.data.lessons.find(l => l._id === lastWatched) || courseRes.data.lessons[0];
                setActiveLesson(initialLesson);
            } catch (err) {
                console.error(err);
                toast.error("Error loading course content");
                navigate('/dashboard');
            } finally {
                setLoading(false);
            }
        };

        fetchLearningData();
    }, [courseId, navigate]);

    const markComplete = async (lessonId) => {
        try {
            const res = await api.post(`/progress/${courseId}/lesson/${lessonId}`);
            setProgress(res.data);
            toast.success("Lesson marked as completed!", { icon: '✅' });

            // Auto-play next lesson
            const currentIndex = course.lessons.findIndex(l => l._id === lessonId);
            if (currentIndex < course.lessons.length - 1) {
                setActiveLesson(course.lessons[currentIndex + 1]);
            } else if (res.data.progressPercent === 100) {
                toast.success("Congratulations! You've completed the course!", { duration: 5000, icon: '🏆' });
            }
        } catch (err) {
            toast.error("Error updating progress");
        }
    };

    if (loading) return <LoadingScreen message="Unlocking curriculum..." />;
    if (!course || !activeLesson) return null;

    const isCompleted = (id) => progress.completedLessons?.includes(id);

    return (
        <div className="flex flex-col h-screen bg-slate-950 overflow-hidden">
            {/* Top Header */}
            <header className="h-16 border-b border-slate-800 bg-slate-900/50 flex items-center justify-between px-4 z-20 shrink-0">
                <div className="flex items-center gap-4">
                    <Link to="/dashboard" className="p-2 text-slate-400 hover:text-white hover:bg-white/5 rounded-lg transition-all">
                        <ChevronLeft className="h-5 w-5" />
                    </Link>
                    <div>
                        <h1 className="text-white font-bold text-sm md:text-base line-clamp-1">{course.title}</h1>
                        <div className="flex items-center gap-2">
                            <div className="w-24 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-emerald-500 transition-all duration-500"
                                    style={{ width: `${progress.progressPercent || 0}%` }}
                                />
                            </div>
                            <span className="text-[10px] text-slate-400 font-bold uppercase">{progress.progressPercent || 0}% Complete</span>
                        </div>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <button className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-slate-800 text-slate-300 rounded-lg text-xs font-bold hover:bg-slate-700 transition-all">
                        <Share2 className="h-3.5 w-3.5" /> Share
                    </button>
                    <button
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                        className="p-2 text-slate-400 hover:text-white bg-slate-800 rounded-lg"
                    >
                        <Menu className="h-5 w-5" />
                    </button>
                </div>
            </header>

            {/* Main content area */}
            <div className="flex flex-1 overflow-hidden">
                {/* Lesson Player Area */}
                <main className={`flex-1 overflow-y-auto transition-all duration-300 ${sidebarOpen ? 'hidden md:block' : 'block'}`}>
                    {/* Video Player Container */}
                    <div className="bg-black aspect-video relative group">
                        <ReactPlayer
                            url={activeLesson.videoUrl}
                            width="100%"
                            height="100%"
                            controls
                            playing
                            onEnded={() => markComplete(activeLesson._id)}
                            config={{
                                youtube: { playerVars: { showinfo: 1 } }
                            }}
                        />
                    </div>

                    {/* Lesson Content */}
                    <div className="max-w-4xl mx-auto p-6 md:p-8">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                            <div>
                                <h2 className="text-2xl font-black text-white mb-2">{activeLesson.title}</h2>
                                <p className="text-slate-400 text-sm">Last updated {new Date(activeLesson.updatedAt || Date.now()).toLocaleDateString()}</p>
                            </div>
                            <button
                                onClick={() => markComplete(activeLesson._id)}
                                disabled={isCompleted(activeLesson._id)}
                                className={`px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all ${isCompleted(activeLesson._id)
                                        ? 'bg-emerald-500/20 text-emerald-400 cursor-default'
                                        : 'btn-primary'
                                    }`}
                            >
                                {isCompleted(activeLesson._id) ? (
                                    <><CheckCircle className="h-5 w-5" /> Completed</>
                                ) : (
                                    'Mark as Complete'
                                )}
                            </button>
                        </div>

                        {/* Tabs */}
                        <div className="flex border-b border-slate-800 mb-6 font-bold text-sm">
                            {['Overview', 'Resources', 'Q&A', 'Announcements'].map(tab => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab.toLowerCase())}
                                    className={`px-6 py-4 border-b-2 transition-all ${activeTab === tab.toLowerCase() ? 'border-emerald-500 text-emerald-400' : 'border-transparent text-slate-400 hover:text-white'
                                        }`}
                                >
                                    {tab}
                                </button>
                            ))}
                        </div>

                        <div className="animate-fade-in min-h-[400px]">
                            {activeTab === 'overview' && (
                                <div className="space-y-6">
                                    <div className="prose prose-invert max-w-none">
                                        <p className="text-slate-300 leading-relaxed text-lg">{activeLesson.description || "No description available for this lesson."}</p>
                                    </div>
                                    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
                                        <h4 className="text-white font-bold mb-4 flex items-center gap-2">
                                            <Award className="h-5 w-5 text-amber-400" />
                                            About the Instructor
                                        </h4>
                                        <div className="flex items-center gap-4">
                                            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-blue-600 flex items-center justify-center text-white text-2xl font-black">
                                                {course.instructor?.name?.charAt(0)}
                                            </div>
                                            <div>
                                                <p className="text-white font-bold text-lg">{course.instructor?.name}</p>
                                                <p className="text-slate-400 text-sm">{course.instructor?.bio || "Expert Mentor"}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                            {activeTab === 'resources' && (
                                <div className="space-y-4">
                                    {(activeLesson.resources && activeLesson.resources.length > 0) ? activeLesson.resources.map((res, i) => (
                                        <div key={i} className="flex items-center justify-between p-4 bg-slate-900 border border-slate-800 rounded-xl">
                                            <div className="flex items-center gap-3 text-slate-300">
                                                <FileText className="h-5 w-5 text-blue-400" />
                                                <span className="font-bold text-sm">{res.name}</span>
                                            </div>
                                            <a href={res.url} target="_blank" rel="noreferrer" className="p-2 text-slate-400 hover:text-white hover:bg-white/5 rounded-lg transition-all">
                                                <Download className="h-5 w-5" />
                                            </a>
                                        </div>
                                    )) : (
                                        <div className="py-20 text-center">
                                            <Info className="h-12 w-12 text-slate-700 mx-auto mb-4" />
                                            <p className="text-slate-500">No additional resources for this lesson.</p>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </main>

                {/* Sidebar: Curriculum */}
                <aside className={`w-full md:w-[400px] border-l border-slate-800 bg-slate-900/40 backdrop-blur-sm overflow-y-auto transition-all ${sidebarOpen ? 'block' : 'hidden'}`}>
                    <div className="p-5 border-b border-slate-800 flex justify-between items-center">
                        <h3 className="text-white font-bold">Course Content</h3>
                        <span className="text-[10px] font-black px-2 py-0.5 bg-emerald-500/10 text-emerald-500 rounded border border-emerald-500/20">{course.lessons.length} Lessons</span>
                    </div>

                    <div className="divide-y divide-slate-800">
                        {course.lessons.map((lesson, idx) => (
                            <button
                                key={lesson._id}
                                onClick={() => {
                                    setActiveLesson(lesson);
                                    if (window.innerWidth < 768) setSidebarOpen(false);
                                }}
                                className={`w-full text-left p-5 transition-all flex items-start gap-4 ${activeLesson._id === lesson._id ? 'bg-emerald-500/10 border-r-4 border-emerald-500' : 'hover:bg-white/5'
                                    }`}
                            >
                                <div className="mt-1">
                                    {isCompleted(lesson._id) ? (
                                        <div className="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center animate-pulse">
                                            <CheckCircle className="h-3 w-3 text-white" />
                                        </div>
                                    ) : (
                                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center text-[10px] font-bold ${activeLesson._id === lesson._id ? 'border-emerald-500 text-emerald-500' : 'border-slate-700 text-slate-500'
                                            }`}>
                                            {idx + 1}
                                        </div>
                                    )}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className={`text-sm font-bold truncate ${activeLesson._id === lesson._id ? 'text-white' : 'text-slate-400'}`}>
                                        {lesson.title}
                                    </p>
                                    <div className="flex items-center gap-3 mt-1 text-[10px] text-slate-500 font-bold uppercase">
                                        <span className="flex items-center gap-1"><Play className="h-2.5 w-2.5" /> Video ({lesson.duration || '00:00'})</span>
                                        {lesson.isFreePreview && <span className="text-emerald-500">Preview</span>}
                                    </div>
                                </div>
                            </button>
                        ))}

                        {/* Quizzes & Assignments Section */}
                        {(course.quizzes?.length > 0 || course.assignments?.length > 0) && (
                            <div className="p-5 bg-slate-900/30">
                                <p className="text-[10px] font-black text-slate-500 uppercase mb-3">Activities</p>
                                <div className="space-y-3">
                                    {course.quizzes?.map((q, i) => (
                                        <div key={i} className="flex items-center gap-4 text-slate-400 group cursor-pointer hover:text-white transition-all">
                                            <HelpCircle className="h-4 w-4 text-blue-400" />
                                            <span className="text-xs font-bold">Quiz: {q.question.substring(0, 30)}...</span>
                                        </div>
                                    ))}
                                    {course.assignments?.map((a, i) => (
                                        <div key={i} className="flex items-center gap-4 text-slate-400 group cursor-pointer hover:text-white transition-all">
                                            <FileText className="h-4 w-4 text-orange-400" />
                                            <span className="text-xs font-bold">Assignment: {a.title}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </aside>
            </div>
        </div>
    );
};

export default LearnPage;
