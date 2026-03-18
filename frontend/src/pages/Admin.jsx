import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import {
    Plus, Trash2, Edit, LayoutDashboard, Video, Users,
    X, PlayCircle, Save, Info, UserCircle, HelpCircle,
    FileText, Calendar, CheckSquare, Clock, ArrowRight, BookOpen,
    Star, Trophy, Bell
} from 'lucide-react';

const API_URL = 'http://localhost/EduTrack%20LMS/backend/api.php';

const Admin = () => {
    const navigate = useNavigate();
    const [courses, setCourses] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [activeTab, setActiveTab] = useState('courses');
    const [editingId, setEditingId] = useState(null);
    const [contentTab, setContentTab] = useState('details'); // details, videos, quizzes, assignments

    // Meta Data States
    const [selectedCourseVideos, setSelectedCourseVideos] = useState([]);
    const [selectedCourseQuizzes, setSelectedCourseQuizzes] = useState([]);
    const [selectedCourseAssignments, setSelectedCourseAssignments] = useState([]);
    const [selectedCourseSections, setSelectedCourseSections] = useState([]);

    // Form States
    const [sectionForm, setSectionForm] = useState({ title: '' });
    const [videoForm, setVideoForm] = useState({ title: '', video_url: '', thumbnail_url: '', duration: '', section_id: '' });
    const [quizForm, setQuizForm] = useState({ title: '', questions: [{ question: '', options: ['', '', '', ''], correct: 0 }], section_id: '' });
    const [assignmentForm, setAssignmentForm] = useState({ title: '', description: '', deadline: '', section_id: '' });
    const [videoFile, setVideoFile] = useState(null);
    const [isUploading, setIsUploading] = useState(false);

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        instructor: '',
        instructor_bio: '',
        price: '',
        image_url: '',
        category_id: '',
        bestseller: false
    });

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (!storedUser) {
            navigate('/login');
            return;
        }
        const u = JSON.parse(storedUser);
        if (u.role !== 'instructor' && u.role !== 'admin') {
            navigate('/');
            return;
        }
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            setLoading(true);
            const [coursesRes, categoriesRes] = await Promise.all([
                axios.get(`${API_URL}?action=getCourses`),
                axios.get(`${API_URL}?action=getCategories`)
            ]);
            setCourses(coursesRes.data);
            setCategories(categoriesRes.data);
            if (categoriesRes.data.length > 0 && !formData.category_id) {
                setFormData(prev => ({ ...prev, category_id: categoriesRes.data[0].id }));
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const fetchCourseContent = async (courseId) => {
        try {
            const [details, quizzes, assignments, sections] = await Promise.all([
                axios.get(`${API_URL}?action=getCourseDetails&id=${courseId}`),
                axios.get(`${API_URL}?action=getQuizzes&course_id=${courseId}`),
                axios.get(`${API_URL}?action=getAssignments&course_id=${courseId}`),
                axios.get(`${API_URL}?action=getSections&course_id=${courseId}`)
            ]);
            setSelectedCourseVideos(details.data.videos || []);
            setSelectedCourseQuizzes(quizzes.data || []);
            setSelectedCourseAssignments(assignments.data || []);
            setSelectedCourseSections(sections.data || []);
        } catch (error) {
            console.error(error);
        }
    };

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData({ ...formData, [name]: type === 'checkbox' ? checked : value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            setIsSubmitting(true);
            const action = editingId ? 'updateCourse' : 'addCourse';
            const payload = editingId ? { ...formData, id: editingId } : formData;
            const res = await axios.post(`${API_URL}?action=${action}`, payload);
            if (res.data.status === 'success') {
                if (!editingId) {
                    setEditingId(res.data.id);
                    fetchCourseContent(res.data.id);
                }
                await fetchData();
                alert(`Course saved successfully!`);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleEdit = (course) => {
        setEditingId(course.id);
        setContentTab('details');
        setFormData({
            title: course.title,
            description: course.description || '',
            instructor: course.instructor,
            instructor_bio: course.instructor_bio || '',
            price: course.price,
            image_url: course.image_url,
            category_id: course.category_id,
            bestseller: course.bestseller === "1" || course.bestseller === true
        });
        fetchCourseContent(course.id);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const cancelEdit = () => {
        setEditingId(null);
        setContentTab('details');
        setFormData({ title: '', description: '', instructor: '', instructor_bio: '', price: '', image_url: '', category_id: categories[0]?.id || '', bestseller: false });
    };

    const handleAddSection = async (e) => {
        e.preventDefault();
        try {
            await axios.post(`${API_URL}?action=addSection`, { ...sectionForm, course_id: editingId });
            setSectionForm({ title: '' });
            fetchCourseContent(editingId);
        } catch (error) { console.error(error); }
    };

    const handleAddVideo = async (e) => {
        e.preventDefault();
        try {
            setIsUploading(true);
            let finalUrl = videoForm.video_url;

            if (videoFile) {
                const formData = new FormData();
                formData.append('video', videoFile);
                const uploadRes = await axios.post(`${API_URL}?action=uploadVideo`, formData, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
                if (uploadRes.data.status === 'success') {
                    finalUrl = uploadRes.data.url;
                }
            }

            await axios.post(`${API_URL}?action=addVideo`, {
                ...videoForm,
                video_url: finalUrl,
                course_id: editingId
            });
            setVideoForm({ title: '', video_url: '', thumbnail_url: '', duration: '', section_id: '' });
            setVideoFile(null);
            fetchCourseContent(editingId);
        } catch (error) {
            console.error(error);
        } finally {
            setIsUploading(false);
        }
    };

    const handleAddQuiz = async (e) => {
        e.preventDefault();
        try {
            await axios.post(`${API_URL}?action=addQuiz`, { ...quizForm, course_id: editingId });
            setQuizForm({ title: '', questions: [{ question: '', options: ['', '', '', ''], correct: 0 }], section_id: '' });
            fetchCourseContent(editingId);
        } catch (error) { console.error(error); }
    };

    const handleAddAssignment = async (e) => {
        e.preventDefault();
        try {
            await axios.post(`${API_URL}?action=addAssignment`, { ...assignmentForm, course_id: editingId });
            setAssignmentForm({ title: '', description: '', deadline: '', section_id: '' });
            fetchCourseContent(editingId);
        } catch (error) { console.error(error); }
    };

    if (loading) return <div className="flex justify-center items-center h-screen bg-white"><div className="animate-spin rounded-full h-12 w-12 border-t-4 border-emerald-600"></div></div>;

    return (
        <div className="flex flex-col md:flex-row min-h-screen bg-slate-50">
            {/* Sidebar */}
            <div className="w-full md:w-64 bg-slate-900 text-white shrink-0">
                <div className="p-8">
                    <h2 className="text-xl font-black mb-8 tracking-tighter">EduTrack <span className="text-orange-500 text-xs">PANEL</span></h2>
                    <nav className="space-y-4">
                        <button onClick={() => setActiveTab('dashboard')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${activeTab === 'dashboard' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}>
                            <LayoutDashboard className="h-5 w-5" /> Dashboard
                        </button>
                        <button onClick={() => setActiveTab('courses')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${activeTab === 'courses' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}>
                            <Video className="h-5 w-5" /> My Courses
                        </button>
                    </nav>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 p-8 md:p-12 overflow-y-auto">
                <div className="max-w-7xl mx-auto">
                    {activeTab === 'dashboard' && (
                        <div className="space-y-10">
                            <div>
                                <h1 className="text-4xl font-black text-slate-900 tracking-tight">Instructor Dashboard</h1>
                                <p className="text-slate-500 font-bold mt-2">Manage your academy and track student performance</p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                                {[
                                    { label: 'Total Students', value: '1,280', color: 'bg-emerald-50 text-emerald-600', icon: Users },
                                    { label: 'Active Courses', value: courses.length, color: 'bg-emerald-50 text-emerald-600', icon: BookOpen },
                                    { label: 'Monthly Revenue', value: '৳45,200', color: 'bg-amber-50 text-amber-600', icon: Trophy },
                                    { label: 'Avg. Rating', value: '4.9', color: 'bg-rose-50 text-rose-600', icon: Star }
                                ].map((stat, i) => (
                                    <div key={i} className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100 flex items-center gap-5">
                                        <div className={`p-4 rounded-3xl ${stat.color}`}>
                                            <stat.icon className="h-6 w-6" />
                                        </div>
                                        <div>
                                            <div className="text-2xl font-black text-slate-900">{stat.value}</div>
                                            <div className="text-[10px] uppercase font-black text-slate-400 tracking-widest">{stat.label}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                                <div className="lg:col-span-2 bg-white rounded-[2.5rem] p-10 shadow-sm border border-slate-100">
                                    <h3 className="text-xl font-black text-slate-800 mb-8">Recent Activity</h3>
                                    <div className="space-y-6">
                                        {[
                                            { name: 'Abidur Shohan', course: 'React Mastering' },
                                            { name: 'Nusrat Jahan', course: 'Full Stack Web' },
                                            { name: 'Mahmudul Hasan', course: 'Graphic Design' }
                                        ].map((activity, i) => (
                                            <div key={i} className="flex items-center gap-4 p-4 hover:bg-slate-50 rounded-2xl transition-colors cursor-pointer">
                                                <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 font-bold uppercase text-xs">
                                                    {activity.name.split(' ').map(n => n[0]).join('')}
                                                </div>
                                                <div>
                                                    <div className="font-bold text-slate-800 tracking-tight">{activity.name} <span className="text-slate-400 font-medium">enrolled in</span> {activity.course}</div>
                                                    <div className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-1">{i + 1 * 2} hours ago</div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="bg-emerald-600 rounded-[2.5rem] p-10 text-white shadow-2xl shadow-emerald-200">
                                    <h3 className="text-xl font-black mb-6">Quick Actions</h3>
                                    <div className="space-y-4">
                                        <button onClick={() => setActiveTab('courses')} className="w-full py-4 bg-white/20 hover:bg-white/30 rounded-2xl font-black transition-all flex items-center justify-center gap-3">
                                            <Plus className="h-5 w-5" /> New Course
                                        </button>
                                        <button className="w-full py-4 bg-white text-emerald-600 rounded-2xl font-black transition-all flex items-center justify-center gap-3">
                                            <Bell className="h-5 w-5" /> Announcement
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'courses' && (
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                            {/* Editor Area */}
                            <div className="lg:col-span-8 space-y-10">
                                <div className="bg-white rounded-[2.5rem] shadow-xl border border-slate-100 overflow-hidden">
                                    {/* Editor Headers */}
                                    {editingId && (
                                        <div className="flex bg-slate-50 border-b border-slate-100">
                                            {['details', 'sections', 'videos', 'quizzes', 'assignments'].map(tab => (
                                                <button
                                                    key={tab}
                                                    onClick={() => setContentTab(tab)}
                                                    className={`flex-1 py-5 px-4 font-black text-xs uppercase tracking-widest transition-all ${contentTab === tab ? 'bg-white text-emerald-600 border-b-4 border-emerald-600' : 'text-slate-400 hover:text-slate-600'}`}
                                                >
                                                    {tab}
                                                </button>
                                            ))}
                                        </div>
                                    )}

                                    <div className="p-10">
                                        {contentTab === 'details' && (
                                            <form onSubmit={handleSubmit} className="space-y-8">
                                                <div className="flex justify-between items-center mb-4">
                                                    <h2 className="text-3xl font-black text-slate-800 tracking-tight">{editingId ? 'Edit Course' : 'Create Course'}</h2>
                                                    {editingId && <button onClick={cancelEdit} className="p-2 bg-slate-100 rounded-full hover:bg-rose-50 hover:text-rose-600 transition-all"><X className="h-6 w-6" /></button>}
                                                </div>

                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                                    <div className="space-y-6">
                                                        <div>
                                                            <label className="block text-sm font-black text-slate-700 mb-3 uppercase tracking-wider">Course Title</label>
                                                            <input type="text" name="title" required value={formData.title} onChange={handleInputChange} className="w-full px-6 py-4 rounded-2xl border border-slate-200 focus:ring-4 focus:ring-indigo-50 bg-slate-50 font-bold" placeholder="Mastering Next.js" />
                                                        </div>
                                                        <div>
                                                            <label className="block text-sm font-black text-slate-700 mb-3 uppercase tracking-wider">Price (BDT ৳)</label>
                                                            <input type="number" name="price" required value={formData.price} onChange={handleInputChange} className="w-full px-6 py-4 rounded-2xl border border-slate-200 focus:ring-4 focus:ring-indigo-50 bg-slate-50 font-black text-indigo-600" placeholder="0.00" />
                                                        </div>
                                                    </div>
                                                    <div>
                                                        <label className="block text-sm font-black text-slate-700 mb-3 uppercase tracking-wider">Course Description</label>
                                                        <textarea name="description" value={formData.description} onChange={handleInputChange} className="w-full px-6 py-4 rounded-2xl border border-slate-200 focus:ring-4 focus:ring-indigo-50 bg-slate-50 font-medium h-40" placeholder="Describe your course..."></textarea>
                                                    </div>
                                                </div>

                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                                    <div>
                                                        <label className="block text-sm font-black text-slate-700 mb-3 uppercase tracking-wider">Instructor Profile</label>
                                                        <input type="text" name="instructor" required value={formData.instructor} onChange={handleInputChange} className="w-full px-6 py-4 rounded-2xl border border-slate-200 focus:ring-4 focus:ring-indigo-50 bg-slate-50 font-bold mb-4" placeholder="Instructor Name" />
                                                        <textarea name="instructor_bio" value={formData.instructor_bio} onChange={handleInputChange} className="w-full px-6 py-4 rounded-2xl border border-slate-200 focus:ring-4 focus:ring-indigo-50 bg-slate-50 font-medium h-32" placeholder="Bio..."></textarea>
                                                    </div>
                                                    <div className="space-y-6">
                                                        <div>
                                                            <label className="block text-sm font-black text-slate-700 mb-3 uppercase tracking-wider">Cover Image URL</label>
                                                            <input type="url" name="image_url" required value={formData.image_url} onChange={handleInputChange} className="w-full px-6 py-4 rounded-2xl border border-slate-200 focus:ring-4 focus:ring-indigo-50 bg-slate-50 font-medium" placeholder="https://..." />
                                                        </div>
                                                        <div>
                                                            <label className="block text-sm font-black text-slate-700 mb-3 uppercase tracking-wider">Category</label>
                                                            <select name="category_id" required value={formData.category_id} onChange={handleInputChange} className="w-full px-6 py-4 rounded-2xl border border-slate-200 focus:ring-4 focus:ring-indigo-50 bg-slate-50 font-bold">
                                                                {categories.map(cat => <option key={cat.id} value={cat.id}>{cat.name}</option>)}
                                                            </select>
                                                        </div>
                                                    </div>
                                                </div>

                                                <button type="submit" disabled={isSubmitting} className="w-full py-6 bg-indigo-600 text-white font-black text-xl rounded-2xl hover:bg-slate-900 transition-all shadow-2xl shadow-indigo-100 flex items-center justify-center gap-3">
                                                    <Save className="h-6 w-6" /> {isSubmitting ? 'Saving...' : 'Publish Course'}
                                                </button>
                                            </form>
                                        )}

                                        {contentTab === 'sections' && (
                                            <div className="space-y-10">
                                                <div className="flex items-center justify-between">
                                                    <h2 className="text-3xl font-black text-slate-800 tracking-tight">Manage Curriculum Sections</h2>
                                                    <LayoutDashboard className="h-10 w-10 text-emerald-500 opacity-20" />
                                                </div>

                                                <form onSubmit={handleAddSection} className="flex gap-4">
                                                    <input
                                                        type="text"
                                                        placeholder="Add new section (e.g. Getting Started)"
                                                        required
                                                        value={sectionForm.title}
                                                        onChange={e => setSectionForm({ ...sectionForm, title: e.target.value })}
                                                        className="flex-1 px-6 py-4 rounded-2xl border border-slate-200 bg-slate-50 font-bold"
                                                    />
                                                    <button type="submit" className="px-8 py-4 bg-emerald-600 text-white font-black rounded-2xl hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100 flex items-center gap-2">
                                                        <Plus className="h-5 w-5" /> Add
                                                    </button>
                                                </form>

                                                <div className="space-y-4">
                                                    {selectedCourseSections.length > 0 ? selectedCourseSections.map((sec) => (
                                                        <div key={sec.id} className="p-6 bg-slate-50 border border-slate-100 rounded-3xl flex items-center justify-between group">
                                                            <div className="flex items-center gap-4">
                                                                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center font-black text-emerald-600 shadow-sm">{sec.order_index + 1}</div>
                                                                <div className="font-black text-slate-800 text-lg">{sec.title}</div>
                                                            </div>
                                                            <button onClick={async () => {
                                                                if (confirm("Delete this section? Contents will remain unsectioned.")) {
                                                                    await axios.post(`${API_URL}?action=deleteSection`, { id: sec.id });
                                                                    fetchCourseContent(editingId);
                                                                }
                                                            }} className="text-slate-300 hover:text-rose-500 opacity-0 group-hover:opacity-100 transition-all"><Trash2 className="h-5 w-5" /></button>
                                                        </div>
                                                    )) : (
                                                        <div className="text-center py-20 bg-slate-50 rounded-[2.5rem] border-4 border-dashed border-slate-100">
                                                            <p className="text-slate-400 font-bold uppercase tracking-widest">No sections created yet</p>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        )}

                                        {contentTab === 'videos' && (
                                            <div className="space-y-10">
                                                <div className="flex items-center justify-between">
                                                    <h2 className="text-3xl font-black text-slate-800">Video Lectures</h2>
                                                    <span className="bg-indigo-100 text-indigo-700 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest">{selectedCourseVideos.length} Parts</span>
                                                </div>

                                                <form onSubmit={handleAddVideo} className="bg-slate-50 p-8 rounded-[2rem] border border-slate-100 space-y-6">
                                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                        <div className="space-y-2">
                                                            <label className="text-xs font-black text-slate-400 uppercase tracking-widest px-1">Lesson Title</label>
                                                            <input type="text" placeholder="e.g. Introduction to React" required value={videoForm.title} onChange={e => setVideoForm({ ...videoForm, title: e.target.value })} className="w-full px-6 py-4 rounded-xl border border-slate-200 bg-white font-bold" />
                                                        </div>
                                                        <div className="space-y-2">
                                                            <label className="text-xs font-black text-slate-400 uppercase tracking-widest px-1">Section</label>
                                                            <select value={videoForm.section_id} onChange={e => setVideoForm({ ...videoForm, section_id: e.target.value })} className="w-full px-6 py-4 rounded-xl border border-slate-200 bg-white font-bold">
                                                                <option value="">Select Section (Optional)</option>
                                                                {selectedCourseSections.map(sec => <option key={sec.id} value={sec.id}>{sec.title}</option>)}
                                                            </select>
                                                        </div>
                                                        <div className="space-y-2">
                                                            <label className="text-xs font-black text-slate-400 uppercase tracking-widest px-1">YouTube URL / Link</label>
                                                            <input type="text" placeholder="https://youtube.com/..." value={videoForm.video_url} onChange={e => setVideoForm({ ...videoForm, video_url: e.target.value })} className="w-full px-6 py-4 rounded-xl border border-slate-200 bg-white font-bold" />
                                                        </div>
                                                        <div className="space-y-2">
                                                            <label className="text-xs font-black text-slate-400 uppercase tracking-widest px-1">Duration</label>
                                                            <input type="text" placeholder="e.g. 10m 30s" value={videoForm.duration} onChange={e => setVideoForm({ ...videoForm, duration: e.target.value })} className="w-full px-6 py-4 rounded-xl border border-slate-200 bg-white font-bold" />
                                                        </div>
                                                        <div className="md:col-span-2 space-y-2">
                                                            <label className="text-xs font-black text-slate-400 uppercase tracking-widest px-1">OR Upload Video File</label>
                                                            <div className="relative group">
                                                                <input
                                                                    type="file"
                                                                    accept="video/*"
                                                                    onChange={e => setVideoFile(e.target.files[0])}
                                                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                                                />
                                                                <div className="w-full px-6 py-8 rounded-xl border-2 border-dashed border-slate-200 bg-white group-hover:border-emerald-400 transition-all flex flex-col items-center justify-center gap-2">
                                                                    <Video className={`h-8 w-8 ${videoFile ? 'text-emerald-500' : 'text-slate-300'}`} />
                                                                    <span className="text-sm font-bold text-slate-500">
                                                                        {videoFile ? videoFile.name : 'Click or Drag video to upload'}
                                                                    </span>
                                                                    {videoFile && <span className="text-[10px] text-emerald-600 font-black uppercase">Ready for upload</span>}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <button
                                                        type="submit"
                                                        disabled={isUploading}
                                                        className="w-full py-4 bg-emerald-600 text-white font-black rounded-xl hover:bg-emerald-700 shadow-lg shadow-emerald-100 flex items-center justify-center gap-2 disabled:bg-slate-300 transition-all"
                                                    >
                                                        {isUploading ? (
                                                            <><Clock className="h-5 w-5 animate-spin" /> Uploading Video... Please Wait</>
                                                        ) : (
                                                            <><Plus className="h-5 w-5" /> Save Video Lecture</>
                                                        )}
                                                    </button>
                                                </form>

                                                <div className="space-y-4">
                                                    {selectedCourseVideos.map((video, idx) => (
                                                        <div key={video.id} className="flex items-center justify-between p-6 bg-white border border-slate-100 rounded-3xl shadow-sm hover:shadow-md transition-all group">
                                                            <div className="flex items-center gap-6">
                                                                <div className="w-24 h-14 bg-slate-100 rounded-xl overflow-hidden relative group">
                                                                    {video.thumbnail_url && <img src={video.thumbnail_url} className="w-full h-full object-cover" />}
                                                                    <div className="absolute inset-0 bg-slate-900/10 flex items-center justify-center"><PlayCircle className="h-6 w-6 text-white opacity-50" /></div>
                                                                </div>
                                                                <div>
                                                                    <div className="font-black text-slate-800">{idx + 1}. {video.title}</div>
                                                                    <div className="text-xs text-slate-400 font-bold uppercase tracking-widest">{video.duration} MIN</div>
                                                                </div>
                                                            </div>
                                                            <button className="text-rose-400 hover:text-rose-600 p-2 opacity-0 group-hover:opacity-100 transition-opacity"><Trash2 className="h-5 w-5" /></button>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        {contentTab === 'quizzes' && (
                                            <div className="space-y-10">
                                                <div className="flex items-center justify-between">
                                                    <h2 className="text-3xl font-black text-slate-800">Online Exams & Quizzes</h2>
                                                    <HelpCircle className="h-10 w-10 text-indigo-400" />
                                                </div>

                                                <form onSubmit={handleAddQuiz} className="bg-emerald-50 p-8 rounded-[2rem] border border-emerald-100 space-y-8">
                                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                        <input type="text" placeholder="Quiz Title (e.g. Midterm Exam)" required value={quizForm.title} onChange={e => setQuizForm({ ...quizForm, title: e.target.value })} className="w-full px-6 py-4 rounded-xl border border-emerald-200 bg-white font-black" />
                                                        <select value={quizForm.section_id} onChange={e => setQuizForm({ ...quizForm, section_id: e.target.value })} className="w-full px-6 py-4 rounded-xl border border-emerald-200 bg-white font-bold">
                                                            <option value="">Select Section (Optional)</option>
                                                            {selectedCourseSections.map(sec => <option key={sec.id} value={sec.id}>{sec.title}</option>)}
                                                        </select>
                                                    </div>

                                                    <div className="space-y-6">
                                                        <p className="font-black text-sm text-emerald-800 uppercase tracking-widest">Question #1</p>
                                                        <input
                                                            type="text"
                                                            placeholder="What is the result of...?"
                                                            value={quizForm.questions[0].question}
                                                            onChange={e => {
                                                                const q = [...quizForm.questions];
                                                                q[0].question = e.target.value;
                                                                setQuizForm({ ...quizForm, questions: q });
                                                            }}
                                                            className="w-full px-6 py-4 rounded-xl border border-emerald-200 bg-white"
                                                        />
                                                        <div className="grid grid-cols-2 gap-4">
                                                            {[0, 1, 2, 3].map(optIdx => (
                                                                <input
                                                                    key={optIdx}
                                                                    placeholder={`Option ${optIdx + 1}`}
                                                                    className={`px-4 py-3 border border-emerald-100 rounded-lg ${quizForm.questions[0].correct === optIdx ? 'bg-emerald-600 text-white' : 'bg-white'}`}
                                                                    onClick={() => {
                                                                        const q = [...quizForm.questions];
                                                                        q[0].correct = optIdx;
                                                                        setQuizForm({ ...quizForm, questions: q });
                                                                    }}
                                                                    value={quizForm.questions[0].options[optIdx]}
                                                                    onChange={e => {
                                                                        const q = [...quizForm.questions];
                                                                        q[0].options[optIdx] = e.target.value;
                                                                        setQuizForm({ ...quizForm, questions: q });
                                                                    }}
                                                                />
                                                            ))}
                                                        </div>
                                                    </div>

                                                    <button type="submit" className="w-full py-4 bg-emerald-600 text-white font-black rounded-xl hover:bg-emerald-700">
                                                        Create Online Quiz
                                                    </button>
                                                </form>

                                                <div className="space-y-4">
                                                    {selectedCourseQuizzes.map(quiz => (
                                                        <div key={quiz.id} className="flex items-center justify-between p-6 bg-white border border-slate-100 rounded-3xl shadow-sm">
                                                            <div className="flex items-center gap-4">
                                                                <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl"><CheckSquare className="h-6 w-6" /></div>
                                                                <div>
                                                                    <div className="font-black text-slate-800">{quiz.title}</div>
                                                                    <div className="text-xs text-slate-400 font-bold uppercase">{quiz.questions.length} Questions</div>
                                                                </div>
                                                            </div>
                                                            <button className="text-slate-300 hover:text-rose-500"><Trash2 className="h-5 w-5" /></button>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        {contentTab === 'assignments' && (
                                            <div className="space-y-10">
                                                <div className="flex items-center justify-between">
                                                    <h2 className="text-3xl font-black text-slate-800">Assignments Area</h2>
                                                    <FileText className="h-10 w-10 text-rose-400" />
                                                </div>

                                                <form onSubmit={handleAddAssignment} className="bg-rose-50 p-8 rounded-[2rem] border border-rose-100 space-y-6">
                                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                        <input type="text" placeholder="Assignment Topic" required value={assignmentForm.title} onChange={e => setAssignmentForm({ ...assignmentForm, title: e.target.value })} className="w-full px-6 py-4 rounded-xl border border-rose-200 bg-white font-black" />
                                                        <select value={assignmentForm.section_id} onChange={e => setAssignmentForm({ ...assignmentForm, section_id: e.target.value })} className="w-full px-6 py-4 rounded-xl border border-rose-200 bg-white font-bold">
                                                            <option value="">Select Section (Optional)</option>
                                                            {selectedCourseSections.map(sec => <option key={sec.id} value={sec.id}>{sec.title}</option>)}
                                                        </select>
                                                    </div>
                                                    <textarea placeholder="Instructions..." value={assignmentForm.description} onChange={e => setAssignmentForm({ ...assignmentForm, description: e.target.value })} className="w-full px-6 py-4 rounded-xl border border-rose-200 bg-white h-32" />
                                                    <div className="flex items-center gap-4 bg-white p-4 rounded-xl border border-rose-200">
                                                        <Calendar className="h-5 w-5 text-rose-500" />
                                                        <span className="text-sm font-bold text-slate-500">Deadline:</span>
                                                        <input type="date" value={assignmentForm.deadline} onChange={e => setAssignmentForm({ ...assignmentForm, deadline: e.target.value })} className="flex-1 bg-transparent outline-none font-bold text-slate-800" />
                                                    </div>
                                                    <button type="submit" className="w-full py-4 bg-rose-500 text-white font-black rounded-xl hover:bg-rose-600 flex items-center justify-center gap-2">
                                                        <Plus className="h-5 w-5" /> Post Assignment
                                                    </button>
                                                </form>

                                                {selectedCourseAssignments.map(asm => (
                                                    <div key={asm.id} className="p-6 bg-white border border-slate-100 rounded-3xl shadow-sm flex items-center justify-between">
                                                        <div className="flex items-center gap-4">
                                                            <div className="p-3 bg-rose-50 text-rose-500 rounded-2xl"><FileText className="h-6 w-6" /></div>
                                                            <div>
                                                                <div className="font-black text-slate-800">{asm.title}</div>
                                                                <div className="text-xs text-rose-500 font-black uppercase">Due: {asm.deadline}</div>
                                                            </div>
                                                        </div>
                                                        <button className="text-slate-300 hover:text-rose-500"><Trash2 className="h-5 w-5" /></button>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Catalog Area */}
                            <div className="lg:col-span-4">
                                <div className="sticky top-10 space-y-8">
                                    <h2 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-3">
                                        <BookOpen className="h-8 w-8 text-indigo-600" /> My Published Courses
                                    </h2>
                                    <div className="space-y-4">
                                        {courses.map(course => (
                                            <div
                                                key={course.id}
                                                onClick={() => handleEdit(course)}
                                                className={`p-6 rounded-[2rem] border transition-all cursor-pointer flex items-center gap-5 group ${editingId === course.id ? 'bg-indigo-600 border-indigo-600 shadow-2xl shadow-indigo-200' : 'bg-white border-slate-100 hover:border-indigo-200 shadow-sm'}`}
                                            >
                                                <div className="w-20 h-20 rounded-2xl overflow-hidden shrink-0 shadow-lg group-hover:scale-105 transition-transform">
                                                    <img src={course.image_url} className="w-full h-full object-cover" />
                                                </div>
                                                <div className="min-w-0">
                                                    <div className={`font-black uppercase tracking-tighter text-sm truncate ${editingId === course.id ? 'text-white' : 'text-slate-800'}`}>{course.title}</div>
                                                    <div className={`text-xs font-black mt-1 ${editingId === course.id ? 'text-indigo-200' : 'text-slate-400'}`}>৳{course.price} • {course.category_name}</div>
                                                    <div className={`mt-3 flex items-center gap-2 group-hover:translate-x-1 transition-transform ${editingId === course.id ? 'text-white' : 'text-indigo-600'}`}>
                                                        <span className="text-[10px] font-black uppercase tracking-widest">Edit Module</span>
                                                        <ArrowRight className="h-3 w-3" />
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Admin;
