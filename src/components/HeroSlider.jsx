import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const slides = [
    {
        id: 1,
        title: "የኢትዮጵያን የአምራች ዘርፍ እናዘምናለን",
        subtitle: "በቴክኖሎጂ ሽግግር እና በፈጠራ የሀገራችንን የኢንዱስትሪ አቅም ወደ ላቀ ደረጃ እናሸጋግራለን።",
        image: new URL('../assets/hero-1.png', import.meta.url).href,
        cta: "ተጨማሪ ያንብቡ",
        secondaryCta: "አገልግሎቶቻችን",
        link: "/about"
    },
    {
        id: 2,
        title: "ለትውልድ የሚተርፍ የኢንዱስትሪ መሰረት",
        subtitle: "ዘላቂነት ያለው እና ለአከባቢ ጥበቃ ትኩረት የሚሰጥ የአመራረት ስርዓትን በመዘርጋት ተወዳዳሪነታችንን እናረጋግጣለን።",
        image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop",
        cta: "ዘርፎችን ይጎብኙ",
        secondaryCta: "ያግኙን",
        link: "/sectors"
    },
    {
        id: 3,
        title: "ዲጂታል ትራንስፎርሜሽን በኢንዱስትሪው",
        subtitle: "ስማርት ኢንዱስትሪዎችን በመገንባት እና ዲጂታል አሰራርን በማስፈን ቅልጥፍናን እናሳድጋለን።",
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop",
        cta: "ተነሳሽነታችን",
        secondaryCta: "ዜናዎች",
        link: "/digital-reform"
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
            x: direction > 0 ? '100%' : '-100%',
            opacity: 0,
            scale: 1.1
        }),
        center: {
            x: 0,
            opacity: 1,
            scale: 1,
            transition: {
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.6 },
                scale: { duration: 10, ease: "linear" } // Slow zoom effect while centered
            }
        },
        exit: (direction) => ({
            x: direction < 0 ? '100%' : '-100%',
            opacity: 0,
            transition: {
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.4 }
            }
        })
    };

    return (
        <section className="relative h-[85vh] w-full overflow-hidden bg-gray-900">
            <AnimatePresence initial={false} custom={direction}>
                <motion.div
                    key={currentIndex}
                    custom={direction}
                    variants={variants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    className="absolute inset-0 w-full h-full"
                >
                    {/* Background Image with Overlay */}
                    <div
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-[10000ms]"
                        style={{
                            backgroundImage: `url(${slides[currentIndex].image})`,
                        }}
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-blue-900/40 to-transparent"></div>
                        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent to-transparent"></div>
                    </div>

                    {/* Content */}
                    <div className="relative h-full max-w-7xl mx-auto px-4 flex items-center z-10">
                        <div className="max-w-3xl">
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3, duration: 0.8 }}
                            >
                                <span className="inline-block px-4 py-1 rounded-full bg-blue-600/30 backdrop-blur-md border border-blue-400/30 text-blue-100 text-sm font-bold mb-6 tracking-widest uppercase">
                                    የኢትዮጵያ ፌዴራላዊ ዴሞክራሲያዊ ሪፐብሊክ
                                </span>
                                <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-[1.15]">
                                    {slides[currentIndex].title}
                                </h1>
                                <p className="text-xl md:text-2xl text-blue-50 mb-10 leading-relaxed font-medium opacity-90">
                                    {slides[currentIndex].subtitle}
                                </p>
                                <div className="flex flex-wrap gap-5">
                                    <Link
                                        to={slides[currentIndex].link}
                                        className="px-10 py-4 bg-white text-blue-900 rounded-full font-bold text-lg shadow-2xl flex items-center transition-all hover:scale-105 hover:bg-slate-50 active:scale-95"
                                    >
                                        {slides[currentIndex].cta}
                                        <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                                    </Link>
                                    <Link
                                        to="/contact"
                                        className="px-10 py-4 bg-transparent border-2 border-white/40 text-white rounded-full font-bold text-lg backdrop-blur-sm transition-all hover:bg-white/10 active:scale-95"
                                    >
                                        {slides[currentIndex].secondaryCta}
                                    </Link>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </motion.div>
            </AnimatePresence>

            {/* Navigation Controls */}
            <div className="absolute bottom-10 right-10 flex items-center space-x-4 z-30">
                <button
                    onClick={prevSlide}
                    className="group p-4 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full text-white backdrop-blur-md transition-all"
                >
                    <ChevronLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
                </button>
                <button
                    onClick={nextSlide}
                    className="group p-4 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full text-white backdrop-blur-md transition-all"
                >
                    <ChevronRight size={24} className="group-hover:translate-x-1 transition-transform" />
                </button>
            </div>

            {/* Slide Indicators */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex space-x-3 z-30">
                {slides.map((_, idx) => (
                    <button
                        key={idx}
                        onClick={() => {
                            setDirection(idx > currentIndex ? 1 : -1);
                            setCurrentIndex(idx);
                        }}
                        className={`h-1.5 transition-all duration-500 rounded-full ${currentIndex === idx ? 'w-12 bg-white' : 'w-4 bg-white/30'
                            }`}
                    />
                ))}
            </div>
        </section>
    );
};

export default HeroSlider;
