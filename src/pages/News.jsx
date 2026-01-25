import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight, Newspaper, Layers } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { api } from '../utils/api';

const News = () => {
    const { t, i18n } = useTranslation();
    const { news } = useContent();
    const [selectedCategory, setSelectedCategory] = useState('ALL');

    const categories = [
        { id: 'ALL', label: i18n.language === 'am' ? 'ሁሉም' : 'All news' },
        { id: 'HEAD_OFFICE', label: i18n.language === 'am' ? 'ዋና መስሪያ ቤት' : 'Head Office' },
        { id: 'CENTERS', label: i18n.language === 'am' ? 'ከማዕከላት' : 'from Centers' },
        { id: 'EXTERNAL', label: i18n.language === 'am' ? 'ውጫዊ ምንጮች' : 'External Sources' }
    ];

    const filteredNews = news.filter(item => {
        const matchesCategory = selectedCategory === 'ALL' || item.category === selectedCategory;
        const isNotArchived = !item.isArchived;
        return matchesCategory && isNotArchived;
    });

    return (
        <div className="bg-white min-h-screen">
            {/* News Hero Section */}
            <div className="relative h-[300px] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1504711432869-efd597cdd047?q=80&w=2070&auto=format&fit=crop"
                        alt="News & Media"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-blue-950/85 backdrop-blur-sm"></div>
                </div>

                {/* Technical Grid Pattern Overlay */}
                <div className="absolute inset-0 opacity-[0.1] z-10" style={{ backgroundImage: 'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)', backgroundSize: '50px 50px' }}></div>

                <div className="relative z-20 text-center px-4">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="mb-4 inline-flex p-3 bg-white/10 rounded-2xl backdrop-blur-md border border-white/20 text-white"
                    >
                        <Newspaper size={32} />
                    </motion.div>
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-blue-400 font-bold tracking-[0.3em] uppercase text-xs mb-3 block"
                    >
                        {i18n.language === 'am' ? 'ወቅታዊ መረጃዎች እና ዜናዎች' : 'Latest Insights & News'}
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-3xl md:text-5xl font-black text-white"
                    >
                        {t('news.title')}
                    </motion.h1>
                </div>
            </div>

            {/* Category Tabs */}
            <div className="bg-white border-b border-gray-100 sticky top-16 z-30 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 overflow-x-auto no-scrollbar">
                    <div className="flex gap-8 py-4 min-w-max">
                        {categories.map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => setSelectedCategory(cat.id)}
                                className={`text-xs font-black uppercase tracking-[0.2em] transition-all relative pb-2 ${selectedCategory === cat.id ? 'text-blue-900Scale' : 'text-gray-400 hover:text-blue-600'
                                    }`}
                                style={{ color: selectedCategory === cat.id ? '#1e3a8a' : undefined }}
                            >
                                {cat.label}
                                {selectedCategory === cat.id && (
                                    <motion.div
                                        layoutId="tab-active"
                                        className="absolute bottom-0 left-0 right-0 h-1 bg-blue-600 rounded-full"
                                    />
                                )}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 py-12 relative">
                {/* Background Technical Grid Pattern */}
                <div className="absolute inset-0 opacity-[0.4] pointer-events-none" style={{ backgroundImage: 'linear-gradient(#f1f5f9 1.5px, transparent 1.5px), linear-gradient(90deg, #f1f5f9 1.5px, transparent 1.5px)', backgroundSize: '60px 60px' }}></div>

                {filteredNews.length === 0 ? (
                    <div className="text-center text-gray-400 py-24 relative z-20">
                        <Layers size={48} className="mx-auto mb-4 opacity-20" />
                        <p className="font-bold text-sm tracking-widest uppercase">በዚህ ዘርፍ ምንም መጣጥፎች አልተገኙም።</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-20">
                        {filteredNews.map((item, idx) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="group bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100 flex flex-col h-full relative"
                            >
                                {/* Category Badge */}
                                <div className="absolute top-4 right-4 z-30 px-3 py-1 bg-white/90 backdrop-blur-md rounded-full text-[8px] font-black text-blue-900 shadow-xl border border-white/50 uppercase tracking-widest">
                                    {categories.find(c => c.id === (item.category || 'HEAD_OFFICE'))?.label}
                                </div>

                                <Link to={`/news/${item.id}`} className="flex-grow flex flex-col h-full">
                                    <div className="relative h-48 overflow-hidden">
                                        {item.image ? (
                                            <img
                                                src={api.getImageUrl(item.image)}
                                                alt={item.title}
                                                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                                            />
                                        ) : (
                                            <div className="w-full h-full bg-slate-100 flex items-center justify-center text-slate-300">
                                                <Layers size={32} />
                                            </div>
                                        )}
                                        <div className="absolute inset-0 bg-blue-900/10 group-hover:bg-transparent transition-colors duration-500"></div>
                                        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black text-blue-900 shadow-lg border border-white/50">
                                            {item.date}
                                        </div>
                                    </div>
                                    <div className="p-6 flex flex-col flex-grow">
                                        <div className="flex items-center text-[10px] font-bold text-blue-600 uppercase tracking-widest mb-3">
                                            <Calendar size={12} className="mr-1.5" strokeWidth={3} />
                                            MIDI NEWS
                                        </div>

                                        <h3 className="text-lg font-black mb-3 text-blue-950 group-hover:text-blue-600 transition-colors line-clamp-2 leading-tight">
                                            {item.title}
                                        </h3>
                                        <p className="text-gray-500 mb-6 line-clamp-2 text-sm leading-relaxed flex-grow font-medium">
                                            {item.summary}
                                        </p>

                                        <div className="inline-flex items-center gap-2 text-blue-950 font-black text-xs uppercase tracking-widest hover:text-blue-600 transition-all hover:gap-4 group/btn mt-auto">
                                            {t('news.read_more') || 'Read More'}
                                            <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                                        </div>
                                    </div>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default News;
