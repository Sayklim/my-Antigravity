import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';

const slides = [
    {
        id: 1,
        title: "የኢትዮጵያን የአምራች ዘርፍ እናዘምናለን",
        subtitle: "በቴክኖሎጂ ሽግግር እና በፈጠራ የሀገራችንን የኢንዱስትሪ አቅም ወደ ላቀ ደረጃ እናሸጋግራለን።",
        image: new URL('../assets/hero-1.png', import.meta.url).href,
        cta: "ተጨማሪ ያንብቡ",
        secondaryCta: "አገልግሎቶቻችን",
        link: "/about",
        secondaryLink: "/sectors"
    },
    {
        id: 2,
        title: "ለትውልድ የሚተርፍ የኢንዱስትሪ መሰረት",
        subtitle: "ዘላቂነት ያለው እና ለአከባቢ ጥበቃ ትኩረት የሚሰጥ የአመራረት ስርዓትን በመዘርጋት ተወዳዳሪነታችንን እናረጋግጣለን።",
        image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop",
        cta: "ዘርፎችን ይጎብኙ",
        secondaryCta: "ያግኙን",
        link: "/sectors",
        secondaryLink: "/contact"
    },
    {
        id: 3,
        title: "ዲጂታል ትራንስፎርሜሽን በኢንዱስትሪው",
        subtitle: "ስማርት ኢንዱስትሪዎችን በመገንባት እና ዲጂታል አሰራርን በማስፈን ቅልጥፍናን እናሳድጋለን።",
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop",
        cta: "ተነሳሽነታችን",
        secondaryCta: "ዜናዎች",
        link: "/digital-reform",
        secondaryLink: "/news"
    }
];

const HeroSlider = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [direction, setDirection] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            nextSlide();
        }, 8000);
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
                opacity: { duration: 0.8 }
            }
        },
        exit: (direction) => ({
            x: direction < 0 ? '5%' : '-5%',
            opacity: 0,
            transition: {
                x: { type: "spring", stiffness: 100, damping: 20 },
                opacity: { duration: 0.6 }
            }
        })
    };

    return (
        <section className="relative h-[90vh] w-full overflow-hidden bg-blue-950">
            {/* Slide Counter - Premium Editorial Feel */}
            <div className="absolute top-10 right-10 z-30 flex items-center gap-4 text-white font-black text-xl">
                <span className="text-blue-400">0{currentIndex + 1}</span>
                <div className="w-12 h-[2px] bg-white/20"></div>
                <span className="text-white/40">0{slides.length}</span>
            </div>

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
                            initial={{ scale: 1.2 }}
                            animate={{ scale: 1 }}
                            transition={{ duration: 8, ease: "easeOut" }}
                            className="absolute inset-0 bg-cover bg-center"
                            style={{ backgroundImage: `url(${slides[currentIndex].image})` }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-950 via-blue-950/40 to-transparent"></div>
                        <div className="absolute inset-0 bg-gradient-to-t from-blue-950/80 via-transparent to-transparent"></div>
                        <div className="absolute inset-0 bg-blue-900/10 backdrop-blur-[1px]"></div>
                    </div>

                    {/* Content */}
                    <div className="relative h-full max-w-7xl mx-auto px-4 flex items-center z-20">
                        <div className="max-w-4xl">
                            <motion.div
                                initial={{ opacity: 0, y: 40 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4, duration: 1, ease: "easeOut" }}
                            >
                                <div className="flex items-center gap-3 mb-8">
                                    <div className="w-10 h-[2px] bg-blue-500"></div>
                                    <span className="px-5 py-1.5 rounded-full bg-blue-600/20 backdrop-blur-xl border border-blue-400/30 text-blue-200 text-xs font-black tracking-[0.3em] uppercase">
                                        Producer Industry Development Institute
                                    </span>
                                </div>

                                <h1 className="text-5xl md:text-8xl font-black text-white mb-8 leading-[1.05] tracking-tight">
                                    {slides[currentIndex].title}
                                </h1>

                                <p className="text-xl md:text-2xl text-blue-100/80 mb-12 leading-relaxed font-medium max-w-2xl">
                                    {slides[currentIndex].subtitle}
                                </p>

                                <div className="flex flex-wrap gap-6 items-center">
                                    <Link
                                        to={slides[currentIndex].link}
                                        className="px-12 py-5 bg-white text-blue-950 rounded-2xl font-black text-lg shadow-[0_20px_50px_-10px_rgba(30,58,138,0.5)] flex items-center group transition-all hover:translate-y-[-4px] hover:shadow-[0_25px_60px_-10px_rgba(30,58,138,0.6)] active:scale-95"
                                    >
                                        {slides[currentIndex].cta}
                                        <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform duration-300" />
                                    </Link>
                                    <Link
                                        to={slides[currentIndex].secondaryLink || "/contact"}
                                        className="px-12 py-5 bg-blue-950/30 border-2 border-white/20 text-white rounded-2xl font-black text-lg backdrop-blur-md transition-all hover:bg-white/10 hover:border-white/40 active:scale-95 flex items-center gap-3"
                                    >
                                        <Activity size={20} className="text-blue-400" />
                                        {slides[currentIndex].secondaryCta}
                                    </Link>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </motion.div>
            </AnimatePresence>

            {/* Navigation Controls - High End Glassmorphism */}
            <div className="absolute bottom-12 right-12 flex items-center gap-5 z-40">
                <button
                    onClick={prevSlide}
                    className="group p-5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-white backdrop-blur-xl transition-all shadow-2xl"
                >
                    <ChevronLeft size={28} className="group-hover:-translate-x-2 transition-transform duration-300" />
                </button>
                <button
                    onClick={nextSlide}
                    className="group p-5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-white backdrop-blur-xl transition-all shadow-2xl"
                >
                    <ChevronRight size={28} className="group-hover:translate-x-2 transition-transform duration-300" />
                </button>
            </div>

            {/* Premium Animated Progress Indicators */}
            <div className="absolute bottom-12 left-12 flex items-center gap-4 z-40">
                {slides.map((_, idx) => (
                    <button
                        key={idx}
                        onClick={() => {
                            setDirection(idx > currentIndex ? 1 : -1);
                            setCurrentIndex(idx);
                        }}
                        className="group relative h-10 w-2 flex items-center"
                    >
                        <div className={`h-full transition-all duration-700 rounded-full bg-white ${currentIndex === idx ? 'opacity-100 scale-y-100' : 'opacity-20 scale-y-50 group-hover:opacity-40'}`} style={{ width: '2px' }}></div>
                        {currentIndex === idx && (
                            <motion.div
                                layoutId="activeDot"
                                className="absolute -left-1 w-4 h-4 rounded-full bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.8)]"
                            />
                        )}
                    </button>
                ))}
            </div>
        </section>
    );
};

export default HeroSlider;
