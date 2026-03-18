import React from 'react';
import { BookOpen } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-slate-900 border-t border-slate-800 pt-16 pb-8 text-slate-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
                    {/* Logo Column */}
                    <div className="col-span-2 lg:col-span-1 border-r border-slate-800 pr-8 hidden lg:block">
                        <div className="flex items-center flex-shrink-0 mb-6">
                            <div className="bg-emerald-600 p-2 rounded-lg mr-2">
                                <BookOpen className="h-6 w-6 text-white" />
                            </div>
                            <span className="font-bold text-2xl text-white tracking-tight">
                                Edu<span className="text-orange-500">Track</span>
                            </span>
                        </div>
                        <p className="text-sm text-slate-400 leading-relaxed">
                            The #1 Skill-Building Platform in Bangladesh. Learn from top local experts and master the global market.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-5">Business</h3>
                        <ul className="space-y-4">
                            <li><a href="#" className="text-slate-400 hover:text-white transition-colors text-sm font-medium">EduTrack Business</a></li>
                            <li><a href="#" className="text-slate-400 hover:text-white transition-colors text-sm font-medium">Teach on EduTrack</a></li>
                            <li><a href="#" className="text-slate-400 hover:text-white transition-colors text-sm font-medium">Get the app</a></li>
                            <li><a href="#" className="text-slate-400 hover:text-white transition-colors text-sm font-medium">About us</a></li>
                            <li><a href="#" className="text-slate-400 hover:text-white transition-colors text-sm font-medium">Contact us</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-5">Careers</h3>
                        <ul className="space-y-4">
                            <li><a href="#" className="text-slate-400 hover:text-white transition-colors text-sm font-medium">Careers</a></li>
                            <li><a href="#" className="text-slate-400 hover:text-white transition-colors text-sm font-medium">Blog</a></li>
                            <li><a href="#" className="text-slate-400 hover:text-white transition-colors text-sm font-medium">Help and Support</a></li>
                            <li><a href="#" className="text-slate-400 hover:text-white transition-colors text-sm font-medium">Affiliate</a></li>
                            <li><a href="#" className="text-slate-400 hover:text-white transition-colors text-sm font-medium">Investors</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-5">Legal</h3>
                        <ul className="space-y-4">
                            <li><a href="#" className="text-slate-400 hover:text-white transition-colors text-sm font-medium">Terms</a></li>
                            <li><a href="#" className="text-slate-400 hover:text-white transition-colors text-sm font-medium">Privacy policy</a></li>
                            <li><a href="#" className="text-slate-400 hover:text-white transition-colors text-sm font-medium">Cookie settings</a></li>
                            <li><a href="#" className="text-slate-400 hover:text-white transition-colors text-sm font-medium">Sitemap</a></li>
                            <li><a href="#" className="text-slate-400 hover:text-white transition-colors text-sm font-medium">Accessibility statement</a></li>
                        </ul>
                    </div>

                    <div className="col-span-2 md:col-span-1">
                        <div className="border border-slate-700 bg-slate-800 rounded-lg p-5">
                            <h3 className="text-sm font-semibold text-white mb-3">Language</h3>
                            <button className="flex items-center justify-between w-full px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-md transition-colors text-sm text-white">
                                <span>English</span>
                                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                            </button>
                        </div>
                    </div>
                </div>

                <div className="border-t border-slate-800 pt-8 text-slate-400 text-sm flex justify-center">
                    <p>© 2024 EduTrack LMS. All rights reserved by Asad Jaman.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
