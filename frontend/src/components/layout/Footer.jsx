import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Twitter, Facebook, Youtube, Instagram, Mail } from 'lucide-react';

const Footer = () => (
    <footer className="bg-slate-900 border-t border-slate-800 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
                <div className="md:col-span-1">
                    <Link to="/" className="flex items-center gap-3 group mb-4">
                        <div className="w-10 h-10 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-xl shadow-indigo-200 group-hover:scale-110 transition-all duration-300 group-hover:rotate-6">
                            <GraduationCap className="h-6 w-6 text-white" />
                        </div>
                        <span className="text-[22px] font-black text-white tracking-tighter uppercase">
                            Edu<span className="gradient-text">Track</span>
                        </span>
                    </Link>
                    <p className="text-slate-400 text-sm leading-relaxed mb-6">A premier online learning platform. Learn from top instructors and build your future.</p>
                    <div className="flex gap-3">
                        {[Facebook, Twitter, Youtube, Instagram].map((Icon, i) => (
                            <a key={i} href="#" className="w-9 h-9 bg-slate-800 border border-slate-700 rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:border-emerald-500 transition-all">
                                <Icon className="h-4 w-4" />
                            </a>
                        ))}
                    </div>
                </div>
                <div>
                    <h4 className="font-bold text-white mb-5">Learn</h4>
                    <ul className="space-y-3 text-sm">
                        {['All Courses', 'Web Development', 'Data Science', 'Design', 'Business'].map(link => (
                            <li key={link}><Link to="/courses" className="text-slate-400 hover:text-emerald-400 transition-colors">{link}</Link></li>
                        ))}
                    </ul>
                </div>
                <div>
                    <h4 className="font-bold text-white mb-5">Teach</h4>
                    <ul className="space-y-3 text-sm">
                        {['Become an Instructor', 'Instructor Dashboard', 'Course Guidelines', 'Earnings'].map(link => (
                            <li key={link}><Link to="/register" className="text-slate-400 hover:text-emerald-400 transition-colors">{link}</Link></li>
                        ))}
                    </ul>
                </div>
                <div>
                    <h4 className="font-bold text-white mb-5">Support</h4>
                    <ul className="space-y-3 text-sm">
                        {['Help Center', 'Privacy Policy', 'Terms of Service', 'Contact Us'].map(link => (
                            <li key={link}><a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">{link}</a></li>
                        ))}
                    </ul>
                    <div className="mt-6 flex items-center gap-2 text-sm text-slate-400">
                        <Mail className="h-4 w-4 text-emerald-500" />
                        <span>support@edutrack.com</span>
                    </div>
                </div>
            </div>
            <div className="border-t border-slate-800 mt-12 pt-8 text-center text-slate-500 text-sm">
                <p>© 2024 EduTrack LMS. All rights reserved by Asad Jaman.</p>
            </div>
        </div>
    </footer>
);

export default Footer;
