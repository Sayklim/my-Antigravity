import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useContent } from '../context/ContentContext';
import { Download, FileText, Search, File, Hash, Calendar, Box, ShieldCheck, ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const Downloads = () => {
    const { downloads, loading } = useContent();
    const { i18n } = useTranslation();
    const [searchTerm, setSearchTerm] = useState('');

    const filteredDownloads = (downloads || []).filter(item =>
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="bg-slate-50 min-h-screen">
            {/* Header / Hero */}
            <div className="bg-white border-b border-slate-200">
                <div className="max-w-7xl mx-auto px-4 pt-40 pb-20">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-10">
                        <div className="max-w-2xl">
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="flex items-center gap-3 text-blue-600 font-black uppercase text-xs tracking-[0.3em] mb-4"
                            >
                                <div className="w-10 h-[2px] bg-blue-600" />
                                {i18n.language === 'am' ? 'ሰነዶች እና ፋይሎች' : 'Documents & Files'}
                            </motion.div>
                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="text-5xl md:text-7xl font-black text-blue-950 tracking-tight leading-none"
                            >
                                {i18n.language === 'am' ? 'የዶክመንቶች ማዕከል' : 'Downloads Hub'}
                            </motion.h1>
                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.2 }}
                                className="text-slate-500 mt-8 text-xl font-medium leading-relaxed"
                            >
                                Access official templates, policy documents, and technical guides provided by the Manufacturing Industry Development Institute.
                            </motion.p>
                        </div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="w-full md:w-96"
                        >
                            <div className="relative">
                                <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                                <input
                                    type="text"
                                    placeholder={i18n.language === 'am' ? 'ፋይል ፈልግ...' : 'Search for files...'}
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full pl-16 pr-6 py-5 bg-slate-50 rounded-[2rem] border border-slate-100 focus:border-blue-300 focus:bg-white outline-none font-bold text-blue-950 transition-all shadow-inner"
                                />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 py-20">
                <div className="grid grid-cols-1 gap-6">
                    {loading ? (
                        [1, 2, 3, 4].map(i => (
                            <div key={i} className="h-24 bg-white rounded-3xl animate-pulse shadow-sm" />
                        ))
                    ) : (
                        <AnimatePresence mode="popLayout">
                            {filteredDownloads.map((item, idx) => (
                                <motion.div
                                    key={item.id}
                                    layout
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: idx * 0.05 }}
                                    className="group bg-white rounded-[2rem] p-6 md:p-10 shadow-sm hover:shadow-xl hover:shadow-blue-900/5 transition-all border border-slate-100 flex flex-col md:flex-row items-center gap-8"
                                >
                                    <div className="w-16 h-16 shrink-0 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300 shadow-sm">
                                        <FileText size={32} />
                                    </div>

                                    <div className="flex-grow text-center md:text-left">
                                        <div className="flex flex-wrap justify-center md:justify-start gap-4 mb-3">
                                            <span className="inline-flex items-center gap-2 text-[10px] font-black text-blue-400 uppercase tracking-widest bg-blue-50/50 px-3 py-1 rounded-full border border-blue-100">
                                                <Box size={10} /> {item.category}
                                            </span>
                                            <span className="inline-flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest px-3 py-1">
                                                <Calendar size={10} /> {new Date(item.updatedAt).toLocaleDateString()}
                                            </span>
                                        </div>
                                        <h3 className="text-xl md:text-2xl font-black text-blue-950 leading-none">
                                            {item.title}
                                        </h3>
                                        <p className="text-slate-400 mt-2 text-sm font-medium">Size: {item.size || 'N/A'}</p>
                                    </div>

                                    <div className="shrink-0 flex items-center gap-4">
                                        <a
                                            href={item.fileUrl}
                                            download
                                            className="px-10 py-5 bg-blue-900 text-white rounded-[1.5rem] font-black text-sm uppercase tracking-[0.2em] flex items-center gap-3 shadow-xl shadow-blue-900/20 hover:bg-blue-800 active:scale-95 transition-all"
                                        >
                                            <Download size={20} />
                                            {i18n.language === 'am' ? 'አውርድ' : 'Download'}
                                        </a>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    )}

                    {!loading && filteredDownloads.length === 0 && (
                        <div className="py-20 text-center bg-white rounded-[3rem] border border-slate-100 shadow-sm">
                            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
                                <File size={32} className="text-slate-300" />
                            </div>
                            <h3 className="text-xl font-black text-blue-950 mb-2">No Files Found</h3>
                            <p className="text-slate-500 font-medium">Try searching for different keywords.</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Security Note */}
            <div className="max-w-7xl mx-auto px-4 pb-20">
                <div className="bg-slate-900 text-white p-10 rounded-[3rem] overflow-hidden relative">
                    <div className="absolute top-0 right-0 p-10 opacity-10">
                        <ShieldCheck size={160} />
                    </div>
                    <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
                        <div className="w-20 h-20 bg-blue-600 rounded-3xl flex items-center justify-center shadow-2xl">
                            <ShieldCheck size={40} />
                        </div>
                        <div>
                            <h4 className="text-2xl font-black mb-2">Secure Downloads</h4>
                            <p className="text-slate-400 font-medium max-w-xl">All documents provided here are verified and scanned for security. For any technical issues while downloading, please contact our IT department.</p>
                        </div>
                        <button className="md:ml-auto group flex items-center gap-4 text-blue-400 font-black uppercase text-xs tracking-widest">
                            Support Center <ChevronRight size={18} className="group-hover:translate-x-2 transition-transform" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Downloads;
