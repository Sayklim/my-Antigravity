import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useContent } from '../context/ContentContext';
import { api } from '../utils/api';

const NewsSlider = () => {
    const { news } = useContent();
    const [currentIndex, setCurrentIndex] = useState(0);

    // Auto-slide effect
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % news.length);
        }, 5000); // 5 seconds
        return () => clearInterval(timer);
    }, [news.length]);

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % news.length);
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + news.length) % news.length);
    };

    if (!news.length) return null;

    return (
        <section className="py-12 bg-white relative overflow-hidden">
            {/* Strong White Theme Background Decorations */}
            <div className="absolute top-0 right-0 w-full h-full pointer-events-none hidden md:block">
                <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] bg-blue-50 rounded-full blur-[140px] opacity-70"></div>
                <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-50 rounded-full blur-[120px] opacity-70"></div>
            </div>

            {/* Technical Grid Pattern - More visible on light theme */}
            <div className="absolute inset-0 opacity-[1] pointer-events-none" style={{ backgroundImage: 'linear-gradient(#f1f5f9 1.5px, transparent 1.5px), linear-gradient(90deg, #f1f5f9 1.5px, transparent 1.5px)', backgroundSize: '60px 60px' }}></div>

            {/* Subtle Gradient Glows */}
            <motion.div
                animate={{ opacity: [0.1, 0.2, 0.1] }} // Simplified animation
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/4 left-1/3 w-[600px] h-[600px] bg-blue-100/20 rounded-full blur-[120px] pointer-events-none hidden md:block"
            />

            <div className="max-w-7xl mx-auto px-4 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-6">
                    <div>
                        <motion.span
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-3 block"
                        >
                            መረጃ እና ዜና
                        </motion.span>
                        <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900">ወቅታዊ መረጃዎች</h2>
                        <div className="w-24 h-1.5 bg-blue-600 mt-4 rounded-full"></div>
                    </div>
                    <div className="flex space-x-4">
                        <button onClick={prevSlide} className="group p-4 rounded-2xl border border-gray-200 bg-white hover:border-blue-200 hover:bg-blue-50 text-gray-600 hover:text-blue-600 transition-all shadow-sm hover:shadow-md active:scale-95 flex items-center justify-center">
                            <ChevronLeft size={28} className="transition-transform group-hover:-translate-x-0.5" />
                        </button>
                        <button onClick={nextSlide} className="group p-4 rounded-2xl border border-gray-200 bg-white hover:border-blue-200 hover:bg-blue-50 text-gray-600 hover:text-blue-600 transition-all shadow-sm hover:shadow-md active:scale-95 flex items-center justify-center">
                            <ChevronRight size={28} className="transition-transform group-hover:translate-x-0.5" />
                        </button>
                    </div>
                </div>

                <div className="relative h-[550px] md:h-[350px] overflow-hidden rounded-[2.5rem] bg-white shadow-[0_30px_70px_-15px_rgba(30,58,138,0.12)] mb-10 border border-gray-100 group">
                    <AnimatePresence mode='wait'>
                        <motion.div
                            key={currentIndex}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.6, ease: "easeOut" }}
                            className="absolute inset-0 flex flex-col md:flex-row"
                        >
                            {/* Image Section */}
                            <div className="w-full md:w-1/2 h-48 md:h-full bg-slate-100 relative overflow-hidden">
                                {news[currentIndex].image ? (
                                    <motion.img
                                        key={news[currentIndex].image}
                                        initial={{ scale: 1.1 }}
                                        animate={{ scale: 1 }}
                                        src={api.getImageUrl(news[currentIndex].image)}
                                        alt={news[currentIndex].title}
                                        className="w-full h-full object-cover will-change-transform" // Performance
                                        transition={{ duration: 0.5 }} // Faster transition
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-100 to-blue-50">
                                        <span className="text-blue-900/5 text-8xl font-black">MIDI</span>
                                    </div>
                                )}
                                <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md px-5 py-2 rounded-2xl text-xs font-bold text-blue-900 shadow-sm border border-white/50">
                                    {news[currentIndex].date}
                                </div>
                            </div>

                            {/* Content Section */}
                            <div className="w-full md:w-1/2 p-8 md:p-10 bg-white flex flex-col justify-center relative">
                                <div className="absolute top-0 right-0 p-12 opacity-[0.02] pointer-events-none group-hover:opacity-[0.05] transition-opacity">
                                    <ArrowRight size={140} />
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-4 leading-tight group-hover:text-blue-900 transition-colors">{news[currentIndex].title}</h3>
                                <p className="text-gray-600 mb-6 text-base leading-relaxed line-clamp-3 font-medium">
                                    {news[currentIndex].summary}
                                </p>
                                <Link
                                    to={`/news/${news[currentIndex].id || 1}`}
                                    className="inline-flex items-center gap-3 text-white bg-blue-900 px-6 py-3 rounded-xl hover:bg-blue-800 transition-all hover:gap-5 shadow-xl shadow-blue-900/20 active:scale-95 w-max font-bold text-sm"
                                >
                                    ተጨማሪ ያንብቡ
                                    <ArrowRight size={20} />
                                </Link>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Refined Thumbnail Navigation */}
                <div className="flex justify-start md:justify-center overflow-x-auto no-scrollbar gap-5 px-2 pb-4">
                    {news.map((item, index) => (
                        <motion.button
                            key={item.id}
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            onClick={() => setCurrentIndex(index)}
                            className={`relative flex-shrink-0 w-28 h-18 rounded-2xl overflow-hidden border-2 transition-all duration-500 ${currentIndex === index
                                ? 'border-blue-600 ring-4 ring-blue-100 shadow-2xl scale-110 z-10'
                                : 'border-gray-200 opacity-50 hover:opacity-100 hover:border-blue-300 hover:shadow-lg'
                                }`}
                        >
                            {item.image ? (
                                <img src={api.getImageUrl(item.image)} alt="" className="w-full h-full object-cover" />
                            ) : (
                                <div className="w-full h-full bg-slate-50 flex items-center justify-center">
                                    <span className="text-[10px] font-black text-slate-300 tracking-widest">MIDI</span>
                                </div>
                            )}
                            {currentIndex === index && (
                                <div className="absolute inset-0 bg-blue-600/5 backdrop-blur-[0.5px]" />
                            )}
                        </motion.button>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default NewsSlider;
