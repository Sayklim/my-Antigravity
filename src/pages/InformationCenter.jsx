import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useContent } from '../context/ContentContext';
import { Search, Filter, BookOpen, ExternalLink, Download, FileText, Video, Bell, Layers } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const InformationCenter = () => {
    const { infoItems, loading } = useContent();
    const { i18n } = useTranslation();
    const [searchTerm, setSearchTerm] = useState('');
    const [activeCategory, setActiveCategory] = useState('All');

    const categories = ['All', ...new Set((infoItems || []).map(item => item.category))];

    const filteredItems = (infoItems || []).filter(item => {
        const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.description.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="bg-slate-50 min-h-screen">
            {/* Hero Section */}
            <div className="bg-blue-950 text-white pt-32 pb-20 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
                    <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-500 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2" />
                </div>

                <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex p-3 bg-white/10 rounded-2xl backdrop-blur-md border border-white/20 mb-6"
                    >
                        <BookOpen size={32} className="text-blue-400" />
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-6xl font-black mb-6 tracking-tight"
                    >
                        {i18n.language === 'am' ? 'የመረጃ ቋት' : 'Information Center'}
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-blue-100 text-lg max-w-2xl mx-auto font-medium opacity-80"
                    >
                        Explore resources, technical documents, and industrial research curated by MIDI to support Ethiopian manufacturing.
                    </motion.p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 -mt-10 mb-20 relative z-20">
                {/* Search and Filter Bar */}
                <div className="bg-white p-6 rounded-[2.5rem] shadow-2xl shadow-blue-950/5 border border-slate-100 flex flex-col md:flex-row gap-6 items-center">
                    <div className="relative w-full md:flex-grow">
                        <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                        <input
                            type="text"
                            placeholder={i18n.language === 'am' ? 'መረጃ ፈልግ...' : 'Search for resources...'}
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-16 pr-6 py-4 bg-slate-50 rounded-2xl border border-transparent focus:border-blue-200 outline-none font-bold text-blue-950 transition-all"
                        />
                    </div>
                    <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 no-scrollbar w-full md:w-auto">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`px-6 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all whitespace-nowrap ${activeCategory === cat
                                        ? 'bg-blue-900 text-white shadow-lg shadow-blue-900/30'
                                        : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Items Grid */}
                <div className="mt-16">
                    {loading ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {[1, 2, 3, 4, 5, 6].map(i => (
                                <div key={i} className="bg-white p-8 rounded-[2.5rem] shadow-sm animate-pulse h-64 border border-slate-100" />
                            ))}
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            <AnimatePresence mode="popLayout">
                                {filteredItems.map((item, idx) => (
                                    <motion.div
                                        key={item.id}
                                        layout
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        transition={{ duration: 0.3, delay: idx * 0.05 }}
                                        className="group bg-white rounded-[2.5rem] p-8 shadow-sm hover:shadow-xl transition-all border border-slate-100 flex flex-col items-start text-left"
                                    >
                                        <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-blue-600 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                                            {item.type === 'Video' ? <Video size={28} /> : <FileText size={28} />}
                                        </div>
                                        <div className="bg-blue-50 text-blue-600 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest mb-4">
                                            {item.category}
                                        </div>
                                        <h3 className="text-xl font-black text-blue-950 mb-3 group-hover:text-blue-600 transition-colors leading-tight">
                                            {item.title}
                                        </h3>
                                        <p className="text-slate-500 text-sm font-medium line-clamp-3 mb-6 flex-grow leading-relaxed">
                                            {item.description}
                                        </p>
                                        <div className="flex items-center justify-between w-full mt-auto pt-6 border-t border-slate-50">
                                            <span className="text-[10px] font-black text-slate-400 font-mono tracking-tighter">
                                                {new Date(item.updatedAt).toLocaleDateString()}
                                            </span>
                                            <a
                                                href={item.link}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="inline-flex items-center gap-2 text-blue-700 font-black text-xs uppercase tracking-widest hover:gap-4 transition-all"
                                            >
                                                Learn More <ExternalLink size={14} />
                                            </a>
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </div>
                    )}

                    {!loading && filteredItems.length === 0 && (
                        <div className="py-20 text-center bg-white rounded-[3rem] border border-slate-100 shadow-sm">
                            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Search size={32} className="text-slate-300" />
                            </div>
                            <h3 className="text-xl font-black text-blue-950 mb-2">No Matching Resources</h3>
                            <p className="text-slate-500 font-medium">Try adjusting your search or category filters.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default InformationCenter;
