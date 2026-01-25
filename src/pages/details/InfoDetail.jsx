import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useContent } from '../../context/ContentContext';
import { BookOpen, Calendar, ArrowLeft, Download, ExternalLink, Video, FileText, Share2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { api } from '../../utils/api';

const InfoDetail = () => {
    const { id } = useParams();
    const { infoItems } = useContent();
    const { i18n } = useTranslation();
    const [item, setItem] = useState(null);

    useEffect(() => {
        const foundItem = infoItems.find(i => i.id.toString() === id);
        if (foundItem) {
            setItem(foundItem);
        }
    }, [id, infoItems]);

    if (!item) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <div className="text-center">
                    <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
                        <BookOpen className="text-blue-600 animate-pulse" />
                    </div>
                    <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Loading Content...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-slate-50 min-h-screen">
            {/* Hero Section */}
            <div className="relative h-[400px] flex items-end pb-20 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src={api.getImageUrl("https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop")}
                        alt={item.title}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-blue-950/95 via-blue-950/70 to-blue-900/40 backdrop-blur-[2px]"></div>
                </div>

                <div className="max-w-5xl mx-auto px-4 relative z-10 w-full">
                    <Link to="/info" className="inline-flex items-center gap-2 text-white/70 hover:text-white mb-8 group transition-colors">
                        <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
                        <span className="text-xs font-black uppercase tracking-widest">{i18n.language === 'am' ? 'ተመለስ' : 'Back to Resources'}</span>
                    </Link>

                    <div className="flex flex-wrap items-center gap-4 mb-4">
                        <span className="px-3 py-1 bg-blue-600 text-white text-[10px] font-black rounded-full uppercase tracking-widest">
                            {item.category}
                        </span>
                        <span className="flex items-center gap-1.5 text-white/60 text-[10px] font-black uppercase tracking-widest border-l border-white/20 pl-4">
                            <Calendar size={12} />
                            {new Date(item.updatedAt).toLocaleDateString()}
                        </span>
                    </div>

                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight">
                        {item.title}
                    </h1>
                </div>
            </div>

            <div className="max-w-5xl mx-auto px-4 -mt-10 pb-20 relative z-20">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-8">
                        <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-2xl shadow-blue-900/5 border border-slate-100">
                            <div className="prose prose-blue max-w-none">
                                <p className="text-slate-600 text-lg leading-relaxed font-medium whitespace-pre-wrap">
                                    {item.description}
                                </p>
                            </div>

                            {/* Resource Actions */}
                            <div className="mt-12 pt-12 border-t border-slate-50 flex flex-wrap gap-4">
                                {item.link && (
                                    <a
                                        href={item.link}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="flex-grow md:flex-grow-0 px-8 py-4 bg-blue-900 text-white rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-blue-800 transition-all shadow-xl shadow-blue-900/20"
                                    >
                                        <ExternalLink size={18} />
                                        {i18n.language === 'am' ? 'ሙሉውን ሰነድ ይክፈቱ' : 'Access Full Resource'}
                                    </a>
                                )}
                                <button className="p-4 bg-slate-50 text-slate-400 rounded-2xl hover:bg-slate-100 transition-all">
                                    <Share2 size={20} />
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        <div className="bg-white rounded-[2rem] p-8 border border-slate-100 shadow-sm">
                            <h3 className="text-blue-950 font-black uppercase tracking-widest text-[10px] mb-6 flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                                {i18n.language === 'am' ? 'የመረጃው ዝርዝር' : 'Resource Details'}
                            </h3>

                            <div className="space-y-6">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 shrink-0">
                                        {item.type === 'Video' ? <Video size={18} /> : <FileText size={18} />}
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{i18n.language === 'am' ? 'ዓይነት' : 'Type'}</p>
                                        <p className="text-sm font-bold text-blue-950">{item.type === 'Article' ? (i18n.language === 'am' ? 'ጽሁፍ' : 'Article') : (item.type || 'Document')}</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 shrink-0">
                                        <BookOpen size={18} />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{i18n.language === 'am' ? 'ምድብ' : 'Category'}</p>
                                        <p className="text-sm font-bold text-blue-950">{item.category}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Quick Links / Related Placeholder */}
                        <div className="bg-gradient-to-br from-blue-900 to-indigo-950 rounded-[2rem] p-8 text-white relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-8 opacity-10">
                                <Download size={80} />
                            </div>
                            <div className="relative z-10">
                                <h4 className="text-lg font-black leading-tight mb-4">{i18n.language === 'am' ? 'ተጨማሪ ድጋፍ ይፈልጋሉ?' : 'Need More Assistance?'}</h4>
                                <p className="text-blue-200 text-xs font-medium mb-6 leading-relaxed">{i18n.language === 'am' ? 'ለበለጠ የቴክኒክ ምርምር ጥያቄዎች የእኛን የቴክኒክ ቡድን ያነጋግሩ።' : 'Contact our technical team for detailed industrial research requests.'}</p>
                                <Link to="/contact" className="inline-flex items-center gap-2 text-white font-black text-[10px] uppercase tracking-widest border-b border-white/30 pb-1 hover:border-white transition-all">
                                    {i18n.language === 'am' ? 'የድጋፍ ቡድኑን ያግኙ' : 'Contact Support'} <ExternalLink size={12} />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default InfoDetail;
