import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useContent } from '../context/ContentContext';
import { api } from '../utils/api';

const HeroSlider = () => {
    const { homeContent } = useContent();

    // Guard clause: if content is not loaded yet or structure is missing
    if (!homeContent || !homeContent.hero) {
        return null; // Or a loading skeleton
    }

    const slides = homeContent.hero;
    const [currentIndex, setCurrentIndex] = useState(0);
    const [direction, setDirection] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            nextSlide();
        }, 12000);
        return () => clearInterval(timer);
    }, [currentIndex]);

    const nextSlide = () => {
        setDirection(1);
        setCurrentIndex((prev) => (prev + 1) % slides.length);
    };

    const prevSlide = () => {
        setDirection(-1);
        setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
    };

    const variants = {
        enter: (direction) => ({
            x: direction > 0 ? '5%' : '-5%',
            opacity: 0,
        }),
        center: {
            x: 0,
            opacity: 1,
            transition: {
                x: { type: "spring", stiffness: 100, damping: 20 },
                opacity: { duration: 0.5 } // Faster opacity transition
            }
        },
        exit: (direction) => ({
            x: direction < 0 ? '3%' : '-3%', // Reduced departure distance
            opacity: 0,
            transition: {
                x: { duration: 0.4 }, // Simplify exit for performance
                opacity: { duration: 0.4 }
            }
        })
    };

    return (
        <section className="relative h-[85vh] md:h-[75vh] w-full overflow-hidden bg-blue-950">
            {/* Technical Grid Pattern Overlay */}
            <div className="absolute inset-0 opacity-[0.05] z-10 pointer-events-none" style={{ backgroundImage: 'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)', backgroundSize: '60px 60px' }}></div>

            <AnimatePresence initial={false} custom={direction} mode="wait">
                <motion.div
                    key={currentIndex}
                    custom={direction}
                    variants={variants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    className="absolute inset-0 w-full h-full"
                >
                    {/* Background Image with Zoom and Multi-layer Overlays */}
                    <div className="absolute inset-0 overflow-hidden">
                        <motion.div
                            initial={{ scale: 1.05 }}
                            animate={{ scale: 1 }}
                            transition={{ duration: 10, ease: "easeOut" }}
                            className="absolute inset-0 bg-cover bg-center will-change-transform" // Hardware acceleration
                            style={{ backgroundImage: `url(${api.getImageUrl(slides[currentIndex].image)})` }}
                            loading={currentIndex === 0 ? "eager" : "lazy"} // Priority for first slide
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-950 via-blue-950/40 to-transparent"></div>
                        <div className="absolute inset-0 bg-gradient-to-t from-blue-950/80 via-transparent to-transparent"></div>
                    </div>

                    {/* Content */}
                    <div className="relative h-full max-w-7xl mx-auto px-4 flex items-center z-20">
                        <div className="max-w-4xl py-20 pb-32">
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
                            >
                                <div className="flex items-center gap-3 mb-6">
                                    <span className="px-4 py-1.5 rounded-full bg-blue-600/20 backdrop-blur-md border border-blue-400/30 text-blue-200 text-[10px] md:text-xs font-black tracking-[0.1em] uppercase">
                                        {homeContent.settings?.heroTitle || "የኢትዮጵያ የማምረት ኢንዱስትሪ ልማት ኢንስቲትዩት"}
                                    </span>
                                </div>

                                <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight tracking-tight">
                                    {slides[currentIndex].title}
                                </h1>

                                <p className="text-lg md:text-xl text-blue-100/80 mb-8 leading-relaxed font-medium max-w-2xl">
                                    {slides[currentIndex].subtitle}
                                </p>

                                <div className="flex flex-wrap gap-4 items-center">
                                    <Link
                                        to={slides[currentIndex].link}
                                        className="px-8 py-4 bg-white text-blue-950 rounded-xl font-black text-base shadow-[0_20px_50px_-10px_rgba(30,58,138,0.5)] flex items-center group transition-all hover:translate-y-[-2px] active:scale-95"
                                    >
                                        {slides[currentIndex].cta}
                                        <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                                    </Link>
                                    <Link
                                        to={slides[currentIndex].secondaryLink || "/contact"}
                                        className="px-8 py-4 bg-blue-950/30 border border-white/20 text-white rounded-xl font-black text-base backdrop-blur-md transition-all hover:bg-white/10 active:scale-95 flex items-center gap-2"
                                    >
                                        <Activity size={18} className="text-blue-400" />
                                        {slides[currentIndex].secondaryCta}
                                    </Link>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </motion.div>
            </AnimatePresence>

            {/* Bottom Controls Container */}
            <div className="absolute bottom-8 right-8 left-8 flex justify-between items-end z-40 max-w-7xl mx-auto">
                {/* Premium Animated Progress Indicators */}
                <div className="flex items-center gap-3">
                    {slides.map((_, idx) => (
                        <button
                            key={idx}
                            onClick={() => {
                                setDirection(idx > currentIndex ? 1 : -1);
                                setCurrentIndex(idx);
                            }}
                            className="group relative h-8 w-2 flex items-center"
                        >
                            <div className={`h-full transition-all duration-700 rounded-full bg-white ${currentIndex === idx ? 'opacity-100 scale-y-100' : 'opacity-20 scale-y-50 group-hover:opacity-40'} `} style={{ width: '2px' }}></div>
                            {currentIndex === idx && (
                                <motion.div
                                    layoutId="activeDot"
                                    className="absolute -left-1 w-4 h-4 rounded-full bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.8)]"
                                />
                            )}
                        </button>
                    ))}
                </div>

                <div className="flex items-center gap-6">
                    {/* Slide Counter */}
                    <div className="hidden md:flex items-center gap-4 text-white font-black text-lg">
                        <span className="text-blue-400">0{currentIndex + 1}</span>
                        <div className="w-8 h-[2px] bg-white/20"></div>
                        <span className="text-white/40">0{slides.length}</span>
                    </div>

                    {/* Navigation Controls */}
                    <div className="flex items-center gap-3">
                        <button
                            onClick={prevSlide}
                            className="group p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-white backdrop-blur-md transition-all shadow-xl"
                        >
                            <ChevronLeft size={24} className="group-hover:-translate-x-1 transition-transform duration-300" />
                        </button>
                        <button
                            onClick={nextSlide}
                            className="group p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-white backdrop-blur-md transition-all shadow-xl"
                        >
                            <ChevronRight size={24} className="group-hover:translate-x-1 transition-transform duration-300" />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroSlider;
