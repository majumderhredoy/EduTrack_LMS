import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import api from '../../lib/api';
import {
    ArrowLeft, Save, Layout, Image as ImageIcon,
    DollarSign, Tag, Globe, Sliders, List, HelpCircle,
    ChevronRight, Info, Check, Eye
} from 'lucide-react';
import { Spinner, LoadingScreen } from '../../components/ui';
import toast from 'react-hot-toast';

const CATEGORIES = ['Web Development', 'Data Science', 'Design', 'Business', 'Language', 'Cybersecurity', 'Marketing', 'Photography', 'Music'];
const LEVELS = ['Beginner', 'Intermediate', 'Advanced', 'All Levels'];

const EditCourse = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        shortDescription: '',
        description: '',
        price: '',
        discountPrice: '',
        category: '',
        level: '',
        language: 'Bengali',
        thumbnail: null,
        thumbnailUrl: '',
        requirements: [''],
        whatYouLearn: [''],
        tags: [''],
        isPublished: false
    });

    useEffect(() => {
        const fetchCourse = async () => {
            try {
                const res = await api.get(`/courses/${id}`);
                const data = res.data;
                setFormData({
                    title: data.title || '',
                    shortDescription: data.shortDescription || '',
                    description: data.description || '',
                    price: data.price || '',
                    discountPrice: data.discountPrice || '',
                    category: data.category || '',
                    level: data.level || '',
                    language: data.language || 'Bengali',
                    thumbnail: null,
                    thumbnailUrl: data.thumbnail || '',
                    requirements: data.requirements?.length ? data.requirements : [''],
                    whatYouLearn: data.whatYouLearn?.length ? data.whatYouLearn : [''],
                    tags: data.tags?.length ? data.tags : [''],
                    isPublished: data.isPublished || false
                });
            } catch (err) {
                toast.error("Error loading course data");
                navigate('/instructor');
            } finally {
                setLoading(false);
            }
        };
        fetchCourse();
    }, [id, navigate]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    };

    const handleArrayChange = (field, index, value) => {
        const arr = [...formData[field]];
        arr[index] = value;
        setFormData(prev => ({ ...prev, [field]: arr }));
    };

    const addArrayItem = (field) => {
        setFormData(prev => ({ ...prev, [field]: [...prev[field], ''] }));
    };

    const removeArrayItem = (field, index) => {
        const arr = [...formData[field]];
        arr.splice(index, 1);
        setFormData(prev => ({ ...prev, [field]: arr }));
    };

    const handleFileChange = (e) => {
        setFormData(prev => ({ ...prev, thumbnail: e.target.files[0] }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);

        try {
            const data = new FormData();
            Object.keys(formData).forEach(key => {
                if (key === 'requirements' || key === 'whatYouLearn' || key === 'tags') {
                    data.append(key, JSON.stringify(formData[key].filter(i => i.trim() !== '')));
                } else if (key === 'thumbnail') {
                    if (formData[key]) data.append(key, formData[key]);
                } else {
                    data.append(key, formData[key]);
                }
            });

            await api.put(`/courses/${id}`, data, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            toast.success("Course settings updated!");
            navigate('/instructor');
        } catch (err) {
            toast.error(err.response?.data?.message || "Error updating course");
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <LoadingScreen message="Retrieving course data..." />;

    return (
        <div className="pt-24 pb-20 min-h-screen bg-slate-950">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Navigation */}
                <div className="flex justify-between items-center mb-8">
                    <button
                        onClick={() => navigate(-1)}
                        className="flex items-center gap-2 text-slate-400 hover:text-white transition-all font-bold text-sm"
                    >
                        <ArrowLeft className="h-4 w-4" /> Back to Dashboard
                    </button>
                    <Link to={`/courses/${id}`} className="px-4 py-2 bg-slate-900 text-slate-300 rounded-xl text-xs font-bold hover:bg-slate-800 border border-slate-700 flex items-center gap-2">
                        <Eye className="h-3.5 w-3.5" /> View Public Page
                    </Link>
                </div>

                <div className="mb-10">
                    <h1 className="text-3xl font-black text-white mb-2">Edit Course <span className="gradient-text">Settings</span></h1>
                    <p className="text-slate-400">Update your course landing page and metadata.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8">
                    {/* Published Status Toggle */}
                    <div className={`card p-6 border-2 transition-all ${formData.isPublished ? 'border-emerald-500/20 bg-emerald-500/5' : 'border-amber-500/20 bg-amber-500/5'}`}>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${formData.isPublished ? 'bg-emerald-500/20 text-emerald-500' : 'bg-amber-500/20 text-amber-500'}`}>
                                    <Globe className="h-6 w-6" />
                                </div>
                                <div>
                                    <p className="text-white font-bold">Visibility Status</p>
                                    <p className="text-xs text-slate-400">Current: {formData.isPublished ? 'Live on Storefront' : 'Draft / Hidden'}</p>
                                </div>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input
                                    type="checkbox"
                                    name="isPublished"
                                    checked={formData.isPublished}
                                    onChange={handleChange}
                                    className="sr-only peer"
                                />
                                <div className="w-14 h-7 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-emerald-500"></div>
                            </label>
                        </div>
                    </div>

                    {/* Form Content - Same as Create but with Initial Data */}
                    <div className="card p-8">
                        <h2 className="text-xl font-bold text-white mb-8 flex items-center gap-2">
                            <Info className="h-5 w-5 text-emerald-500" />
                            Course Foundation
                        </h2>

                        <div className="space-y-6">
                            <div>
                                <label className="label">Course Title</label>
                                <input
                                    type="text"
                                    name="title"
                                    required
                                    className="input"
                                    value={formData.title}
                                    onChange={handleChange}
                                />
                            </div>

                            <div>
                                <label className="label">Short Subtitle</label>
                                <input
                                    type="text"
                                    name="shortDescription"
                                    className="input"
                                    value={formData.shortDescription}
                                    onChange={handleChange}
                                />
                            </div>

                            <div>
                                <label className="label">Full Description</label>
                                <textarea
                                    name="description"
                                    required
                                    rows={6}
                                    className="input resize-none"
                                    value={formData.description}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                                <div>
                                    <label className="label font-bold text-slate-400">Category</label>
                                    <select name="category" className="input" value={formData.category} onChange={handleChange}>
                                        {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label className="label font-bold text-slate-400">Level</label>
                                    <select name="level" className="input" value={formData.level} onChange={handleChange}>
                                        {LEVELS.map(l => <option key={l} value={l}>{l}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label className="label font-bold text-slate-400">Price (BDT)</label>
                                    <input
                                        type="number"
                                        name="price"
                                        required
                                        className="input"
                                        value={formData.price}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div>
                                    <label className="label font-bold text-slate-400">Discount Price</label>
                                    <input
                                        type="number"
                                        name="discountPrice"
                                        className="input border-emerald-500/20"
                                        value={formData.discountPrice}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="card p-8">
                        <h2 className="text-xl font-bold text-white mb-8 flex items-center gap-2">
                            <ImageIcon className="h-5 w-5 text-blue-500" />
                            Course Visuals
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                            <div className="space-y-4">
                                <label className="label">Update Thumbnail</label>
                                {formData.thumbnailUrl && !formData.thumbnail && (
                                    <div className="mb-4 aspect-video rounded-xl overflow-hidden border border-slate-700">
                                        <img src={formData.thumbnailUrl} className="w-full h-full object-cover" alt="current" />
                                    </div>
                                )}
                                <div className="relative border-2 border-dashed border-slate-700 rounded-2xl p-8 hover:border-emerald-500/50 transition-all text-center bg-slate-900/50">
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleFileChange}
                                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                    />
                                    <p className="text-sm font-bold text-white">
                                        {formData.thumbnail ? formData.thumbnail.name : 'Replace current image'}
                                    </p>
                                </div>
                            </div>

                            <div className="space-y-6">
                                <div>
                                    <label className="label flex justify-between items-center text-xs font-black uppercase text-slate-500">
                                        Goals
                                        <button type="button" onClick={() => addArrayItem('whatYouLearn')} className="text-emerald-500 hover:text-emerald-400">+ Add</button>
                                    </label>
                                    <div className="space-y-2">
                                        {formData.whatYouLearn.map((item, i) => (
                                            <div key={i} className="flex gap-2">
                                                <input
                                                    type="text"
                                                    className="input flex-1 py-1.5 text-sm"
                                                    value={item}
                                                    onChange={(e) => handleArrayChange('whatYouLearn', i, e.target.value)}
                                                />
                                                <button type="button" onClick={() => removeArrayItem('whatYouLearn', i)} className="text-red-500">×</button>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <label className="label flex justify-between items-center text-xs font-black uppercase text-slate-500">
                                        Requirements
                                        <button type="button" onClick={() => addArrayItem('requirements')} className="text-blue-500 hover:text-blue-400">+ Add</button>
                                    </label>
                                    <div className="space-y-2">
                                        {formData.requirements.map((item, i) => (
                                            <div key={i} className="flex gap-2">
                                                <input
                                                    type="text"
                                                    className="input flex-1 py-1.5 text-sm border-blue-500/10"
                                                    value={item}
                                                    onChange={(e) => handleArrayChange('requirements', i, e.target.value)}
                                                />
                                                <button type="button" onClick={() => removeArrayItem('requirements', i)} className="text-red-500">×</button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-end gap-4">
                        <button type="button" onClick={() => navigate(-1)} className="btn-secondary px-8">Cancel</button>
                        <button type="submit" disabled={saving} className="btn-primary px-10 flex items-center gap-2">
                            {saving ? <Spinner size="sm" /> : (
                                <>
                                    Save Changes <Save className="h-5 w-5" />
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EditCourse;
