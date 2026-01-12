import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import StrategicSection from '../components/StrategicSection';
import { useContent } from '../context/ContentContext';

const About = () => {
    const { t } = useTranslation();
    const { aboutContent } = useContent();

    const leaders = aboutContent?.leaders ? Object.values(aboutContent.leaders).filter(leader => leader.name) : [];

    // Guard if content is loading
    if (!aboutContent) {
        return <div className="min-h-screen flex items-center justify-center text-blue-900 font-bold">Loading...</div>; // Simplistic loader
    }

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

                {/* Leadership Team - Display all leaders */}
                {leaders.length > 0 && (
                    <div className="py-24 relative overflow-hidden">
                        {/* Background decorative glows */}
                        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-blue-50 rounded-full blur-[120px] opacity-60"></div>

                        <div className="text-center mb-16">
                            <h2 className="text-4xl font-black text-blue-950">{aboutContent?.leadershipTitle || "የአመራር ቡድን (Leadership Team)"}</h2>
                            <div className="w-24 h-2 bg-blue-600 mx-auto mt-6 rounded-full"></div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                            {leaders.map((leader, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="relative group"
                                >
                                    {/* Decorative elements */}
                                    <div className="absolute -top-6 -left-6 w-32 h-32 bg-blue-600/10 rounded-full blur-2xl"></div>
                                    <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-indigo-600/10 rounded-full blur-3xl"></div>

                                    <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-[0_40px_80px_-15px_rgba(30,58,138,0.25)] border-8 border-white relative z-10">
                                        <img
                                            src={leader.image || "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1974&auto=format&fit=crop"}
                                            alt={leader.name}
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-blue-950/60 via-transparent to-transparent"></div>
                                        <div className="absolute bottom-8 left-8 right-8 text-white">
                                            <p className="font-black text-2xl tracking-tight">{leader.name}</p>
                                            <p className="text-blue-300 font-bold uppercase tracking-widest text-xs mt-1">{leader.title}</p>
                                        </div>
                                    </div>

                                    {leader.quote && (
                                        <div className="mt-6 relative">
                                            <div className="absolute -top-4 -left-4 text-blue-100 opacity-50">
                                                <Quote size={40} fill="currentColor" />
                                            </div>
                                            <p className="text-lg text-gray-600 leading-relaxed font-medium italic pl-8">
                                                "{leader.quote}"
                                            </p>
                                        </div>
                                    )}
                                </motion.div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default About;
