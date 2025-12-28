import React, { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { useContent } from '../../context/ContentContext';

const SectorDetail = () => {
    const { id } = useParams();
    const { sectors } = useContent();

    const sector = useMemo(() => sectors.find(s => s.id === id), [sectors, id]);

    if (!sector) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Sector Not Found</h2>
                <Link to="/sectors" className="text-blue-600 hover:underline">Back to Sectors</Link>
            </div>
        )
    }

    return (
        <div className="max-w-7xl mx-auto px-4 py-12">
            <Link to="/sectors" className="inline-flex items-center text-blue-600 hover:underline mb-8 font-bold group">
                <ArrowLeft size={18} className="mr-2 group-hover:-translate-x-1 transition-transform" />
                ወደ ዘርፎች ዝርዝር ይመለሱ
            </Link>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-[3rem] p-10 md:p-16 shadow-[0_30px_70px_-15px_rgba(30,58,138,0.1)] border border-gray-100 overflow-hidden"
            >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* Left side: Information */}
                    <div>
                        <motion.span
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4 block"
                        >
                            የዘርፍ ዝርዝር መረጃ
                        </motion.span>
                        <h1 className="text-4xl md:text-5xl font-extrabold mt-2 mb-8 text-blue-950 leading-tight">{sector.name}</h1>
                        <p className="text-xl text-gray-600 mb-10 leading-relaxed font-medium">
                            {sector.desc}
                            {' '}
                            እና ለሀገራዊ ኢኮኖሚ ዕድገት ያለው ከፍተኛ ሚና እንዲሁም የወደፊት ስትራቴጂካዊ ጠቀሜታ ያለው ዘርፍ ነው።
                        </p>

                        <div className="flex flex-wrap gap-4">
                            <div className="px-6 py-3 bg-blue-50 text-blue-700 rounded-2xl font-bold text-sm border border-blue-100">
                                ስትራቴጂካዊ ዘርፍ
                            </div>
                            <div className="px-6 py-3 bg-green-50 text-green-700 rounded-2xl font-bold text-sm border border-green-100">
                                ከፍተኛ ዕድገት
                            </div>
                        </div>
                    </div>

                    {/* Right side: Image */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                        className="relative group h-[400px] md:h-[500px]"
                    >
                        <div className="absolute inset-0 bg-blue-600 rounded-[2.5rem] rotate-3 opacity-10 group-hover:rotate-6 transition-transform"></div>
                        <div className="absolute inset-0 bg-indigo-600 rounded-[2.5rem] -rotate-3 opacity-10 group-hover:-rotate-6 transition-transform delay-75"></div>
                        <div className="relative h-full w-full rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/20">
                            {sector.image ? (
                                <img
                                    src={sector.image}
                                    alt={sector.name}
                                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                                />
                            ) : (
                                <div className="w-full h-full bg-gradient-to-br from-blue-700 to-indigo-900 flex items-center justify-center">
                                    <span className="text-white/20 text-8xl font-black italic">MIDI</span>
                                </div>
                            )}
                            <div className="absolute inset-0 bg-blue-900/10 group-hover:bg-transparent transition-colors duration-500"></div>
                        </div>
                    </motion.div>
                </div>

                {/* Bottom section: Stats and Sub-sectors */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-20 pt-20 border-t border-gray-100">
                    <div className="bg-gray-50/50 p-10 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                        <h3 className="text-2xl font-bold mb-8 text-blue-950 flex items-center gap-3">
                            <CheckCircle className="text-blue-600" />
                            ንዑስ ዘርፎች እና ትኩረት የሚሹ መስኮች
                        </h3>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            {sector.subSectors && sector.subSectors.length > 0 ? (
                                sector.subSectors.map((item, idx) => (
                                    <motion.li
                                        key={idx}
                                        whileHover={{ x: 5 }}
                                        className="flex items-center text-gray-700 font-bold bg-white p-4 rounded-xl border border-gray-100 shadow-sm"
                                    >
                                        <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                                        {item}
                                    </motion.li>
                                ))
                            ) : (
                                <p className="text-gray-500 italic col-span-2">No specific sub-sectors listed.</p>
                            )}
                        </ul>
                    </div>

                    <div className="bg-blue-900 p-10 rounded-[2rem] shadow-2xl relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-8 opacity-[0.05] pointer-events-none group-hover:scale-110 transition-transform">
                            <CheckCircle size={150} />
                        </div>
                        <h3 className="text-2xl font-bold mb-8 text-white">ቁልፍ ስታቲስቲክስ</h3>
                        <div className="grid grid-cols-2 gap-6">
                            <div className="p-6 bg-white/10 backdrop-blur-md rounded-2xl border border-white/10">
                                <p className="text-blue-200 text-sm font-bold uppercase tracking-wider mb-2">አማካይ ዕድገት</p>
                                <p className="text-3xl font-black text-white">8.5%</p>
                            </div>
                            <div className="p-6 bg-white/10 backdrop-blur-md rounded-2xl border border-white/10">
                                <p className="text-blue-200 text-sm font-bold uppercase tracking-wider mb-2">የወጪ ንግድ ዋጋ</p>
                                <p className="text-3xl font-black text-white">$120M</p>
                            </div>
                            <div className="p-6 bg-white/10 backdrop-blur-md rounded-2xl border border-white/10">
                                <p className="text-blue-200 text-sm font-bold uppercase tracking-wider mb-2">የስራ ዕድል</p>
                                <p className="text-3xl font-black text-white">50K+</p>
                            </div>
                            <div className="p-6 bg-white/10 backdrop-blur-md rounded-2xl border border-white/10">
                                <p className="text-blue-200 text-sm font-bold uppercase tracking-wider mb-2">የፕሮጀክቶች ብዛት</p>
                                <p className="text-3xl font-black text-white">12+</p>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default SectorDetail;
