import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Menu, X, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const { t, i18n } = useTranslation();
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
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
        { name: t('nav.contact'), path: '/contact' },
    ];

    return (
        <nav className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-white shadow-md'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex items-center">
                        <Link to="/" className="text-2xl font-bold text-blue-900 flex items-center gap-2">
                            <motion.img
                                src="/Logo.png"
                                alt="MIDI Logo"
                                initial={{ rotate: 0 }}
                                whileHover={{ rotate: 360 }}
                                transition={{ duration: 0.5 }}
                                className="w-14 h-14 object-contain"
                            />
                            <span className="text-xl md:text-2xl leading-tight">የአምራች ኢንዱስትሪ <br className="hidden sm:block" /> ልማት ኢንስቲትዩት</span>
                        </Link>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className="relative text-gray-700 hover:text-blue-900 px-3 py-2 rounded-md text-sm font-medium transition-colors group"
                            >
                                {link.name}
                                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-900 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-200" />
                            </Link>
                        ))}
                        <motion.button
                            whileTap={{ scale: 0.95 }}
                            onClick={toggleLanguage}
                            className="flex items-center space-x-1 text-gray-700 hover:text-blue-900"
                        >
                            <Globe size={20} />
                            <span className="uppercase font-bold">{i18n.language}</span>
                        </motion.button>
                        <Link to="/admin">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="px-4 py-2 bg-blue-900 text-white rounded-md hover:bg-blue-800 transition-colors text-sm font-medium"
                            >
                                {t('nav.dashboard')}
                            </motion.button>
                        </Link>
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-gray-700 hover:text-blue-900 focus:outline-none"
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden overflow-hidden bg-white shadow-lg border-t border-gray-100"
                    >
                        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    className="block text-gray-700 hover:text-blue-900 hover:bg-blue-50 px-3 py-2 rounded-md text-base font-medium"
                                    onClick={() => setIsOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <button
                                onClick={() => { toggleLanguage(); setIsOpen(false); }}
                                className="w-full text-left flex items-center space-x-2 text-gray-700 hover:text-blue-900 hover:bg-blue-50 px-3 py-2 rounded-md text-base font-medium"
                            >
                                <Globe size={20} />
                                <span>{i18n.language === 'en' ? 'Amharic' : 'English'}</span>
                            </button>
                            <Link
                                to="/admin"
                                className="block w-full text-center mt-4 px-4 py-2 bg-blue-900 text-white rounded-md hover:bg-blue-800"
                                onClick={() => setIsOpen(false)}
                            >
                                {t('nav.dashboard')}
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
