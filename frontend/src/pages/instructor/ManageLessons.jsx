import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../../lib/api';
import {
    Plus, Video, HelpCircle, FileText, ChevronUp, ChevronDown,
    Trash2, Edit, Play, Lock, Eye, ArrowLeft, GripVertical, CheckCircle, Info
} from 'lucide-react';
import { Spinner, LoadingScreen } from '../../components/ui';
import toast from 'react-hot-toast';

const ManageLessons = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [course, setCourse] = useState(null);
    const [loading, setLoading] = useState(true);
    const [showAddLesson, setShowAddLesson] = useState(false);
    const [adding, setAdding] = useState(false);

    // Form State
    const [lessonForm, setLessonForm] = useState({
        title: '',
        description: '',
        videoUrl: '',
        videoType: 'youtube',
        duration: '',
        isFreePreview: false,
        video: null
    });

    const fetchCourse = async () => {
        try {
            const res = await api.get(`/courses/${id}`);
            setCourse(res.data);
        } catch (err) {
            toast.error("Error loading course content");
            navigate('/instructor');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCourse();
    }, [id]);

    const handleCreateLesson = async (e) => {
        e.preventDefault();
        setAdding(true);
        try {
            const data = new FormData();
            data.append('courseId', id);
            data.append('title', lessonForm.title);
            data.append('description', lessonForm.description);
            data.append('videoType', lessonForm.videoType);
            data.append('duration', lessonForm.duration);
            data.append('isFreePreview', lessonForm.isFreePreview);

            if (lessonForm.videoType === 'upload' && lessonForm.video) {
                data.append('video', lessonForm.video);
            } else {
                data.append('videoUrl', lessonForm.videoUrl);
            }

            await api.post('/lessons', data, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            toast.success("Lesson added successfully!");
            setShowAddLesson(false);
            setLessonForm({
                title: '', description: '', videoUrl: '',
                videoType: 'youtube', duration: '', isFreePreview: false, video: null
            });
            fetchCourse();
        } catch (err) {
            toast.error(err.response?.data?.message || "Error adding lesson");
        } finally {
            setAdding(false);
        }
    };

    const deleteLesson = async (lessonId) => {
        if (!window.confirm("Delete this lesson?")) return;
        try {
            await api.delete(`/lessons/${lessonId}`);
            toast.success("Lesson removed");
            fetchCourse();
        } catch (err) {
            toast.error("Error deleting lesson");
        }
    };

    if (loading) return <LoadingScreen message="Loading course curriculum..." />;

    return (
        <div className="pt-24 pb-20 min-h-screen bg-slate-950">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Navigation */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => navigate('/instructor')}
                            className="p-2 text-slate-400 hover:text-white hover:bg-slate-900 rounded-lg transition-all"
                        >
                            <ArrowLeft className="h-5 w-5" />
                        </button>
                        <div>
                            <h1 className="text-2xl font-black text-white">{course.title}</h1>
                            <p className="text-slate-400 text-sm font-medium uppercase tracking-widest tracking-tighter">Content Management Pipeline</p>
                        </div>
                    </div>
                    <div className="flex gap-3">
                        <Link to={`/courses/${id}`} className="px-5 py-2.5 bg-slate-800 text-slate-300 rounded-xl text-sm font-bold hover:bg-slate-700 flex items-center gap-2">
                            <Eye className="h-4 w-4" /> Preview
                        </Link>
                        <button onClick={() => setShowAddLesson(true)} className="btn-primary flex items-center gap-2">
                            <Plus className="h-4 w-4" /> Add Lesson
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Lessons List */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="flex items-center justify-between">
                            <h2 className="text-xl font-bold text-white flex items-center gap-2">
                                <Video className="h-5 w-5 text-emerald-500" />
                                Course Curriculum
                            </h2>
                            <span className="text-xs font-bold text-slate-500">{course.lessons?.length || 0} Items</span>
                        </div>

                        {course.lessons?.length === 0 ? (
                            <div className="py-20 text-center card border-dashed border-slate-800 bg-slate-900/20">
                                <Video className="h-12 w-12 text-slate-700 mx-auto mb-4" />
                                <p className="text-slate-400">Curriculum is empty. Click "Add Lesson" to start uploading.</p>
                            </div>
                        ) : (
                            <div className="space-y-3">
                                {course.lessons.map((lesson, index) => (
                                    <div key={lesson._id} className="card bg-slate-900/40 p-4 border-slate-800/50 hover:bg-slate-900/60 transition-all group">
                                        <div className="flex items-center gap-4">
                                            <div className="cursor-grab text-slate-700 group-hover:text-slate-500 transition-colors">
                                                <GripVertical className="h-5 w-5" />
                                            </div>
                                            <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-slate-400 shrink-0">
                                                {lesson.videoType === 'youtube' ? <Play className="h-5 w-5" /> : <Video className="h-5 w-5" />}
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center gap-2">
                                                    <h4 className="text-white font-bold truncate">{lesson.title}</h4>
                                                    {lesson.isFreePreview && <span className="text-[9px] font-black bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 px-1.5 py-0.5 rounded uppercase">Free Preview</span>}
                                                </div>
                                                <div className="flex items-center gap-3 text-xs text-slate-500 mt-1 uppercase font-bold tracking-tighter">
                                                    <span>{lesson.videoType}</span>
                                                    <span>•</span>
                                                    <span>{lesson.duration || '00:00'}</span>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-all"><Edit className="h-4 w-4" /></button>
                                                <button onClick={() => deleteLesson(lesson._id)} className="p-2 text-red-400 hover:text-red-300 hover:bg-red-500/5 rounded-lg transition-all"><Trash2 className="h-4 w-4" /></button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* Quizzes & Assignments Section */}
                        <div className="pt-10 space-y-6">
                            <div className="flex items-center justify-between">
                                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                                    <HelpCircle className="h-5 w-5 text-blue-500" />
                                    Assessments & Projects
                                </h2>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <button className="card p-6 border-dashed border-slate-800 bg-slate-900/20 hover:border-blue-500/50 hover:bg-blue-500/5 transition-all text-center group">
                                    <HelpCircle className="h-8 w-8 text-slate-700 mx-auto mb-3 group-hover:text-blue-400" />
                                    <p className="text-white font-bold">Add Quiz</p>
                                    <p className="text-xs text-slate-500 mt-1">Check student understanding</p>
                                </button>
                                <button className="card p-6 border-dashed border-slate-800 bg-slate-900/20 hover:border-orange-500/50 hover:bg-orange-500/5 transition-all text-center group">
                                    <FileText className="h-8 w-8 text-slate-700 mx-auto mb-3 group-hover:text-orange-400" />
                                    <p className="text-white font-bold">Add Assignment</p>
                                    <p className="text-xs text-slate-500 mt-1">Hands-on practical tasks</p>
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar Editor */}
                    <div className="lg:col-span-1">
                        {showAddLesson ? (
                            <div className="card p-6 border-emerald-500/30 animate-fade-in sticky top-24">
                                <div className="flex items-center justify-between mb-6">
                                    <h3 className="text-white font-bold flex items-center gap-2">
                                        <Plus className="h-4 w-4 text-emerald-500" /> Add New Lesson
                                    </h3>
                                    <button onClick={() => setShowAddLesson(false)} className="text-slate-500 hover:text-white">×</button>
                                </div>

                                <form onSubmit={handleCreateLesson} className="space-y-4">
                                    <div>
                                        <label className="label text-xs">Lesson Title</label>
                                        <input
                                            required
                                            type="text"
                                            className="input text-sm p-3"
                                            placeholder="e.g. Setting up Environment"
                                            value={lessonForm.title}
                                            onChange={e => setLessonForm({ ...lessonForm, title: e.target.value })}
                                        />
                                    </div>

                                    <div>
                                        <label className="label text-xs">Video Source</label>
                                        <div className="grid grid-cols-2 gap-2">
                                            {['youtube', 'upload'].map(type => (
                                                <button
                                                    key={type}
                                                    type="button"
                                                    onClick={() => setLessonForm({ ...lessonForm, videoType: type })}
                                                    className={`p-2 rounded-xl border text-[10px] font-black uppercase transition-all ${lessonForm.videoType === type ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400' : 'bg-slate-800 border-slate-700 text-slate-500'}`}
                                                >
                                                    {type}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    {lessonForm.videoType === 'youtube' ? (
                                        <div>
                                            <label className="label text-xs">YouTube Video URL</label>
                                            <input
                                                required
                                                type="url"
                                                className="input text-sm p-3 border-red-500/10"
                                                placeholder="https://youtube.com/watch?v=..."
                                                value={lessonForm.videoUrl}
                                                onChange={e => setLessonForm({ ...lessonForm, videoUrl: e.target.value })}
                                            />
                                        </div>
                                    ) : (
                                        <div>
                                            <label className="label text-xs">Upload Video File</label>
                                            <input
                                                required
                                                type="file"
                                                accept="video/*"
                                                className="input text-xs"
                                                onChange={e => setLessonForm({ ...lessonForm, video: e.target.files[0] })}
                                            />
                                        </div>
                                    )}

                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="label text-xs">Duration</label>
                                            <input
                                                type="text"
                                                placeholder="12:45"
                                                className="input text-sm p-3"
                                                value={lessonForm.duration}
                                                onChange={e => setLessonForm({ ...lessonForm, duration: e.target.value })}
                                            />
                                        </div>
                                        <div className="flex items-end">
                                            <label className="flex items-center gap-3 cursor-pointer group bg-slate-800/50 p-3 rounded-xl border border-slate-700/50 w-full">
                                                <input
                                                    type="checkbox"
                                                    className="w-4 h-4 rounded accent-emerald-500"
                                                    checked={lessonForm.isFreePreview}
                                                    onChange={e => setLessonForm({ ...lessonForm, isFreePreview: e.target.checked })}
                                                />
                                                <span className="text-[10px] font-black text-slate-400 uppercase">Free Preview</span>
                                            </label>
                                        </div>
                                    </div>

                                    <div>
                                        <label className="label text-xs">Description (Optional)</label>
                                        <textarea
                                            rows={3}
                                            className="input text-sm p-3 resize-none"
                                            placeholder="What will students learn in this video?"
                                            value={lessonForm.description}
                                            onChange={e => setLessonForm({ ...lessonForm, description: e.target.value })}
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={adding}
                                        className="w-full btn-primary py-3 flex items-center justify-center gap-2 mt-4"
                                    >
                                        {adding ? <Spinner size="sm" /> : <>Save Lesson <CheckCircle className="h-4 w-4" /></>}
                                    </button>
                                </form>
                            </div>
                        ) : (
                            <div className="card p-6 bg-emerald-500/5 border-emerald-500/20 sticky top-24">
                                <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                                    <Info className="h-4 w-4 text-emerald-400" /> Quick Guide
                                </h3>
                                <div className="space-y-4 text-xs text-slate-300 leading-relaxed">
                                    <p><strong className="text-emerald-400">Free Preview:</strong> Set at least your first lesson to free preview so students can see your teaching style.</p>
                                    <p><strong className="text-emerald-400">Video Hosting:</strong> You can link YouTube videos privately or upload files directly to our secure server.</p>
                                    <p><strong className="text-emerald-400">Approval:</strong> Complete your curriculum and publish. Our admin team will review and approve within 24 hours.</p>
                                </div>
                                <button onClick={() => setShowAddLesson(true)} className="w-full btn-secondary mt-8 text-xs py-3">Add First Content</button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ManageLessons;
