import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useContent } from '../../context/ContentContext';
import { motion } from 'framer-motion';
import { Calendar, ArrowLeft, Share2, Bookmark, Activity, Image as ImageIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { api } from '../../utils/api';

const ImpactScenarioDetail = () => {
    const { id } = useParams();
    const { impactScenarios } = useContent();
    const { i18n } = useTranslation();
    const [scenario, setScenario] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeImage, setActiveImage] = useState(null);

    useEffect(() => {
        if (impactScenarios) {
            const found = impactScenarios.find(s => s.id === parseInt(id));
            if (found) {
                let images = [];
                try {
                    images = typeof found.images === 'string' ? JSON.parse(found.images) : (found.images || []);
                } catch (e) {
                    console.error("Failed to parse images", e);
                }
                setScenario({ ...found, images });
                setActiveImage(images[0]);
            }
            setLoading(false);
        }
    }, [id, impactScenarios]);

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50">
            <div className="flex flex-col items-center gap-4">
                <div className="w-12 h-12 border-4 border-blue-900 border-t-transparent rounded-full animate-spin"></div>
                <p className="font-black text-blue-900 uppercase tracking-widest text-[10px]">ውጤቱ እየተጫነ ነው...</p>
            </div>
        </div>
    );

    if (!scenario) return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-6 text-center">
            <div className="w-20 h-20 bg-red-50 text-red-500 rounded-full flex items-center justify-center mb-6">
                <Activity size={40} />
            </div>
            <h1 className="text-2xl font-black text-slate-800 mb-4">ውጤቱ አልተገኘም</h1>
            <Link to="/" className="text-blue-600 font-bold hover:underline underline-offset-4 flex items-center gap-2 text-sm">
                <ArrowLeft size={16} /> ወደ ዋና ገጽ ይመለሱ
            </Link>
        </div>
    );

    return (
        <div className="bg-white min-h-screen font-inter">
            {/* Header / Hero */}
            <div className="relative pt-32 pb-20 px-6 sm:px-12 bg-slate-50 border-b border-slate-100 overflow-hidden">
                <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-900/5 -skew-x-[20deg] translate-x-20"></div>

                <div className="max-w-6xl mx-auto relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <Link to="/" className="inline-flex items-center gap-2 text-slate-400 font-black text-[10px] uppercase tracking-[0.2em] mb-10 hover:text-blue-900 transition-colors">
                            <ArrowLeft size={14} /> ወደ ውጤቶች ተመለስ (Back to Results)
                        </Link>

                        <div className="flex flex-wrap items-center gap-3 mb-6">
                            <span className="bg-blue-900 text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg shadow-blue-900/20">ተጨባጭ ውጤት</span>
                            <span className="text-slate-400 text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                                <Calendar size={12} /> {new Date(scenario.createdAt).toLocaleDateString(i18n.language === 'am' ? 'am-ET' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                            </span>
                        </div>

                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 leading-[1.1] tracking-tight mb-8">
                            {scenario.title}
                        </h1>
                    </motion.div>
                </div>
            </div>

            <div className="max-w-6xl mx-auto px-6 lg:px-12 py-16">
                <div className="flex flex-col gap-16">
                    {/* Visuals / Gallery */}
                    <div className="space-y-6">
                        <motion.div
                            layoutId="hero-img"
                            className="w-full aspect-video md:aspect-[21/9] rounded-[2.5rem] overflow-hidden shadow-2xl relative"
                        >
                            <img src={api.getImageUrl(activeImage)} alt={scenario.title} className="w-full h-full object-cover" />
                            <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-black/60 to-transparent flex justify-end">
                                <div className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 text-white text-[10px] font-black uppercase">
                                    <ImageIcon size={14} /> ሙሉ እይታ
                                </div>
                            </div>
                        </motion.div>

                        {scenario.images?.length > 1 && (
                            <div className="flex flex-wrap gap-4">
                                {scenario.images.map((img, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => setActiveImage(img)}
                                        className={`w-24 h-24 rounded-2xl overflow-hidden border-2 transition-all ${activeImage === img ? 'border-blue-900 scale-105 shadow-xl' : 'border-transparent opacity-60 hover:opacity-100'}`}
                                    >
                                        <img src={api.getImageUrl(img)} alt="" className="w-full h-full object-cover" />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                        {/* Main Content */}
                        <div className="lg:col-span-8 space-y-12">
                            {scenario.summary && (
                                <div className="p-10 bg-slate-50 rounded-[3rem] border border-slate-100 relative group overflow-hidden">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-blue-900/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-110 transition-transform"></div>
                                    <h3 className="text-blue-900 font-black text-[10px] uppercase tracking-[0.3em] mb-4">አጠቃላይ ማጠቃለያ</h3>
                                    <p className="text-slate-800 text-xl font-bold leading-relaxed italic opacity-90">
                                        "{scenario.summary}"
                                    </p>
                                </div>
                            )}

                            <div className="prose prose-xl prose-slate max-w-none">
                                <div className="text-slate-700 leading-[1.8] font-medium whitespace-pre-wrap text-lg">
                                    {scenario.content}
                                </div>
                            </div>

                            {/* Share & Actions */}
                            <div className="flex flex-wrap gap-4 pt-12 border-t border-slate-50">
                                <button className="flex items-center gap-3 bg-blue-900 text-white px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl shadow-blue-900/20 hover:bg-blue-800 transition-all">
                                    <Share2 size={16} /> ውጤቱን አጋራ
                                </button>
                                <button className="flex items-center gap-3 bg-slate-50 text-slate-600 px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-100 transition-all">
                                    <Bookmark size={16} /> ወደ ተመራጭ ውጤቶች አስቀምጥ
                                </button>
                            </div>
                        </div>

                        {/* Integrated Info (Replacement for Sidebar) */}
                        <div className="lg:col-span-4 lg:pl-12">
                            <div className="sticky top-32 space-y-12">
                                <div className="space-y-8 p-10 bg-blue-900 rounded-[3rem] text-white shadow-2xl relative overflow-hidden">
                                    <div className="absolute bottom-0 right-0 w-40 h-40 bg-white/5 rounded-full translate-x-10 translate-y-10"></div>

                                    <h4 className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60">የውጤት ዝርዝሮች</h4>

                                    <div className="space-y-6">
                                        <div>
                                            <p className="text-[10px] opacity-40 uppercase tracking-widest mb-1">ሁኔታ (Status)</p>
                                            <p className="font-bold flex items-center gap-2"><div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div> የተረጋገጠ ስኬት</p>
                                        </div>
                                        <div>
                                            <p className="text-[10px] opacity-40 uppercase tracking-widest mb-1">ቁልፍ ግንዛቤ</p>
                                            <p className="font-bold">የአሰራር ጥራት እና የአመራር ብቃት</p>
                                        </div>
                                        <div>
                                            <p className="text-[10px] opacity-40 uppercase tracking-widest mb-1">የዘርፍ ትስስር</p>
                                            <p className="font-bold">ማኑፋክቸሪንግ እና ኢንዱስትሪ</p>
                                        </div>
                                    </div>

                                    <Link
                                        to="/contact"
                                        className="w-full inline-flex items-center justify-center gap-3 bg-white text-blue-900 py-5 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-50 transition-all"
                                    >
                                        Connect with US
                                    </Link>
                                </div>

                                <div className="p-10 border border-slate-100 rounded-[3rem] space-y-4">
                                    <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">ስለዚህ መረጃ</p>
                                    <p className="text-[10px] text-slate-400 leading-relaxed font-bold"> ይህ ተጨባጭ ውጤት በኢንስቲትዩቱ ስትራቴጂካዊ ጣልቃገብነት እና ድጋፍ የተገኘ የተረጋገጠ የኢንዱስትሪ እድገትን ይወክላል። </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Accent */}
            <div className="h-40 bg-slate-50 flex items-center justify-center border-t border-slate-100">
                <div className="text-[10px] text-slate-300 font-medium uppercase tracking-[0.5em]">
                    የኢንዱስትሪ ስትራቴጂካዊ ተፅእኖ • ሚዲ 2026
                </div>
            </div>
        </div>
    );
};

export default ImpactScenarioDetail;
