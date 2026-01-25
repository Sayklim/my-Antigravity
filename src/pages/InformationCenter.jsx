import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useContent } from '../context/ContentContext';
import { Search, Filter, BookOpen, ExternalLink, Download, FileText, Video, Bell, Layers, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { api } from '../utils/api';
import KoboDataGrid from '../components/KoboDataGrid';

const InformationCenter = () => {
    const { infoItems, loading } = useContent();
    const { i18n } = useTranslation();
    const [searchTerm, setSearchTerm] = useState('');
    const [activeCategory, setActiveCategory] = useState('All');

    const [koboForms, setKoboForms] = useState([]);
    const [selectedForm, setSelectedForm] = useState(null);

    useEffect(() => {
        const fetchKoboForms = async () => {
            try {
                const forms = await api.get('/kobo-forms');
                const activeForms = forms.filter(f => f.isActive);
                setKoboForms(activeForms);
                if (activeForms.length > 0) setSelectedForm(activeForms[0]);
            } catch (err) {
                console.error('Failed to fetch Kobo forms:', err);
            }
        };
        fetchKoboForms();
    }, []);

    const categories = [
        i18n.language === 'am' ? 'ሁሉም' : 'All',
        i18n.language === 'am' ? 'የጥናት መረጃ' : 'Survey Data',
        ...new Set((infoItems || []).map(item => item.category))
    ];

    const filteredItems = (infoItems || []).filter(item => {
        const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.description.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = activeCategory === 'All' || activeCategory === 'ሁሉም' || item.category === activeCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="bg-slate-50 min-h-screen">
            {/* Information Center Hero Section */}
            <div className="relative h-[400px] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src={api.getImageUrl("https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop")}
                        alt="Information Center"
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
                        <BookOpen size={40} />
                    </motion.div>
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-blue-400 font-bold tracking-[0.3em] uppercase text-sm mb-4 block"
                    >
                        {i18n.language === 'am' ? 'ቴክኒካዊ እና ስትራቴጂካዊ መረጃዎች' : 'Technical & Strategic Resources'}
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-6xl font-black text-white"
                    >
                        {i18n.language === 'am' ? 'የመረጃ ቋት' : 'Information Center'}
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-blue-100 mt-6 text-lg max-w-2xl mx-auto font-medium leading-relaxed"
                    >
                        {i18n.language === 'am' ? 'የኢትዮጵያን የማምረት ዘርፍ ለመደገፍ በሚዲ (MIDI) የተዘጋጁ የቴክኒክ ሰነዶችን እና የኢንዱስትሪ ምርምሮችን እዚህ ያገኛሉ።' : 'Explore resources, technical documents, and industrial research curated by MIDI to support Ethiopian manufacturing.'}
                    </motion.p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 -mt-10 mb-20 relative z-20">
                {/* Search and Filter Bar */}
                <div className="bg-white p-4 rounded-3xl shadow-xl shadow-blue-900/5 border border-slate-100 flex flex-col gap-6">
                    <div className="relative w-full">
                        <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                        <input
                            type="text"
                            placeholder={i18n.language === 'am' ? 'መረጃ ፈልግ...' : 'Search for resources...'}
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-16 pr-6 py-4 bg-slate-50 rounded-2xl border border-transparent focus:border-blue-200 outline-none font-bold text-blue-950 transition-all"
                        />
                    </div>
                    <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`px-6 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all whitespace-nowrap ${activeCategory === cat
                                    ? 'bg-blue-900 text-white shadow-lg shadow-blue-900/20'
                                    : 'bg-white text-slate-500 hover:bg-slate-50 border border-slate-100'
                                    }`}
                            >
                                {cat === 'All' ? (i18n.language === 'am' ? 'ሁሉም' : 'All') : cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Items Grid */}
                <div className="mt-16">
                    {activeCategory === 'Survey Data' || activeCategory === 'የጥናት መረጃ' ? (
                        <div className="space-y-8">
                            {koboForms.length > 1 && (
                                <div className="flex flex-wrap gap-3 items-center bg-white p-6 rounded-3xl border border-slate-100 shadow-sm animate-in fade-in slide-in-from-top-4">
                                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mr-2">{i18n.language === 'am' ? 'ጥናት ይምረጡ፡' : 'Select Survey:'}</span>
                                    {koboForms.map(form => (
                                        <button
                                            key={form.id}
                                            onClick={() => setSelectedForm(form)}
                                            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${selectedForm?.id === form.id ? 'bg-blue-900 text-white shadow-md' : 'bg-slate-50 text-slate-500 hover:bg-slate-100 hover:text-blue-900'}`}
                                        >
                                            {form.name}
                                        </button>
                                    ))}
                                </div>
                            )}
                            {selectedForm ? (
                                <KoboDataGrid assetUid={selectedForm.assetUid} />
                            ) : (
                                <div className="py-20 text-center bg-white rounded-[3rem] border border-slate-100 border-dashed">
                                    <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px]">
                                        {koboForms.length === 0
                                            ? (i18n.language === 'am' ? 'ምንም የጥናት ቅጾች እስካሁን አልታተሙም' : 'No survey forms published yet')
                                            : (i18n.language === 'am' ? 'እባክዎ የጥናት ቅጽ ይምረጡ' : 'Please select a survey form')}
                                    </p>
                                </div>
                            )}
                        </div>
                    ) : (
                        <>
                            {loading ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                    {[1, 2, 3, 4, 5, 6].map(i => (
                                        <div key={i} className="bg-white p-8 rounded-[2.5rem] shadow-sm animate-pulse h-64 border border-slate-100" />
                                    ))}
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                    <AnimatePresence mode="popLayout">
                                        {filteredItems.map((item, idx) => (
                                            <motion.div
                                                key={item.id}
                                                layout
                                                initial={{ opacity: 0, scale: 0.9 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                exit={{ opacity: 0, scale: 0.9 }}
                                                transition={{ duration: 0.3, delay: idx * 0.05 }}
                                                className="group bg-white rounded-[2.5rem] p-8 shadow-sm hover:shadow-xl transition-all border border-slate-100 flex flex-col items-start text-left"
                                            >
                                                <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-blue-600 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                                                    {item.type === 'Video' ? <Video size={28} /> : <FileText size={28} />}
                                                </div>
                                                <div className="bg-blue-50 text-blue-600 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest mb-4">
                                                    {item.category || 'Legacy'}
                                                </div>
                                                <h3 className="text-xl font-black text-blue-950 mb-3 group-hover:text-blue-600 transition-colors leading-tight">
                                                    {item.title}
                                                </h3>
                                                <p className="text-slate-500 text-sm font-medium line-clamp-3 mb-6 flex-grow leading-relaxed">
                                                    {item.summary || item.description}
                                                </p>
                                                <div className="flex items-center justify-between w-full mt-auto pt-6 border-t border-slate-50">
                                                    <span className="text-[10px] font-black text-slate-400 font-mono tracking-tighter">
                                                        {new Date(item.createdAt).toLocaleDateString()}
                                                    </span>
                                                    <Link
                                                        to={`/info/${item.id}`}
                                                        className="inline-flex items-center gap-2 text-blue-700 font-black text-xs uppercase tracking-widest hover:gap-4 transition-all"
                                                    >
                                                        {i18n.language === 'am' ? 'ተጨማሪ ይመልከቱ' : 'Learn More'} <ArrowRight size={14} />
                                                    </Link>
                                                </div>
                                            </motion.div>
                                        ))}
                                    </AnimatePresence>
                                </div>
                            )}

                            {!loading && filteredItems.length === 0 && (
                                <div className="py-20 text-center bg-white rounded-[3rem] border border-slate-100 shadow-sm">
                                    <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
                                        <Search size={32} className="text-slate-300" />
                                    </div>
                                    <h3 className="text-xl font-black text-blue-950 mb-2">{i18n.language === 'am' ? 'ምንም መረጃ አልተገኘም' : 'No Matching Resources'}</h3>
                                    <p className="text-slate-500 font-medium">{i18n.language === 'am' ? 'እባክዎ ፍለጋዎን ወይም ማጣሪያዎን ያስተካክሉ።' : 'Try adjusting your search or category filters.'}</p>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default InformationCenter;
