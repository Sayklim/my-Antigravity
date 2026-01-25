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
        return <div className="min-h-screen flex items-center justify-center text-blue-900 font-bold">በመጫን ላይ... (Loading)</div>; // Simplistic loader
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
                    <div className="absolute inset-0 bg-blue-950/85 backdrop-blur-sm"></div>
                </div>

                {/* Technical Grid Pattern Overlay */}
                <div className="absolute inset-0 opacity-[0.1] z-10" style={{ backgroundImage: 'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)', backgroundSize: '50px 50px' }}></div>

                <div className="relative z-20 text-center px-4">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="mb-6 inline-flex p-4 bg-white/10 rounded-[2rem] backdrop-blur-md border border-white/20 text-white"
                    >
                        <Quote size={40} />
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-6xl font-black text-white"
                    >
                        {t('about.title')}
                    </motion.h1>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 relative">
                {/* Strategic Section - Integrated with Grid Background */}
                <div className="relative z-10 bg-white -mt-8 rounded-[2.5rem] shadow-2xl overflow-hidden border border-gray-100">
                    <StrategicSection />
                </div>

                {/* Leadership Team - Dynamic Hierarchy */}
                {leaders.length > 0 && (
                    <div className="py-24 relative overflow-hidden">
                        {/* Background decorative glows */}
                        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-blue-50/50 rounded-full blur-[120px] opacity-60"></div>

                        <div className="text-center mb-16 px-4">
                            <h2 className="text-4xl md:text-5xl font-black text-blue-950 tracking-tight">
                                {aboutContent?.leadershipTitle || "የተቋሙ አመራሮች"}
                            </h2>
                            <div className="w-24 h-2 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto mt-6 rounded-full shadow-lg shadow-blue-600/20"></div>
                        </div>

                        <div className="flex flex-col gap-12 max-w-6xl mx-auto">
                            {/* Top Tier: Director General */}
                            {aboutContent?.leaders?.director?.name && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    className="relative group w-full max-w-3xl mx-auto"
                                >
                                    <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-[0_30px_70px_-20px_rgba(30,58,138,0.15)] border border-blue-50/50 flex flex-col md:flex-row items-center gap-10">
                                        <div className="w-56 h-72 rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white shrink-0 relative order-2 md:order-1">
                                            <img
                                                src={aboutContent.leaders.director.image || "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1974&auto=format&fit=crop"}
                                                alt={aboutContent.leaders.director.name}
                                                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                                            />
                                        </div>
                                        <div className="flex-grow text-center md:text-left order-1 md:order-2">
                                            <div className="inline-block px-4 py-1.5 rounded-full bg-blue-50 text-blue-600 text-[10px] font-black uppercase tracking-widest mb-4">
                                                {aboutContent.leaders.director.title || "ዋና ዳይሬክተር (Director General)"}
                                            </div>
                                            <h3 className="text-3xl font-black text-blue-950 mb-4">{aboutContent.leaders.director.name}</h3>
                                            <div className="relative p-6 bg-slate-50 rounded-2xl italic text-slate-600 text-sm font-medium leading-relaxed group-hover:bg-blue-50/50 transition-colors">
                                                <Quote size={24} className="absolute -top-3 -left-3 text-blue-200" fill="currentColor" />
                                                "{aboutContent.leaders.director.quote || "የኢትዮጵያን የኢንዱስትሪ ዘርፍ ወደ ተሻለ ደረጃ ለማሸጋገር በትጋት እየሰራን ነው።"}"
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            )}

                            {/* Second Tier Grids */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-4 justify-items-center">
                                {leaders.filter(l => l.name !== aboutContent?.leaders?.director?.name).map((leader, idx) => (
                                    <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, y: 30 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: idx * 0.1 }}
                                        className="relative group w-full max-w-[280px] text-center"
                                    >
                                        <div className="aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-xl border-4 border-white relative z-10 transition-transform duration-500 group-hover:-translate-y-2">
                                            <img
                                                src={leader.image || "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1974&auto=format&fit=crop"}
                                                alt={leader.name}
                                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-blue-950/90 via-blue-950/20 to-transparent"></div>
                                            <div className="absolute bottom-6 left-4 right-4 text-white">
                                                <p className="font-black text-lg tracking-tight leading-tight mb-1">{leader.name}</p>
                                                <p className="text-blue-300 font-bold uppercase tracking-widest text-[9px]">{leader.title}</p>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* Content ends here */}
            </div>
        </div>
    );
};

export default About;
