import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Layers, Factory, Plus, Edit2, Trash2 } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { useAuth } from '../context/AuthContext';
import { api } from '../utils/api';

const Sectors = () => {
    const { t, i18n } = useTranslation();
    const { sectors, deleteSector, sectorsContent } = useContent();
    const { isLoggedIn } = useAuth();
    const navigate = useNavigate();

    const handleDelete = (id, e) => {
        e.preventDefault();
        e.stopPropagation();

        const confirmMsg = t('admin.deleteConfirm') || 'ይህንን የኢንዱስትሪ ዘርፍ በቋሚነት መሰረዝ እንደሚፈልጉ እርግጠኛ ነዎት? ይህ እርምጃ ሊመለስ አይችልም።';

        if (window.confirm(confirmMsg)) {
            deleteSector(id);
        }
    };

    return (
        <div className="bg-white min-h-screen relative">
            {/* Sectors Hero Section */}
            <div className="relative h-[300px] flex items-center justify-center overflow-hidden">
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
                        className="mb-4 inline-flex p-3 bg-white/10 rounded-2xl backdrop-blur-md border border-white/20 text-white"
                    >
                        <Factory size={32} />
                    </motion.div>
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-blue-400 font-bold tracking-[0.3em] uppercase text-xs mb-3 block"
                    >
                        {sectorsContent?.topBadge || "ስትራቴጂካዊ የኢንዱስትሪ ዘርፎች"}
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-3xl md:text-5xl font-black text-white"
                    >
                        {sectorsContent?.title || "ቁልፍ የኢንዱስትሪ ዘርፎች"}
                    </motion.h1>

                    {isLoggedIn && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                        >
                            <Link to="/sectors/new">
                                <button className="mt-6 bg-blue-600 text-white px-6 py-2 rounded-xl font-black flex items-center gap-2 mx-auto shadow-xl shadow-blue-600/40 hover:bg-blue-500 transition-all text-sm">
                                    <Plus size={18} /> አዲስ ዘርፍ ጨምር (Add New)
                                </button>
                            </Link>
                        </motion.div>
                    )}
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 py-12 relative">
                {/* Background Technical Grid Pattern */}
                <div className="absolute inset-0 opacity-[0.5] pointer-events-none" style={{ backgroundImage: 'linear-gradient(#f1f5f9 1.5px, transparent 1.5px), linear-gradient(90deg, #f1f5f9 1.5px, transparent 1.5px)', backgroundSize: '60px 60px' }}></div>

                {sectors.length === 0 ? (
                    <div className="text-center text-gray-400 py-12 relative z-20">ምንም የኢንዱስትሪ ዘርፍ አልተገኘም።</div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-20">
                        {sectors.map((sector, idx) => {
                            const sectorId = sector.id || `unknown-${idx}`;
                            return (
                                <motion.div
                                    key={sectorId}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                    whileHover={{ y: -8 }}
                                    className="group bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100 flex flex-col h-full relative"
                                >
                                    {isLoggedIn && (
                                        <div className="absolute top-4 left-4 z-40 flex gap-1.5" onClick={e => e.stopPropagation()}>
                                            <Link
                                                to={`/sectors/${sectorId}`}
                                                className="p-2 bg-white/90 backdrop-blur-md text-blue-600 rounded-lg shadow-lg hover:bg-blue-600 hover:text-white transition-all flex items-center justify-center"
                                                title="Edit Sector"
                                            >
                                                <Edit2 size={16} />
                                            </Link>
                                            <button
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    handleDelete(sectorId, e);
                                                }}
                                                className="p-2 bg-white/90 backdrop-blur-md text-red-600 rounded-lg shadow-lg hover:bg-red-600 hover:text-white transition-all"
                                                title="Delete Sector"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    )}

                                    <Link to={`/sectors/${sectorId}`} className="flex-grow flex flex-col h-full">
                                        <div className="h-48 relative overflow-hidden">
                                            {sector.image ? (
                                                <img
                                                    src={api.getImageUrl(sector.image)}
                                                    alt={sector.name || 'Industrial Sector'}
                                                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                                                />
                                            ) : (
                                                <div className="w-full h-full bg-gradient-to-br from-blue-700 to-indigo-950 flex items-center justify-center">
                                                    <span className="text-white/10 text-6xl font-black italic">MIDI</span>
                                                </div>
                                            )}
                                            <div className="absolute inset-0 bg-blue-900/10 group-hover:bg-transparent transition-colors duration-500"></div>
                                            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md p-2 rounded-xl text-blue-900 shadow-xl border border-white/50 z-30">
                                                <Layers size={20} strokeWidth={2.5} />
                                            </div>
                                        </div>
                                        <div className="p-6 flex flex-col flex-grow">
                                            <h3 className="text-lg font-black mb-2 text-blue-950 group-hover:text-blue-600 transition-colors leading-tight line-clamp-2">
                                                {sector.name || 'ስም አልተሰጠውም'}
                                            </h3>
                                            <p className="text-gray-500 mb-6 line-clamp-2 text-sm leading-relaxed flex-grow font-medium">
                                                {sector.desc || 'ምንም ዝርዝር መግለጫ የለም።'}
                                            </p>
                                            <div
                                                className="inline-flex items-center gap-2 text-blue-950 font-black text-xs uppercase tracking-widest hover:text-blue-600 transition-all hover:gap-4 group/btn mt-auto"
                                            >
                                                {sectorsContent?.exploreBtn || (i18n.language === 'am' ? 'ዝርዝር መረጃ' : 'View Details')}
                                                <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                                            </div>
                                        </div>
                                    </Link>
                                </motion.div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Sectors;
