import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight, Newspaper } from 'lucide-react';
import { useContent } from '../context/ContentContext';

const News = () => {
    const { t } = useTranslation();
    const { news } = useContent();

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
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-black text-white"
                    >
                        {t('nav.news')}
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-blue-200 mt-4 text-lg font-medium tracking-wide"
                    >
                        ዕለታዊ የማኑፋክቸሪንግ ዘርፍ መረጃዎች እና ወቅታዊ ዜናዎች
                    </motion.p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 py-24 relative">
                {/* Background Grid Pattern */}
                <div className="absolute inset-0 opacity-[0.5] pointer-events-none" style={{ backgroundImage: 'linear-gradient(#f1f5f9 1.5px, transparent 1.5px), linear-gradient(90deg, #f1f5f9 1.5px, transparent 1.5px)', backgroundSize: '60px 60px' }}></div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 relative z-10">
                    {news.map((item, idx) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="group bg-white rounded-[2rem] overflow-hidden shadow-[0_20px_50px_-15px_rgba(0,0,0,0.05)] hover:shadow-[0_30px_70px_-15px_rgba(30,58,138,0.15)] transition-all duration-500 border border-gray-100 flex flex-col h-full"
                        >
                            <div className="relative h-60 overflow-hidden">
                                {item.image ? (
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                                    />
                                ) : (
                                    <div className="w-full h-full bg-gradient-to-br from-blue-700 to-indigo-950 flex items-center justify-center">
                                        <span className="text-white/10 text-6xl font-black italic">MIDI</span>
                                    </div>
                                )}
                                <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-black text-blue-900 shadow-lg border border-white/50">
                                    {item.date}
                                </div>
                            </div>

                            <div className="p-10 flex flex-col flex-grow">
                                <div className="flex items-center text-xs font-bold text-blue-600 uppercase tracking-widest mb-4">
                                    <Calendar size={14} className="mr-2" strokeWidth={3} />
                                    ወቅታዊ መረጃ
                                </div>

                                <h3 className="text-2xl font-bold mb-6 text-blue-950 group-hover:text-blue-600 transition-colors line-clamp-2 leading-tight">
                                    {item.title}
                                </h3>
                                <p className="text-gray-500 mb-10 line-clamp-3 text-base leading-relaxed flex-grow font-medium">
                                    {item.summary}
                                </p>

                                <Link to={`/news/${item.id}`} className="inline-flex items-center gap-3 text-blue-900 font-black hover:text-blue-600 transition-all hover:gap-5 group/btn">
                                    {t('common.readMore') || 'ተጨማሪ አንብብ'}
                                    <ArrowRight size={20} className="group-hover/btn:translate-x-1 transition-transform" />
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default News;
