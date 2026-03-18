import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../lib/api';
import {
    ArrowLeft, Save, Layout, Image as ImageIcon,
    DollarSign, Tag, Globe, Sliders, List, HelpCircle,
    ChevronRight, Info, Check
} from 'lucide-react';
import { Spinner } from '../../components/ui';
import toast from 'react-hot-toast';

const CATEGORIES = ['Web Development', 'Data Science', 'Design', 'Business', 'Language', 'Cybersecurity', 'Marketing', 'Photography', 'Music'];
const LEVELS = ['Beginner', 'Intermediate', 'Advanced', 'All Levels'];

const CreateCourse = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        shortDescription: '',
        description: '',
        price: '',
        discountPrice: '',
        category: 'Web Development',
        level: 'Beginner',
        language: 'Bengali',
        thumbnail: null,
        thumbnailUrl: '',
        requirements: [''],
        whatYouLearn: [''],
        tags: ['']
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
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
        setLoading(true);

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

            const res = await api.post('/courses', data, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            toast.success("Course created! Now let's add some lessons.");
            navigate(`/instructor/courses/${res.data._id}/lessons`);
        } catch (err) {
            toast.error(err.response?.data?.message || "Error creating course");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="pt-24 pb-20 min-h-screen bg-slate-50">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Navigation */}
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition-all mb-8 font-bold text-sm"
                >
                    <ArrowLeft className="h-4 w-4" /> Back to Workspace
                </button>

                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
                    <div>
                        <h1 className="text-4xl font-black text-slate-900 mb-2 tracking-tight">Create New <span className="text-indigo-600">Course</span></h1>
                        <p className="text-slate-500 font-medium">Fill in the details to publish your expertise.</p>
                    </div>
                    <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-2xl shadow-sm border border-slate-100">
                        <div className="flex -space-x-1">
                            {[1, 2, 3].map(s => (
                                <div key={s} className={`w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-[10px] font-black ${s === 1 ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200' : 'bg-slate-100 text-slate-400'}`}>
                                    {s}
                                </div>
                            ))}
                        </div>
                        <span className="text-xs font-black text-slate-400 uppercase tracking-widest pl-2">Step 1 of 3</span>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8">
                    {/* Basic Info */}
                    <div className="bg-white rounded-[2rem] p-8 md:p-10 shadow-xl shadow-slate-200/40 border border-slate-100 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50 rounded-full blur-[80px] -mr-32 -mt-32 opacity-60"></div>
                        <h2 className="text-2xl font-black text-slate-900 mb-8 flex items-center gap-3 relative z-10">
                            <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center">
                                <Info className="h-5 w-5 text-indigo-600" />
                            </div>
                            Course Foundation
                        </h2>

                        <div className="space-y-8 relative z-10">
                            <div>
                                <label className="text-xs font-black text-slate-500 uppercase tracking-widest mb-2 block">Course Title <span className="text-rose-500">*</span></label>
                                <input
                                    type="text"
                                    name="title"
                                    required
                                    className="w-full px-5 py-4 bg-slate-50 border-2 border-transparent focus:border-indigo-600 focus:bg-white rounded-2xl text-slate-900 font-bold placeholder:text-slate-300 transition-all duration-300 outline-none"
                                    value={formData.title}
                                    onChange={handleChange}
                                />
                                <p className="mt-2 text-[11px] text-slate-400 font-bold">Clear, punchy titles perform better. Max 100 characters.</p>
                            </div>

                            <div>
                                <label className="text-xs font-black text-slate-500 uppercase tracking-widest mb-2 block">Short Subtitle / Catchphrase</label>
                                <input
                                    type="text"
                                    name="shortDescription"
                                    className="w-full px-5 py-4 bg-slate-50 border-2 border-transparent focus:border-indigo-600 focus:bg-white rounded-2xl text-slate-900 font-bold placeholder:text-slate-300 transition-all duration-300 outline-none"
                                    value={formData.shortDescription}
                                    onChange={handleChange}
                                />
                            </div>

                            <div>
                                <label className="text-xs font-black text-slate-500 uppercase tracking-widest mb-2 block">Full Description <span className="text-rose-500">*</span></label>
                                <textarea
                                    name="description"
                                    required
                                    rows={6}
                                    className="w-full px-5 py-4 bg-slate-50 border-2 border-transparent focus:border-indigo-600 focus:bg-white rounded-2xl text-slate-900 font-bold placeholder:text-slate-300 transition-all duration-300 outline-none resize-none"
                                    value={formData.description}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                                <div>
                                    <label className="text-xs font-black text-slate-500 uppercase tracking-widest mb-2 block">Category</label>
                                    <select name="category" className="w-full px-5 py-4 bg-slate-50 border-2 border-transparent focus:border-indigo-600 focus:bg-white rounded-2xl text-slate-900 font-bold transition-all duration-300 outline-none" value={formData.category} onChange={handleChange}>
                                        {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label className="text-xs font-black text-slate-500 uppercase tracking-widest mb-2 block">Level</label>
                                    <select name="level" className="w-full px-5 py-4 bg-slate-50 border-2 border-transparent focus:border-indigo-600 focus:bg-white rounded-2xl text-slate-900 font-bold transition-all duration-300 outline-none" value={formData.level} onChange={handleChange}>
                                        {LEVELS.map(l => <option key={l} value={l}>{l}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label className="text-xs font-black text-slate-500 uppercase tracking-widest mb-2 block">Base Price (BDT)</label>
                                    <div className="relative">
                                        <DollarSign className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                                        <input
                                            type="number"
                                            name="price"
                                            required
                                            min="0"
                                            className="w-full pl-12 pr-5 py-4 bg-slate-50 border-2 border-transparent focus:border-indigo-600 focus:bg-white rounded-2xl text-slate-900 font-bold placeholder:text-slate-300 transition-all duration-300 outline-none"
                                            value={formData.price}
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="text-xs font-black text-slate-500 uppercase tracking-widest mb-2 block">Discounted (Optional)</label>
                                    <div className="relative">
                                        <DollarSign className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-indigo-400" />
                                        <input
                                            type="number"
                                            name="discountPrice"
                                            min="0"
                                            className="w-full pl-12 pr-5 py-4 bg-indigo-50/30 border-2 border-indigo-100 focus:border-indigo-600 focus:bg-white rounded-2xl text-indigo-900 font-bold placeholder:text-indigo-300 transition-all duration-300 outline-none"
                                            value={formData.discountPrice}
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Media & Details */}
                    <div className="bg-white rounded-[2rem] p-8 md:p-10 shadow-xl shadow-slate-200/40 border border-slate-100 relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-64 h-64 bg-blue-50/50 rounded-full blur-[80px] -ml-32 -mt-32 opacity-60"></div>
                        <h2 className="text-2xl font-black text-slate-900 mb-8 flex items-center gap-3 relative z-10">
                            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                                <ImageIcon className="h-5 w-5 text-blue-600" />
                            </div>
                            Course Visuals
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 relative z-10">
                            <div className="space-y-6">
                                <div>
                                    <label className="text-xs font-black text-slate-500 uppercase tracking-widest mb-2 block">Upload Thumbnail <span className="text-rose-500">*</span></label>
                                    <div className="relative border-2 border-dashed border-indigo-100 rounded-[2rem] p-10 hover:border-indigo-400 transition-all text-center group bg-slate-50 hover:bg-indigo-50/50">
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={handleFileChange}
                                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                        />
                                        <div className="space-y-4">
                                            <div className="w-16 h-16 bg-white shadow-md shadow-slate-200/50 rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                                                <ImageIcon className="h-8 w-8 text-indigo-400 group-hover:text-indigo-600" />
                                            </div>
                                            <div>
                                                <p className="text-base font-black text-slate-900">
                                                    {formData.thumbnail ? formData.thumbnail.name : 'Click to upload image'}
                                                </p>
                                                <p className="text-xs text-slate-500 font-bold mt-1">SVG, PNG, JPG or WebP (16:9)</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Or Use Image URL</p>
                                    <input
                                        type="text"
                                        name="thumbnailUrl"
                                        className="w-full px-5 py-4 bg-slate-50 border-2 border-transparent focus:border-indigo-600 focus:bg-white rounded-2xl text-slate-900 font-bold placeholder:text-slate-300 transition-all duration-300 outline-none text-sm"
                                        value={formData.thumbnailUrl}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>

                            <div className="space-y-8">
                                <div>
                                    <label className="flex justify-between items-center mb-3">
                                        <span className="text-xs font-black text-slate-500 uppercase tracking-widest">What students will learn</span>
                                        <button type="button" onClick={() => addArrayItem('whatYouLearn')} className="text-indigo-600 text-[10px] font-black uppercase hover:text-indigo-800 bg-indigo-50 px-3 py-1.5 rounded-lg transition-colors shadow-sm">+ Add Goal</button>
                                    </label>
                                    <div className="space-y-3">
                                        {formData.whatYouLearn.map((item, i) => (
                                            <div key={i} className="flex gap-3">
                                                <input
                                                    type="text"
                                                    className="flex-1 px-5 py-3 bg-slate-50 border-2 border-transparent focus:border-indigo-600 focus:bg-white rounded-xl text-slate-900 font-bold placeholder:text-slate-300 transition-all duration-300 outline-none text-sm"
                                                    value={item}
                                                    onChange={(e) => handleArrayChange('whatYouLearn', i, e.target.value)}
                                                />
                                                {formData.whatYouLearn.length > 1 && (
                                                    <button type="button" onClick={() => removeArrayItem('whatYouLearn', i)} className="w-12 flex items-center justify-center text-rose-500 hover:bg-rose-50 hover:text-rose-600 rounded-xl transition-colors font-bold text-xl">×</button>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <label className="flex justify-between items-center mb-3">
                                        <span className="text-xs font-black text-slate-500 uppercase tracking-widest">Requirements</span>
                                        <button type="button" onClick={() => addArrayItem('requirements')} className="text-blue-600 text-[10px] font-black uppercase hover:text-blue-800 bg-blue-50 px-3 py-1.5 rounded-lg transition-colors shadow-sm">+ Add Requirement</button>
                                    </label>
                                    <div className="space-y-3">
                                        {formData.requirements.map((item, i) => (
                                            <div key={i} className="flex gap-3">
                                                <input
                                                    type="text"
                                                    className="flex-1 px-5 py-3 bg-slate-50 border-2 border-transparent focus:border-blue-500 focus:bg-white rounded-xl text-slate-900 font-bold placeholder:text-slate-300 transition-all duration-300 outline-none text-sm"
                                                    value={item}
                                                    onChange={(e) => handleArrayChange('requirements', i, e.target.value)}
                                                />
                                                {formData.requirements.length > 1 && (
                                                    <button type="button" onClick={() => removeArrayItem('requirements', i)} className="w-12 flex items-center justify-center text-rose-500 hover:bg-rose-50 hover:text-rose-600 rounded-xl transition-colors font-bold text-xl">×</button>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Controls */}
                    <div className="flex justify-end gap-4 pb-10">
                        <button type="button" onClick={() => navigate(-1)} className="px-8 py-4 bg-white border-2 border-slate-200 text-slate-600 font-black text-sm uppercase tracking-widest rounded-2xl hover:bg-slate-50 hover:text-slate-900 hover:border-slate-300 transition-all">Discard</button>
                        <button type="submit" disabled={loading} className="px-10 py-4 bg-indigo-600 text-white font-black text-sm uppercase tracking-widest rounded-2xl hover:bg-indigo-700 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-200 transition-all flex items-center gap-3">
                            {loading ? <Spinner size="sm" /> : (
                                <>
                                    Create Course <ChevronRight className="h-5 w-5" />
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateCourse;
