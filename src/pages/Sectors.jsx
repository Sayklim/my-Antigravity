import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Layers, Factory, Plus, Edit2, Trash2 } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { useAuth } from '../context/AuthContext';

const Sectors = () => {
    const { t } = useTranslation();
    const { sectors, deleteSector, sectorsContent } = useContent();
    const { isLoggedIn } = useAuth();
    const navigate = useNavigate();

    const handleDelete = (id, e) => {
        e.preventDefault();
        e.stopPropagation();

        const confirmMsg = t('admin.deleteConfirm') || 'Are you sure you want to PERMANENTLY delete this industrial sector? This action cannot be undone.';

        if (window.confirm(confirmMsg)) {
            deleteSector(id);
        }
    };

    return (
        <div className="bg-white min-h-screen relative">
            {/* Sectors Hero Section */}
            <div className="relative h-[400px] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src={sectorsContent?.heroImage || "https://images.unsplash.com/photo-1541888946425-d81bb19480c5?q=80&w=2070&auto=format&fit=crop"}
                        alt="Manufacturing Sectors"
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
                        <Factory size={40} />
                    </motion.div>
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-blue-400 font-bold tracking-[0.3em] uppercase text-sm mb-4 block"
                    >
                        {sectorsContent?.topBadge || "ስትራቴጂካዊ የኢንዱስትሪ ዘርፎች"}
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-6xl font-black text-white"
                    >
                        {sectorsContent?.title || "ቁልፍ የኢንዱስትሪ ዘርፎች"}
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-blue-100 mt-6 text-lg max-w-2xl mx-auto font-medium leading-relaxed"
                    >
                        {sectorsContent?.subtitle || "የውጭ ምንዛሪ በሚያስገኙ እና የምርት ተኪ በሚሆኑ ስትራቴጂያዊ ዘርፎች ላይ እናተኩራለን።"}
                    </motion.p>

                    {isLoggedIn && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                        >
                            <Link to="/sectors/new">
                                <button className="mt-8 bg-blue-600 text-white px-8 py-3 rounded-2xl font-black flex items-center gap-2 mx-auto shadow-2xl shadow-blue-600/40 hover:bg-blue-500 transition-all">
                                    <Plus size={20} /> Add New Strategic Sector
                                </button>
                            </Link>
                        </motion.div>
                    )}
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 py-24 relative">
                {/* Background Technical Grid Pattern */}
                <div className="absolute inset-0 opacity-[0.5] pointer-events-none" style={{ backgroundImage: 'linear-gradient(#f1f5f9 1.5px, transparent 1.5px), linear-gradient(90deg, #f1f5f9 1.5px, transparent 1.5px)', backgroundSize: '60px 60px' }}></div>

                {sectors.length === 0 ? (
                    <div className="text-center text-gray-400 py-12 relative z-20">No sectors found.</div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 relative z-20">
                        {sectors.map((sector, idx) => (
                            <motion.div
                                key={sector.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                whileHover={{ y: -12 }}
                                className="group bg-white rounded-[2.5rem] overflow-hidden shadow-[0_20px_50px_-15px_rgba(0,0,0,0.05)] hover:shadow-[0_40px_80px_-15px_rgba(30,58,138,0.2)] transition-all duration-700 border border-gray-100 flex flex-col h-full relative"
                            >
                                {isLoggedIn && (
                                    <div className="absolute top-6 left-6 z-30 flex gap-2">
                                        <Link
                                            to={`/sectors/${sector.id}`}
                                            className="p-3 bg-white/90 backdrop-blur-md text-blue-600 rounded-xl shadow-lg hover:bg-blue-600 hover:text-white transition-all flex items-center justify-center"
                                            title="Edit Sector"
                                        >
                                            <Edit2 size={18} />
                                        </Link>
                                        <button
                                            onClick={(e) => handleDelete(sector.id, e)}
                                            className="p-3 bg-white/90 backdrop-blur-md text-red-600 rounded-xl shadow-lg hover:bg-red-600 hover:text-white transition-all"
                                            title="Delete Sector"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                )}

                                <Link to={`/sectors/${sector.id}`} className="block h-full flex flex-col">
                                    <div className="h-64 relative overflow-hidden">
                                        {sector.image ? (
                                            <img
                                                src={sector.image}
                                                alt={sector.name}
                                                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                                            />
                                        ) : (
                                            <div className="w-full h-full bg-gradient-to-br from-blue-700 to-indigo-950 flex items-center justify-center">
                                                <span className="text-white/10 text-8xl font-black italic">MIDI</span>
                                            </div>
                                        )}
                                        <div className="absolute inset-0 bg-blue-900/10 group-hover:bg-transparent transition-colors duration-500"></div>
                                        <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-md p-3 rounded-2xl text-blue-900 shadow-xl border border-white/50">
                                            <Layers size={24} strokeWidth={2.5} />
                                        </div>
                                        <div className="absolute bottom-6 left-6">
                                            <div className="bg-blue-600 text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] shadow-lg">
                                                {sectorsContent?.sectorBadge || "ስትራቴጂካዊ ዘርፍ"}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="p-10 flex flex-col flex-grow">
                                        <h3 className="text-2xl font-black mb-4 text-blue-950 group-hover:text-blue-600 transition-colors leading-tight">
                                            {sector.name}
                                        </h3>
                                        <p className="text-gray-500 mb-10 line-clamp-3 text-lg leading-relaxed flex-grow font-medium">
                                            {sector.desc}
                                        </p>
                                        <div
                                            className="inline-flex items-center gap-3 text-blue-900 font-black hover:text-blue-600 transition-all hover:gap-5 group/btn mt-auto"
                                        >
                                            {sectorsContent?.exploreBtn || "ዝርዝር መረጃ"}
                                            <ArrowRight size={20} className="group-hover/btn:translate-x-1 transition-transform" />
                                        </div>
                                    </div>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Sectors;
