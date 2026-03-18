import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import {
    Star, Clock, Video, Users, PlayCircle, Trophy,
    Award, CheckCircle, ChevronRight, Globe,
    Calendar, FileText, Share2, Heart, Play, ShoppingCart,
    Lock, CheckSquare, X
} from 'lucide-react';

const API_URL = 'http://localhost/EduTrack%20LMS/backend/api.php';

const CourseDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [course, setCourse] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeVideo, setActiveVideo] = useState(null);
    const [user, setUser] = useState(null);
    const [isEnrolled, setIsEnrolled] = useState(false);
    const [cartCount, setCartCount] = useState(0);

    const [selectedCourseQuizzes, setSelectedCourseQuizzes] = useState([]);
    const [selectedCourseAssignments, setSelectedCourseAssignments] = useState([]);

    // Live Interaction states
    const [activeQuiz, setActiveQuiz] = useState(null);
    const [activeAssignment, setActiveAssignment] = useState(null);
    const [quizAnswers, setQuizAnswers] = useState({});
    const [quizSubmitted, setQuizSubmitted] = useState(false);
    const [quizScore, setQuizScore] = useState(0);

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) setUser(JSON.parse(storedUser));

        fetchCourse();
    }, [id]);

    useEffect(() => {
        if (user && course) {
            checkEnrollment();
        }
    }, [user, course]);

    const fetchCourse = async () => {
        try {
            const res = await axios.get(`${API_URL}?action=getCourseDetails&id=${id}`);
            const data = res.data;
            setCourse(data);
            setSelectedCourseQuizzes(data.quizzes || []);
            setSelectedCourseAssignments(data.assignments || []);
            if (data.videos && data.videos.length > 0) {
                setActiveVideo(data.videos[0]);
            }
            setLoading(false);
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    };

    const checkEnrollment = async () => {
        try {
            const res = await axios.get(`${API_URL}?action=getEnrollments&user_id=${user.id}`);
            const enrolled = res.data.some(e => e.course_id == id);
            setIsEnrolled(enrolled);
        } catch (err) {
            console.error(err);
        }
    };

    const handleEnroll = async () => {
        if (!user) {
            navigate('/login');
            return;
        }
        try {
            const res = await axios.post(`${API_URL}?action=enroll`, {
                user_id: user.id,
                course_id: id,
                payment_status: 'paid',
                transaction_id: 'DIRECT-' + Math.random().toString(36).substr(2, 9).toUpperCase(),
                amount: course.price
            });
            if (res.data.status === 'success') {
                setIsEnrolled(true);
                alert("Successfully enrolled in the course!");
                window.dispatchEvent(new Event('cartUpdate'));
            }
        } catch (err) {
            console.error(err);
        }
    };

    const handleAddToCart = async () => {
        if (!user) {
            navigate('/login');
            return;
        }
        try {
            const res = await axios.post(`${API_URL}?action=addToCart`, {
                user_id: user.id,
                course_id: id
            });
            if (res.data.status === 'success') {
                alert("Course added to cart!");
                window.dispatchEvent(new Event('cartUpdate'));
            }
        } catch (err) {
            console.error(err);
        }
    };

    const handleStartQuiz = (quiz) => {
        setActiveQuiz(quiz);
        setQuizAnswers({});
        setQuizSubmitted(false);
        setQuizScore(0);
    };

    const handleSubmitQuiz = () => {
        let score = 0;
        activeQuiz.questions.forEach((q, idx) => {
            if (quizAnswers[idx] === q.correct) {
                score++;
            }
        });
        setQuizScore(score);
        setQuizSubmitted(true);
    };

    const handleViewAssignment = (asm) => {
        setActiveAssignment(asm);
    };

    if (loading) return <div className="flex justify-center items-center h-screen bg-white"><div className="animate-spin rounded-full h-12 w-12 border-t-4 border-emerald-600"></div></div>;

    if (!course) {
        return <div className="p-20 text-center">Course not found</div>;
    }

    return (
        <div className="bg-white min-h-screen pb-20">
            {/* Header / Hero Section */}
            <section className="bg-slate-900 text-white pt-32 pb-20 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-1/3 h-full bg-emerald-600/10 skew-x-12 translate-x-1/2"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col lg:flex-row gap-12">
                        <div className="lg:w-2/3">
                            <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm mb-6">
                                <Link to="/" className="hover:text-emerald-300 transition-colors">Courses</Link>
                                <ChevronRight className="h-4 w-4 text-slate-600" />
                                <span className="text-slate-400">{course.category_name}</span>
                            </div>

                            <h1 className="text-3xl md:text-5xl font-black mb-6 leading-tight">
                                {course.title}
                            </h1>

                            <p className="text-lg text-slate-300 mb-8 leading-relaxed max-w-3xl">
                                {course.description || "Master the skills needed to succeed in this industry with our comprehensive, expert-led course designed for all levels."}
                            </p>

                            <div className="flex flex-wrap items-center gap-6 mb-8">
                                <div className="flex items-center gap-2">
                                    <span className="text-yellow-400 font-black text-xl">{parseFloat(course.rating).toFixed(1)}</span>
                                    <div className="flex">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} className={`h-5 w-5 ${i < Math.floor(course.rating) ? 'text-yellow-400 fill-current' : 'text-slate-600'}`} />
                                        ))}
                                    </div>
                                    <span className="text-slate-400 font-medium">({parseInt(course.reviews).toLocaleString()} reviews)</span>
                                </div>
                                <div className="text-slate-300 font-medium">
                                    Created by <span className="text-indigo-400 underline cursor-pointer">{course.instructor}</span>
                                </div>
                            </div>
                        </div>

                        {/* Purchase Card (Desktop) */}
                        <div className="lg:w-1/3 relative">
                            <div className="lg:absolute lg:top-0 lg:right-0 w-full bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden text-slate-800 lg:-mb-64 z-20">
                                <div className="aspect-video relative group cursor-pointer" onClick={() => setActiveVideo(course.videos[0])}>
                                    <img src={course.image_url} alt={course.title} className="w-full h-full object-cover" />
                                    <div className="absolute inset-0 bg-slate-900/40 flex items-center justify-center opacity-100 group-hover:bg-slate-900/20 transition-all">
                                        <div className="bg-white/90 p-4 rounded-full shadow-xl">
                                            <Play className="h-8 w-8 text-slate-900 fill-current" />
                                        </div>
                                    </div>
                                </div>

                                <div className="p-8">
                                    <div className="flex items-center gap-2 mb-2">
                                        <span className="text-4xl font-black text-slate-800 tracking-tighter">৳ {parseInt(course.price).toLocaleString()}</span>
                                        <span className="text-slate-400 line-through font-bold text-lg">৳ {parseInt(course.price * 1.5).toLocaleString()}</span>
                                    </div>
                                    <div className="space-y-4 mb-8">
                                        {isEnrolled ? (
                                            <button onClick={() => window.scrollTo({ top: 800, behavior: 'smooth' })} className="w-full py-4 bg-emerald-600 text-white font-black text-lg rounded-xl shadow-lg border-b-4 border-emerald-800">
                                                Course Enrolled ✓
                                            </button>
                                        ) : (
                                            <>
                                                <button
                                                    onClick={handleEnroll}
                                                    className="w-full py-4 bg-orange-500 text-white rounded-2xl font-black text-xl hover:bg-orange-600 transition-all shadow-xl shadow-orange-100 mb-4"
                                                >
                                                    Buy Now
                                                </button>
                                                <button
                                                    onClick={handleAddToCart}
                                                    className="w-full py-4 border-2 border-slate-200 text-slate-800 rounded-2xl font-black hover:bg-slate-50 transition-all"
                                                >
                                                    Add to Cart
                                                </button>
                                            </>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Video Content Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
                {activeVideo && (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                        <div className="lg:col-span-2">
                            <h2 className="text-3xl font-black text-slate-800 mb-8 flex items-center gap-3">
                                <Video className="h-8 w-8 text-emerald-600" /> Course Content
                            </h2>
                            <div className="rounded-3xl overflow-hidden shadow-2xl bg-black aspect-video mb-8 border-4 border-slate-900 relative">
                                {isEnrolled ? (
                                    activeVideo.video_url.includes('youtube.com') || activeVideo.video_url.includes('youtu.be') ? (
                                        <iframe
                                            className="w-full h-full"
                                            src={activeVideo.video_url.replace('watch?v=', 'embed/')}
                                            title={activeVideo.title}
                                            frameBorder="0"
                                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                            allowFullScreen
                                        ></iframe>
                                    ) : (
                                        <video
                                            key={activeVideo.video_url}
                                            controls
                                            className="w-full h-full"
                                            controlsList="nodownload"
                                        >
                                            <source src={activeVideo.video_url} type="video/mp4" />
                                            Your browser does not support the video tag.
                                        </video>
                                    )
                                ) : (
                                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/90 text-white p-8 text-center">
                                        <Lock className="h-16 w-16 text-orange-400 mb-6" />
                                        <h3 className="text-2xl font-black mb-2">Content Locked</h3>
                                        <p className="text-slate-400 font-medium mb-8 max-w-sm">This video lecture is restricted to enrolled students. Enroll now to start learning!</p>
                                        <button onClick={handleEnroll} className="px-8 py-3 bg-orange-500 rounded-xl font-black hover:bg-orange-600 transition-all">Enroll Now</button>
                                    </div>
                                )}
                            </div>
                            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 mb-12">
                                <h3 className="font-black text-slate-800 text-xl mb-2">{activeVideo.title}</h3>
                                <p className="text-slate-500 font-medium">Lesson {course.videos.indexOf(activeVideo) + 1} of {course.videos.length}</p>
                            </div>

                            {/* New Sections: Quizzes & Assignments */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
                                <div className="space-y-6">
                                    <h3 className="text-2xl font-black text-slate-800 flex items-center gap-3">
                                        <CheckSquare className="h-7 w-7 text-emerald-600" /> Online Quizzes
                                    </h3>
                                    {selectedCourseQuizzes.length > 0 ? (
                                        <div className="space-y-3">
                                            {selectedCourseQuizzes.map(quiz => (
                                                <div key={quiz.id} className="p-5 bg-white border border-slate-200 rounded-2xl flex items-center justify-between hover:shadow-md transition-shadow group">
                                                    <div>
                                                        <div className="font-bold text-slate-700">{quiz.title}</div>
                                                        <div className="flex items-center gap-2 mt-1">
                                                            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
                                                            <span className="text-[10px] text-emerald-600 font-black uppercase tracking-widest">Live Session </span>
                                                        </div>
                                                    </div>
                                                    <button
                                                        disabled={!isEnrolled}
                                                        onClick={() => handleStartQuiz(quiz)}
                                                        className={`px-4 py-2 rounded-lg text-xs font-black uppercase tracking-widest transition-all ${isEnrolled ? 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-lg shadow-emerald-100' : 'bg-slate-100 text-slate-400 cursor-not-allowed'}`}
                                                    >
                                                        {isEnrolled ? 'Start Exam' : 'Locked'}
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="text-slate-400 font-medium italic">No quizzes available for this course.</div>
                                    )}
                                </div>

                                <div className="space-y-6">
                                    <h3 className="text-2xl font-black text-slate-800 flex items-center gap-3">
                                        <FileText className="h-7 w-7 text-rose-500" /> Assignments
                                    </h3>
                                    {selectedCourseAssignments.length > 0 ? (
                                        <div className="space-y-3">
                                            {selectedCourseAssignments.map(asm => (
                                                <div key={asm.id} className="p-5 bg-white border border-slate-200 rounded-2xl flex items-center justify-between hover:shadow-md transition-shadow">
                                                    <div>
                                                        <div className="font-bold text-slate-700">{asm.title}</div>
                                                        <div className="text-[10px] text-rose-500 font-black uppercase tracking-widest mt-1">Due: {asm.deadline}</div>
                                                    </div>
                                                    <button
                                                        disabled={!isEnrolled}
                                                        onClick={() => handleViewAssignment(asm)}
                                                        className={`px-4 py-2 rounded-lg text-xs font-black uppercase tracking-widest ${isEnrolled ? 'bg-rose-50 text-rose-600 hover:bg-rose-100' : 'bg-slate-100 text-slate-400 cursor-not-allowed'}`}
                                                    >
                                                        {isEnrolled ? 'View' : 'Locked'}
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="text-slate-400 font-medium italic">No assignments posted yet.</div>
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-1">
                            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden sticky top-24">
                                <div className="p-6 bg-slate-900 text-white">
                                    <h3 className="font-black text-lg">Curriculum</h3>
                                    <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">{course.videos.length} Lectures</p>
                                </div>
                                <div className="max-h-[700px] overflow-y-auto">
                                    {/* Handle Unsectioned Content First */}
                                    {course.videos.filter(v => !v.section_id).length > 0 && (
                                        <div className="p-4 border-b border-slate-100 bg-slate-50">
                                            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Introduction & Basics</p>
                                        </div>
                                    )}
                                    {course.videos.filter(v => !v.section_id).map((video) => (
                                        <button
                                            key={video.id}
                                            onClick={() => setActiveVideo(video)}
                                            className={`w-full p-4 border-b border-slate-50 flex items-center gap-4 transition-all ${activeVideo.id === video.id ? 'bg-emerald-600 text-white shadow-inner' : 'hover:bg-emerald-50 text-slate-600'}`}
                                        >
                                            <PlayCircle className={`h-5 w-5 ${activeVideo.id === video.id ? 'text-white' : 'text-emerald-600'}`} />
                                            <div className="flex-1 text-left">
                                                <div className={`text-sm font-bold leading-tight line-clamp-2 ${activeVideo.id === video.id ? 'text-white' : 'text-slate-800'}`}>{video.title}</div>
                                                <div className={`text-[10px] font-black uppercase tracking-widest mt-1 ${activeVideo.id === video.id ? 'text-emerald-100' : 'text-slate-400'}`}>{video.duration || '5:00'}</div>
                                            </div>
                                        </button>
                                    ))}

                                    {/* Handle Sections */}
                                    {(course.sections || []).map((sec, secIdx) => (
                                        <div key={sec.id}>
                                            <div className="p-4 border-b border-slate-100 bg-emerald-50/50">
                                                <p className="text-[10px] font-black uppercase tracking-widest text-emerald-800 flex items-center gap-2">
                                                    <span className="w-5 h-5 bg-emerald-600 text-white rounded-full flex items-center justify-center text-[8px]">{secIdx + 1}</span>
                                                    Section: {sec.title}
                                                </p>
                                            </div>

                                            {/* Videos in Section */}
                                            {course.videos.filter(v => v.section_id == sec.id).map(video => (
                                                <button
                                                    key={video.id}
                                                    onClick={() => setActiveVideo(video)}
                                                    className={`w-full p-4 border-b border-slate-50 flex items-center gap-4 transition-all ${activeVideo.id === video.id ? 'bg-emerald-600 text-white shadow-inner' : 'hover:bg-emerald-50 text-slate-600'}`}
                                                >
                                                    <PlayCircle className={`h-5 w-5 ${activeVideo.id === video.id ? 'text-white' : 'text-emerald-600'}`} />
                                                    <div className="flex-1 text-left">
                                                        <div className={`text-sm font-bold leading-tight line-clamp-2 ${activeVideo.id === video.id ? 'text-white' : 'text-slate-800'}`}>{video.title}</div>
                                                        <div className={`text-[10px] font-black uppercase tracking-widest mt-1 ${activeVideo.id === video.id ? 'text-emerald-100' : 'text-slate-400'}`}>{video.duration || '5:00'}</div>
                                                    </div>
                                                </button>
                                            ))}

                                            {/* Quizzes in Section */}
                                            {selectedCourseQuizzes.filter(q => q.section_id == sec.id).map(quiz => (
                                                <button
                                                    key={quiz.id}
                                                    onClick={() => isEnrolled && handleStartQuiz(quiz)}
                                                    className={`w-full p-4 border-b border-slate-50 flex items-center gap-4 transition-all ${!isEnrolled ? 'opacity-50 grayscale' : 'hover:bg-amber-50'} text-slate-600`}
                                                >
                                                    <CheckSquare className="h-5 w-5 text-amber-500" />
                                                    <div className="flex-1 text-left">
                                                        <div className="text-sm font-bold leading-tight text-slate-800">Exam: {quiz.title}</div>
                                                        <div className="text-[10px] font-black uppercase tracking-widest mt-1 text-amber-600">Locked Lesson Exam</div>
                                                    </div>
                                                </button>
                                            ))}

                                            {/* Assignments in Section */}
                                            {selectedCourseAssignments.filter(a => a.section_id == sec.id).map(asm => (
                                                <button
                                                    key={asm.id}
                                                    onClick={() => isEnrolled && handleViewAssignment(asm)}
                                                    className={`w-full p-4 border-b border-slate-50 flex items-center gap-4 transition-all ${!isEnrolled ? 'opacity-50 grayscale' : 'hover:bg-rose-50'} text-slate-600`}
                                                >
                                                    <FileText className="h-5 w-5 text-rose-500" />
                                                    <div className="flex-1 text-left">
                                                        <div className="text-sm font-bold leading-tight text-slate-800">Homework: {asm.title}</div>
                                                        <div className="text-[10px] font-black uppercase tracking-widest mt-1 text-rose-500">Submission Task</div>
                                                    </div>
                                                </button>
                                            ))}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Instructor Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 border-t border-slate-100 mt-20">
                <div className="max-w-4xl">
                    <h2 className="text-3xl font-black text-slate-800 mb-10">Meet your Instructor</h2>
                    <div className="flex flex-col md:flex-row gap-8 items-start">
                        <div className="w-40 h-40 rounded-3xl overflow-hidden shrink-0 shadow-xl border-4 border-slate-50">
                            <img src={`https://ui-avatars.com/api/?name=${course.instructor}&background=6366f1&color=fff&size=200`} alt={course.instructor} className="w-full h-full object-cover" />
                        </div>
                        <div>
                            <h3 className="text-2xl font-black text-slate-900 mb-1">{course.instructor}</h3>
                            <p className="text-emerald-600 font-bold mb-6">Expert Educator & Industry Lead</p>
                            <p className="text-slate-600 leading-relaxed text-lg font-medium">
                                {course.instructor_bio || "Dedicated professional instructor with a passion for teaching complex concepts in an easy-to-understand way. Helping thousands of students achieve their career goals."}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Quiz Modal */}
            {activeQuiz && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/90 backdrop-blur-sm">
                    <div className="bg-white rounded-[2.5rem] w-full max-w-2xl overflow-hidden shadow-2xl">
                        <div className="bg-emerald-600 p-8 text-white flex justify-between items-center">
                            <div>
                                <h3 className="text-2xl font-black">{activeQuiz.title}</h3>
                                <p className="text-emerald-100 font-bold text-sm uppercase tracking-widest">Live Examination Session</p>
                            </div>
                            <button onClick={() => setActiveQuiz(null)} className="p-2 hover:bg-white/10 rounded-full transition-colors"><X className="h-6 w-6" /></button>
                        </div>
                        <div className="p-8 max-h-[70vh] overflow-y-auto">
                            {!quizSubmitted ? (
                                <div className="space-y-8">
                                    {activeQuiz.questions.map((q, qIdx) => (
                                        <div key={qIdx} className="space-y-4">
                                            <p className="font-black text-slate-800 text-lg">{qIdx + 1}. {q.question}</p>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                                {q.options.filter(o => o).map((opt, optIdx) => (
                                                    <button
                                                        key={optIdx}
                                                        onClick={() => setQuizAnswers({ ...quizAnswers, [qIdx]: optIdx })}
                                                        className={`p-4 rounded-2xl border-2 text-left font-bold transition-all ${quizAnswers[qIdx] === optIdx ? 'border-emerald-600 bg-emerald-50 text-emerald-800' : 'border-slate-100 hover:border-slate-200 text-slate-600'}`}
                                                    >
                                                        {opt}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                    <button onClick={handleSubmitQuiz} className="w-full py-5 bg-emerald-600 text-white font-black text-xl rounded-2xl hover:bg-emerald-700 transition-all">Submit Answers</button>
                                </div>
                            ) : (
                                <div className="py-12 text-center space-y-6">
                                    <div className="w-24 h-24 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                                        <Trophy className="h-12 w-12" />
                                    </div>
                                    <div>
                                        <h4 className="text-4xl font-black text-slate-900">Score: {quizScore} / {activeQuiz.questions.length}</h4>
                                        <p className="text-slate-500 font-bold mt-2 uppercase tracking-widest">Examination Completed Successfully</p>
                                    </div>
                                    <button onClick={() => setActiveQuiz(null)} className="px-10 py-4 bg-slate-900 text-white font-black rounded-2xl hover:bg-slate-800 transition-all">Close Result</button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Assignment Modal */}
            {activeAssignment && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/90 backdrop-blur-sm">
                    <div className="bg-white rounded-[2.5rem] w-full max-w-2xl overflow-hidden shadow-2xl">
                        <div className="bg-rose-500 p-8 text-white flex justify-between items-center">
                            <div>
                                <h3 className="text-2xl font-black">{activeAssignment.title}</h3>
                                <div className="flex items-center gap-2 text-rose-100 font-bold text-sm uppercase tracking-widest mt-1">
                                    <Calendar className="h-4 w-4" /> Due: {activeAssignment.deadline}
                                </div>
                            </div>
                            <button onClick={() => setActiveAssignment(null)} className="p-2 hover:bg-white/10 rounded-full transition-colors"><X className="h-6 w-6" /></button>
                        </div>
                        <div className="p-10 space-y-8">
                            <div>
                                <h4 className="font-black text-slate-800 mb-4 uppercase text-xs tracking-widest">Instructions</h4>
                                <div className="text-slate-600 leading-relaxed font-medium bg-slate-50 p-6 rounded-2xl border border-slate-100">
                                    {activeAssignment.description}
                                </div>
                            </div>
                            <div className="p-8 border-4 border-dashed border-slate-100 rounded-[2rem] text-center">
                                <FileText className="h-12 w-12 text-slate-200 mx-auto mb-4" />
                                <p className="text-slate-400 font-bold">Upload your solution (PDF, ZIP, DOCX)</p>
                                <button className="mt-4 px-8 py-3 bg-rose-500 text-white font-black rounded-xl hover:bg-rose-600 transition-all">Select File</button>
                            </div>
                            <button onClick={() => setActiveAssignment(null)} className="w-full py-5 border-2 border-slate-200 text-slate-800 font-black text-lg rounded-2xl hover:bg-slate-50 transition-all">Submit Late/Update</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CourseDetails;
