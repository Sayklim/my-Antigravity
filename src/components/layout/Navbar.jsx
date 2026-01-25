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
        { name: t('nav.information'), path: '/info' },
        { name: t('nav.downloads'), path: '/downloads' },
        { name: t('nav.contact'), path: '/contact' },
    ];

    return (
        <nav className={`sticky top-0 z-50 transition-all duration-500 ${isMenuOpen || scrolled ? 'bg-white shadow-xl' : 'bg-white'} ${isMenuOpen || scrolled ? 'py-2' : 'py-4'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex items-center">
                        <Link to="/" className="flex items-center gap-2 group" onClick={() => setIsMenuOpen(false)}>
                            <motion.div
                                whileHover={{ rotate: 360 }}
                                transition={{ duration: 0.8, ease: "anticipate" }}
                                className="w-12 h-12 rounded-xl flex items-center justify-center"
                            >
                                <img src="/logo.png" alt="MIDI Logo" className="w-12 h-12 object-contain" />
                            </motion.div>
                            <div className="flex flex-col min-w-0">
                                <span className="text-blue-950 font-black text-base sm:text-lg md:text-xl leading-none uppercase tracking-tighter truncate">የአምራች ኢንዱስትሪ</span>
                                <span className="text-gray-400 font-bold text-[11px] sm:text-[11px] md:text-sm uppercase tracking-[0.1em] sm:tracking-[0.2em] truncate">ልማት ኢንስቲትዩት</span>
                            </div>
                        </Link>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden lg:flex items-center space-x-0.5">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`px-3 py-1.5 rounded-lg text-xs font-black uppercase tracking-wider transition-all ${location.pathname === link.path ? 'bg-blue-50 text-blue-900' : 'text-gray-500 hover:text-blue-900 hover:bg-gray-50'}`}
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
                                    <ShieldCheck size={14} /> የአስተዳደር ዳሽቦርድ (ADMIN)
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
                                    አድሚን (Login)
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

            {/* Mobile Menu Dropdown - Optimized for speed */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2, ease: "easeOut" }} // Much faster
                        className="lg:hidden absolute top-full left-0 right-0 bg-white border-t border-gray-100 shadow-2xl z-40"
                    >
                        <div className="px-4 py-6 space-y-1">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    className={`block px-5 py-3.5 rounded-xl text-base font-black tracking-tight transition-all ${location.pathname === link.path ? 'bg-blue-50 text-blue-900 border border-blue-100' : 'text-gray-600 hover:bg-gray-50 hover:text-blue-900'}`}
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            ))}

                            <div className="pt-4 mt-4 border-t border-gray-100">
                                {isLoggedIn ? (
                                    <div className="grid grid-cols-2 gap-3">
                                        <Link
                                            to="/admin"
                                            className="p-4 bg-blue-50 text-blue-600 rounded-xl text-xs font-black flex items-center justify-center gap-2 border border-blue-100"
                                            onClick={() => setIsMenuOpen(false)}
                                        >
                                            <ShieldCheck size={16} /> ዳሽቦርድ (DASHBOARD)
                                        </Link>
                                        <button
                                            onClick={() => { logout(); setIsMenuOpen(false); }}
                                            className="p-4 bg-red-50 text-red-600 rounded-xl text-xs font-black flex items-center justify-center gap-2 border border-red-100"
                                        >
                                            <LogOut size={16} /> ውጣ (EXIT)
                                        </button>
                                    </div>
                                ) : (
                                    <Link
                                        to="/login"
                                        className="block p-4 bg-blue-900 text-white rounded-xl text-lg font-black text-center shadow-lg shadow-blue-950/20"
                                        onClick={() => setIsMenuOpen(false)}
                                    >
                                        አድሚን (Login)
                                    </Link>
                                )}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
