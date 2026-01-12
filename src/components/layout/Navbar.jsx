import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Globe, LogOut, ShieldCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
    const { t, i18n } = useTranslation();
    const { isLoggedIn, logout } = useAuth();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleLanguage = () => {
        const newLang = i18n.language === 'en' ? 'am' : 'en';
        i18n.changeLanguage(newLang);
    };

    const navLinks = [
        { name: t('nav.home'), path: '/' },
        { name: t('nav.about'), path: '/about' },
        { name: t('nav.sectors'), path: '/sectors' },
        { name: t('nav.news'), path: '/news' },
        { name: t('nav.information'), path: '/information-center' },
        { name: t('nav.downloads'), path: '/downloads' },
        { name: t('nav.contact'), path: '/contact' },
    ];

    return (
        <nav className={`sticky top-0 z-50 transition-all duration-500 ${scrolled ? 'bg-white/90 backdrop-blur-xl shadow-2xl py-2' : 'bg-white py-4'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex items-center">
                        <Link to="/" className="flex items-center gap-3 group">
                            <motion.div
                                whileHover={{ rotate: 360 }}
                                transition={{ duration: 0.8, ease: "anticipate" }}
                                className="w-16 h-16 rounded-2xl flex items-center justify-center"
                            >
                                <img src="/logo.png" alt="MIDI Logo" className="w-16 h-16 object-contain" />
                            </motion.div>
                            <div className="flex flex-col">
                                <span className="text-blue-950 font-black text-lg md:text-xl leading-none uppercase tracking-tighter">የአምራች ኢንዱስትሪ</span>
                                <span className="text-gray-400 font-bold text-[10px] md:text-sm uppercase tracking-[0.2em]">ልማት ኢንስቲትዩት</span>
                            </div>
                        </Link>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden lg:flex items-center space-x-1">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`px-5 py-2 rounded-xl text-sm font-black uppercase tracking-widest transition-all ${location.pathname === link.path ? 'bg-blue-50 text-blue-900' : 'text-gray-500 hover:text-blue-900 hover:bg-gray-50'}`}
                            >
                                {link.name}
                            </Link>
                        ))}

                        <div className="h-6 w-[2px] bg-gray-100 mx-4"></div>

                        <button
                            onClick={toggleLanguage}
                            className="p-3 text-gray-400 hover:text-blue-900 hover:bg-gray-50 rounded-xl transition-all flex items-center gap-2"
                        >
                            <Globe size={18} />
                            <span className="text-xs font-black uppercase">{i18n.language}</span>
                        </button>

                        {isLoggedIn ? (
                            <div className="flex items-center gap-2 ml-4">
                                <Link to="/admin" className="px-4 py-2 bg-blue-50 text-blue-600 rounded-xl flex items-center gap-2 text-xs font-black border border-blue-100 hover:bg-blue-100 transition-all">
                                    <ShieldCheck size={14} /> ADMIN DASHBOARD
                                </Link>
                                <button
                                    onClick={logout}
                                    className="p-3 bg-red-50 text-red-600 rounded-xl hover:bg-red-600 hover:text-white transition-all shadow-sm"
                                    title="Logout"
                                >
                                    <LogOut size={18} />
                                </button>
                            </div>
                        ) : (
                            <Link to="/login" className="ml-4">
                                <button className="px-6 py-2.5 bg-blue-900 text-white rounded-xl font-black text-xs uppercase tracking-widest hover:bg-blue-800 transition-all shadow-lg shadow-blue-900/20">
                                    Admin Login
                                </button>
                            </Link>
                        )}
                    </div>

                    {/* Mobile Menu Toggle */}
                    <div className="lg:hidden flex items-center gap-4">
                        <button onClick={toggleLanguage} className="p-2 text-gray-500 font-black text-xs uppercase">{i18n.language}</button>
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="p-3 bg-gray-50 text-blue-950 rounded-xl focus:outline-none"
                        >
                            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence mode="wait">
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="lg:hidden fixed inset-0 z-[60] bg-blue-950 flex flex-col pt-12"
                    >
                        {/* Header within Mobile Menu */}
                        <div className="flex justify-between items-center px-6 mb-12">
                            <div className="flex items-center gap-3">
                                <img src="/logo.png" alt="Logo" className="w-12 h-12 brightness-0 invert" />
                                <div className="flex flex-col">
                                    <span className="text-white font-black text-sm uppercase leading-none">MIDI</span>
                                    <span className="text-blue-400 font-bold text-[8px] uppercase tracking-widest">Estd. 2010</span>
                                </div>
                            </div>
                            <button
                                onClick={() => setIsMenuOpen(false)}
                                className="p-4 bg-white/10 text-white rounded-2xl hover:bg-white/20 transition-all shadow-xl backdrop-blur-md"
                            >
                                <X size={24} />
                            </button>
                        </div>

                        {/* Navigation Links */}
                        <div className="flex-1 px-6 space-y-4 overflow-y-auto no-scrollbar">
                            {navLinks.map((link, i) => (
                                <motion.div
                                    key={link.path}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.05 + 0.1 }}
                                >
                                    <Link
                                        to={link.path}
                                        className={`block p-8 rounded-[2.5rem] text-4xl font-black tracking-tighter ${location.pathname === link.path ? 'bg-blue-600 text-white shadow-2xl shadow-blue-600/20' : 'text-blue-100/40 hover:text-white'}`}
                                        onClick={() => setIsMenuOpen(false)}
                                    >
                                        {link.name}
                                    </Link>
                                </motion.div>
                            ))}
                        </div>

                        {/* Footer within Mobile Menu */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                            className="p-10 bg-black/20 backdrop-blur-xl border-t border-white/5"
                        >
                            <div className="grid grid-cols-2 gap-4">
                                {isLoggedIn ? (
                                    <>
                                        <Link
                                            to="/admin"
                                            className="p-6 bg-white/10 text-white rounded-3xl text-sm font-black flex items-center justify-center gap-3 border border-white/5"
                                            onClick={() => setIsMenuOpen(false)}
                                        >
                                            <ShieldCheck size={20} /> DASHBOARD
                                        </Link>
                                        <button
                                            onClick={() => { logout(); setIsMenuOpen(false); }}
                                            className="p-6 bg-red-500/20 text-red-400 rounded-3xl text-sm font-black flex items-center justify-center gap-3 border border-red-500/10"
                                        >
                                            <LogOut size={20} /> EXIT
                                        </button>
                                    </>
                                ) : (
                                    <Link
                                        to="/login"
                                        className="col-span-2 p-8 bg-white text-blue-950 rounded-[2rem] text-xl font-black text-center shadow-2xl shadow-white/10"
                                        onClick={() => setIsMenuOpen(false)}
                                    >
                                        Admin Access Portal
                                    </Link>
                                )}
                            </div>

                            <div className="mt-10 flex justify-between items-center text-blue-300 font-bold uppercase tracking-[0.2em] text-[10px]">
                                <span>Follow Us</span>
                                <div className="flex gap-4">
                                    <span className="opacity-40">FB</span>
                                    <span className="opacity-40">TW</span>
                                    <span className="opacity-40">IN</span>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
