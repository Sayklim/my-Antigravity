import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useContent } from '../context/ContentContext';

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
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex justify-between items-end mb-12">
                    <div>
                        <h2 className="text-3xl font-bold text-gray-900">Latest Updates</h2>
                        <p className="text-gray-500 mt-2">Breaking news and announcements.</p>
                    </div>
                    <div className="flex space-x-2">
                        <button onClick={prevSlide} className="p-2 rounded-full border border-gray-300 hover:bg-gray-50 text-gray-600">
                            <ChevronLeft size={20} />
                        </button>
                        <button onClick={nextSlide} className="p-2 rounded-full border border-gray-300 hover:bg-gray-50 text-gray-600">
                            <ChevronRight size={20} />
                        </button>
                    </div>
                </div>

                <div className="relative h-[400px] md:h-[300px] overflow-hidden rounded-2xl bg-gray-900 shadow-xl">
                    <AnimatePresence mode='wait'>
                        <motion.div
                            key={currentIndex}
                            initial={{ opacity: 0, x: 100 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -100 }}
                            transition={{ duration: 0.5 }}
                            className="absolute inset-0 flex flex-col md:flex-row"
                        >
                            {/* Image Section (Mock if no image) */}
                            <div className="w-full md:w-1/2 h-48 md:h-full bg-blue-800 relative">
                                {news[currentIndex].image ? (
                                    <img src={news[currentIndex].image} alt={news[currentIndex].title} className="w-full h-full object-cover" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-700 to-indigo-900">
                                        <span className="text-white/20 text-6xl font-bold">NEWS</span>
                                    </div>
                                )}
                                <div className="absolute top-4 left-4 bg-blue-600/90 text-white px-3 py-1 rounded text-sm font-semibold backdrop-blur-sm">
                                    {news[currentIndex].date}
                                </div>
                            </div>

                            {/* Content Section */}
                            <div className="w-full md:w-1/2 p-8 md:p-12 bg-white flex flex-col justify-center">
                                <h3 className="text-2xl font-bold text-gray-900 mb-4">{news[currentIndex].title}</h3>
                                <p className="text-gray-600 mb-8 line-clamp-3">{news[currentIndex].summary}</p>
                                <Link to={`/news/${news[currentIndex].id || 1}`} className="inline-flex items-center text-white bg-blue-900 px-6 py-3 rounded-md hover:bg-blue-800 transition-colors w-max">
                                    Read Story
                                    <ArrowRight size={16} className="ml-2" />
                                </Link>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
};

export default NewsSlider;
