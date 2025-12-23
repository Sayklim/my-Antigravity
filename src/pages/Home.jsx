import React from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowRight, TrendingUp, Users, Globe, Lightbulb } from 'lucide-react';
import { motion } from 'framer-motion';
import Partners from '../components/Partners';
import NewsSlider from '../components/NewsSlider';
import DigitalReform from '../components/DigitalReform';

const Home = () => {
    const { t } = useTranslation();

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <div className="flex flex-col">
            {/* Hero Section */}
            <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 text-white min-h-[80vh] flex items-center relative overflow-hidden px-4">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-white to-transparent"></div>

                <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10 py-20">
                    <div className="text-left">
                        <motion.span
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="inline-block px-4 py-1 rounded-full bg-blue-700/50 backdrop-blur-sm border border-blue-500 text-blue-100 text-sm font-semibold mb-6"
                        >
                            Federal Democratic Republic of Ethiopia
                        </motion.span>
                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
                        >
                            {t('hero.title')}
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.4 }}
                            className="text-xl text-blue-100 mb-10 leading-relaxed max-w-2xl"
                        >
                            {t('hero.subtitle')}
                        </motion.p>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6 }}
                            className="flex flex-wrap gap-4"
                        >
                            <a href="/sectors" className="px-8 py-4 bg-white text-blue-900 rounded-full font-bold text-lg hover:bg-blue-50 hover:scale-105 transition-all shadow-xl flex items-center">
                                {t('hero.cta')}
                                <ArrowRight className="ml-2" />
                            </a>
                            <a href="/about" className="px-8 py-4 bg-transparent border-2 border-white/30 text-white rounded-full font-bold text-lg hover:bg-white/10 transition-all">
                                {t('hero.secondary_cta')}
                            </a>
                        </motion.div>
                    </div>

                    {/* Abstract Graphic / Placeholder for Image */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1 }}
                        className="hidden lg:block relative"
                    >
                        <div className="w-full aspect-square rounded-full bg-gradient-to-tr from-blue-500 to-cyan-400 opacity-20 blur-3xl absolute -top-10 -right-10 animate-pulse"></div>
                        <div className="border-4 border-white/10 rounded-2xl p-8 backdrop-blur-sm bg-white/5 relative z-10 transform rotate-3 hover:rotate-0 transition-transform duration-500">
                            <div className="bg-white/10 h-64 rounded-xl flex items-center justify-center">
                                <TrendingUp size={64} className="text-blue-300" />
                            </div>
                            <div className="mt-6 space-y-3">
                                <div className="h-4 bg-white/20 rounded w-3/4"></div>
                                <div className="h-4 bg-white/10 rounded w-1/2"></div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Stats / Impact Section */}
            <section className="py-20 -mt-20 relative z-20 px-4">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="grid grid-cols-1 md:grid-cols-3 gap-8"
                    >
                        <div className="bg-white p-8 rounded-2xl shadow-xl hover:-translate-y-2 transition-transform border border-gray-100">
                            <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mb-6">
                                <Users size={28} />
                            </div>
                            <h3 className="text-4xl font-bold text-gray-900 mb-2">10M+</h3>
                            <p className="text-gray-500 font-medium">Jobs Created in Manufacturing</p>
                        </div>
                        <div className="bg-white p-8 rounded-2xl shadow-xl hover:-translate-y-2 transition-transform border border-gray-100">
                            <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-6">
                                <Globe size={28} />
                            </div>
                            <h3 className="text-4xl font-bold text-gray-900 mb-2">$500M+</h3>
                            <p className="text-gray-500 font-medium">Annual Export Revenue</p>
                        </div>
                        <div className="bg-white p-8 rounded-2xl shadow-xl hover:-translate-y-2 transition-transform border border-gray-100">
                            <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 mb-6">
                                <Lightbulb size={28} />
                            </div>
                            <h3 className="text-4xl font-bold text-gray-900 mb-2">50+</h3>
                            <p className="text-gray-500 font-medium">Industrial Parks Supported</p>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Mission & Vision Preview */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <span className="text-blue-600 font-bold tracking-wider uppercase">Strategic Direction</span>
                    <h2 className="text-4xl font-bold mt-2 mb-12 text-gray-900">{t('about.title')}</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-left">
                        <div className="bg-white p-8 rounded-2xl shadow-sm border-l-4 border-blue-600">
                            <h3 className="text-2xl font-bold mb-4">{t('about.mission_title')}</h3>
                            <p className="text-gray-600 text-lg leading-relaxed">{t('about.mission_desc')}</p>
                        </div>
                        <div className="bg-white p-8 rounded-2xl shadow-sm border-l-4 border-indigo-600">
                            <h3 className="text-2xl font-bold mb-4">{t('about.vision_title')}</h3>
                            <p className="text-gray-600 text-lg leading-relaxed">{t('about.vision_desc')}</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Digital Reform Section */}
            <DigitalReform />

            {/* Latest News Slider */}
            <NewsSlider />

            {/* Partners Section */}
            <Partners />
        </div>
    );
};

export default Home;
