import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import StrategicSection from '../components/StrategicSection';

const About = () => {
    const { t } = useTranslation();

    return (
        <div className="flex flex-col bg-white">
            {/* Premium Hero Section */}
            <div className="relative h-[400px] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop"
                        alt="MIDI Headquarters"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-blue-950/80 backdrop-blur-[2px]"></div>
                </div>

                {/* Technical Grid Pattern Overlay */}
                <div className="absolute inset-0 opacity-[0.1] z-10" style={{ backgroundImage: 'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)', backgroundSize: '50px 50px' }}></div>

                <div className="relative z-20 text-center px-4">
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-blue-400 font-bold tracking-[0.3em] uppercase text-sm mb-4 block"
                    >
                        የኢትዮጵያ አምራች ኢንዱስትሪ ልማት ኢንስቲትዩት
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-6xl font-black text-white mb-6"
                    >
                        {t('about.title')}
                    </motion.h1>
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: 100 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                        className="h-2 bg-blue-600 mx-auto rounded-full"
                    ></motion.div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 relative">
                {/* Strategic Section - Integrated with Grid Background */}
                <div className="relative z-10 bg-white -mt-10 rounded-[3rem] shadow-2xl overflow-hidden border border-gray-100">
                    <StrategicSection />
                </div>

                {/* Director Message - Premium Segment */}
                <div className="py-24 relative overflow-hidden">
                    {/* Background decorative glows */}
                    <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-blue-50 rounded-full blur-[120px] opacity-60"></div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center relative z-10">
                        {/* Photo Side */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="lg:col-span-5"
                        >
                            <div className="relative">
                                {/* Decorative elements */}
                                <div className="absolute -top-6 -left-6 w-32 h-32 bg-blue-600/10 rounded-full blur-2xl"></div>
                                <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-indigo-600/10 rounded-full blur-3xl"></div>

                                <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-[0_40px_80px_-15px_rgba(30,58,138,0.25)] border-8 border-white relative z-10">
                                    <img
                                        src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1974&auto=format&fit=crop"
                                        alt="Director General"
                                        className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-blue-950/60 via-transparent to-transparent"></div>
                                    <div className="absolute bottom-8 left-8 right-8 text-white">
                                        <p className="font-black text-2xl tracking-tight">ዶ/ር መላኩ አለበል</p>
                                        <p className="text-blue-300 font-bold uppercase tracking-widest text-xs mt-1">የኢንዱስትሪ ሚኒስትር</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Text Side */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="lg:col-span-7"
                        >
                            <div className="relative">
                                <div className="absolute -top-10 -left-10 text-blue-100 opacity-50">
                                    <Quote size={80} fill="currentColor" />
                                </div>
                                <h3 className="text-4xl font-extrabold text-blue-950 mb-8 relative z-10 leading-tight">
                                    የተቋሙ ዋና ዳይሬክተር መልእክት
                                </h3>
                                <p className="text-2xl text-gray-600 leading-relaxed font-medium italic mb-10 border-l-4 border-blue-600 pl-8">
                                    "ወደ ኢንዱስትሪ ለውጥ በምናደርገው ጉዞ፣ MIDI ፈጠራ የሚበቅልበትን አካባቢ ለመፍጠር ቁርጠኛ ነው። እንደ ጨርቃጨርቅ፣ ቆዳ እና ኢንጂነሪንግ ባሉ ቁልፍ ዘርፎች ላይ የምናደርገው ትኩረት ለኢኮኖሚ ዕድገት ብቻ ሳይሆን ለሚሊዮን ኢትዮጵያውያን ዘላቂ የኑሮ ዋስትናን ለመፍጠር ጭምር ነው።"
                                </p>

                                <div className="space-y-6">
                                    <p className="text-lg text-gray-500 leading-relaxed">
                                        ተቋማችን የአምራች ዘርፉን የመፈጸም አቅም ለማሳደግ እና የቴክኖሎጂ ሽግግርን ለማፋጠን ሌት ተቀን እየሰራ ይገኛል። ባለሀብቶች እና አጋሮች በዚህ የለውጥ ጉዞ ላይ አብረውን እንዲሆኑ ጥሪያችንን እናቀርባለን።
                                    </p>

                                    <div className="pt-8">
                                        <div className="font-signature text-4xl text-blue-900 opacity-80 mb-2">Melaku Alebel</div>
                                        <div className="h-1 w-24 bg-blue-600 rounded-full"></div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
