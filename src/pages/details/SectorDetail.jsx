import React, { useMemo, useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useContent } from '../../context/ContentContext';
import { useAuth } from '../../context/AuthContext';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, CheckCircle, Save, Edit, X, Plus, Trash2, Bell, ShieldCheck, Factory, MapPin, Phone, Mail, Globe, ExternalLink, Calendar, ArrowRight, Layers } from 'lucide-react';

const SectorDetail = () => {
    const { id } = useParams();
    const { sectors, updateSector, addSector, news } = useContent();
    const { isLoggedIn } = useAuth();
    const { t, i18n } = useTranslation();
    const navigate = useNavigate();
    const isNew = id === 'new';

    const originalSector = useMemo(() => {
        if (isNew) return {
            id: 'new',
            name: '',
            desc: '',
            image: '',
            subSectors: [],
            stats: { growth: '', export: '', jobs: '', projects: '' },
            address: '',
            phone: '',
            email: '',
            website: ''
        };
        const found = sectors.find(s => s.id === id);
        return found ? { ...found } : null;
    }, [sectors, id, isNew]);

    const [editData, setEditData] = useState(null);
    const [previewImage, setPreviewImage] = useState(null);
    const [isDirty, setIsDirty] = useState(false);
    const [notification, setNotification] = useState(null);

    // Filter news for this sector
    const sectorNews = useMemo(() => {
        if (isNew) return [];
        return news.filter(n => n.sectorId === id).slice(0, 3);
    }, [news, id, isNew]);

    useEffect(() => {
        if (originalSector) {
            setEditData({ ...originalSector });
            setPreviewImage(originalSector.image);
            setIsDirty(false);
        }
    }, [originalSector]);

    useEffect(() => {
        if (notification) {
            const timer = setTimeout(() => setNotification(null), 5000);
            return () => clearTimeout(timer);
        }
    }, [notification]);

    if (!originalSector && !isNew) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center p-10 text-center">
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                    <X size={48} className="text-gray-400" />
                </div>
                <h2 className="text-3xl font-black text-blue-950 mb-4 tracking-tight">Sector Not Found</h2>
                <p className="text-gray-500 mb-8 max-w-sm">The industrial sector you are looking for might have been moved or deleted.</p>
                <Link to="/sectors" className="px-8 py-3 bg-blue-900 text-white rounded-2xl font-black shadow-lg shadow-blue-900/20 hover:bg-blue-800 transition-all">
                    Back to Sectors Gallery
                </Link>
            </div>
        );
    }

    if (!editData) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-900"></div>
            </div>
        );
    }

    const handleChange = (field, value) => {
        setEditData({ ...editData, [field]: value });
        setIsDirty(true);
    };

    const handleStatChange = (statKey, value) => {
        setEditData({
            ...editData,
            stats: { ...editData.stats, [statKey]: value }
        });
        setIsDirty(true);
    };

    const handleSave = async () => {
        if (isNew) {
            if (!editData.name || !editData.desc) {
                alert('Please fill in at least the name and description.');
                return;
            }
            // Generate basic ID if none exists
            const finalData = { ...editData };
            if (!finalData.id || finalData.id === 'new') {
                finalData.id = finalData.name.toLowerCase().replace(/\s+/g, '-');
            }
            const success = await addSector(finalData);
            if (success) {
                setNotification({ type: 'success', message: 'Strategic Sector Created Successfully!' });
                setIsDirty(false);
                setTimeout(() => navigate(`/sectors/${finalData.id}`), 1500);
            } else {
                alert('Failed to create sector. Please try again.');
            }
        } else {
            const success = await updateSector(id, editData);
            if (success) {
                setNotification({ type: 'success', message: 'Sector Content Updated Successfully!' });
                setIsDirty(false);
            } else {
                alert('Failed to update sector. Please try again.');
            }
        }
    };

    const handleDiscard = () => {
        if (window.confirm(i18n.language === 'en' ? 'Are you sure you want to discard your changes?' : 'ያደረጓቸውን ለውጦች መሰረዝ እርግጠኛ ነዎት?')) {
            if (isNew) {
                navigate('/sectors');
            } else {
                setEditData({ ...originalSector });
                setPreviewImage(originalSector.image);
                setIsDirty(false);
            }
        }
    };

    const handleAddSubSector = () => {
        setEditData({ ...editData, subSectors: [...(editData.subSectors || []), 'New Sub-sector'] });
        setIsDirty(true);
    };

    const handleRemoveSubSector = (index) => {
        const newList = editData.subSectors.filter((_, i) => i !== index);
        handleChange('subSectors', newList);
    };

    const handleUpdateSubSector = (idx, value) => {
        const updated = [...editData.subSectors];
        updated[idx] = value;
        setEditData({ ...editData, subSectors: updated });
        setIsDirty(true);
    };

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            handleChange('image', file);
            setPreviewImage(URL.createObjectURL(file));
        }
    };

    return (
        <div className="bg-slate-50 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 py-12 relative">
                {/* Notification */}
                <AnimatePresence>
                    {notification && (
                        <motion.div
                            initial={{ opacity: 0, y: -100 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -100 }}
                            className="fixed top-24 left-1/2 -translate-x-1/2 z-[110] w-[90%] max-w-lg"
                        >
                            <div className="bg-blue-900 text-white p-6 rounded-[2rem] shadow-2xl flex items-center gap-4 border border-white/10">
                                <div className="w-12 h-12 bg-blue-500 rounded-2xl flex items-center justify-center flex-shrink-0">
                                    <Bell className="animate-bounce" />
                                </div>
                                <div className="flex-grow">
                                    <p className="text-xs font-black uppercase tracking-widest text-blue-300 mb-1 leading-none">System Notification</p>
                                    <p className="text-lg font-black">{notification.message}</p>
                                </div>
                                <button onClick={() => setNotification(null)} className="p-2 hover:bg-white/10 rounded-xl transition-colors">
                                    <X size={20} />
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                <div className="flex justify-between items-center mb-8">
                    <Link to="/sectors" className="inline-flex items-center text-blue-900 hover:text-blue-700 font-black uppercase text-xs tracking-[0.2em] group bg-white px-6 py-3 rounded-2xl shadow-sm border border-gray-100">
                        <ArrowLeft size={18} className="mr-3 group-hover:-translate-x-2 transition-transform" />
                        {i18n.language === 'am' ? 'ወደ ዘርፎች ይመለሱ' : 'Back to Gallery'}
                    </Link>

                    {isLoggedIn && isDirty && (
                        <div className="flex items-center gap-4">
                            <button onClick={handleDiscard} className="px-8 py-3 bg-white text-red-600 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-red-50 transition-all shadow-sm border border-red-100">
                                Discard
                            </button>
                            <button onClick={handleSave} className="px-10 py-4 bg-blue-900 text-white rounded-2xl font-black text-sm uppercase tracking-[0.2em] shadow-xl shadow-blue-900/20 hover:bg-blue-800 transition-all flex items-center gap-3">
                                <Save size={20} /> {isNew ? 'Create' : 'Save'}
                            </button>
                        </div>
                    )}
                </div>

                <div className="flex flex-col gap-12">
                    {/* Hero Section Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-white rounded-[3.5rem] shadow-xl border border-gray-100 overflow-hidden"
                    >
                        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[600px]">
                            {/* Image Part */}
                            <div className="lg:col-span-5 relative group">
                                {previewImage ? (
                                    <img src={previewImage} alt={editData.name} className="w-full h-full object-cover" />
                                ) : (
                                    <div className="w-full h-full bg-slate-100 flex items-center justify-center">
                                        <Factory size={80} className="text-slate-300" />
                                    </div>
                                )}
                                {isLoggedIn && (
                                    <div className="absolute inset-0 bg-blue-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                                        <label htmlFor="sector-image-upload" className="bg-white text-blue-900 px-8 py-4 rounded-2xl font-black text-sm uppercase tracking-widest cursor-pointer hover:bg-blue-50 transition-all shadow-2xl">
                                            Change Photo
                                        </label>
                                        <input type="file" id="sector-image-upload" className="hidden" accept="image/*" onChange={handleImageUpload} />
                                    </div>
                                )}
                                <div className="absolute top-10 left-10">
                                    <div className="bg-blue-600 text-white px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.2em] shadow-lg shadow-blue-900/30">
                                        {i18n.language === 'am' ? 'ስትራቴጂካዊ ዘርፍ' : 'Strategic Sector'}
                                    </div>
                                </div>
                            </div>

                            {/* Info Part */}
                            <div className="lg:col-span-7 p-12 md:p-16 flex flex-col justify-center">
                                {isLoggedIn ? (
                                    <input
                                        type="text"
                                        value={editData.name}
                                        onChange={(e) => handleChange('name', e.target.value)}
                                        className="text-4xl md:text-6xl font-black text-blue-950 bg-slate-50 border-b-4 border-blue-600 focus:outline-none w-full mb-6 py-2"
                                        placeholder="Sector Name"
                                    />
                                ) : (
                                    <h1 className="text-4xl md:text-6xl font-black text-blue-950 mb-8 leading-tight">{editData.name}</h1>
                                )}

                                {isLoggedIn ? (
                                    <textarea
                                        value={editData.desc}
                                        onChange={(e) => handleChange('desc', e.target.value)}
                                        className="text-xl text-slate-600 font-medium leading-relaxed bg-slate-50 rounded-2xl p-6 w-full min-h-[150px] focus:outline-none border border-slate-200"
                                        placeholder="Description..."
                                    />
                                ) : (
                                    <p className="text-xl md:text-2xl text-slate-500 font-medium leading-relaxed mb-10">
                                        {editData.desc}
                                    </p>
                                )}

                                {/* Contact Mini-Info */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-10">
                                    <div className="flex items-center gap-4 text-slate-600">
                                        <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center text-blue-600 shadow-sm shrink-0">
                                            <MapPin size={20} />
                                        </div>
                                        {isLoggedIn ? (
                                            <input value={editData.address || ''} onChange={e => handleChange('address', e.target.value)} placeholder="Address" className="bg-slate-50 border-b border-slate-200 focus:outline-none text-sm font-bold p-1 w-full" />
                                        ) : (
                                            <span className="font-bold text-sm">{editData.address || (i18n.language === 'am' ? 'አዲስ አበባ፣ ኢትዮጵያ' : 'Addis Ababa, Ethiopia')}</span>
                                        )}
                                    </div>
                                    <div className="flex items-center gap-4 text-slate-600">
                                        <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center text-blue-600 shadow-sm shrink-0">
                                            <Phone size={20} />
                                        </div>
                                        {isLoggedIn ? (
                                            <input value={editData.phone || ''} onChange={e => handleChange('phone', e.target.value)} placeholder="Phone" className="bg-slate-50 border-b border-slate-200 focus:outline-none text-sm font-bold p-1 w-full" />
                                        ) : (
                                            <span className="font-bold text-sm">{editData.phone || '+251 11-XXX-XXXX'}</span>
                                        )}
                                    </div>
                                    <div className="flex items-center gap-4 text-slate-600">
                                        <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center text-blue-600 shadow-sm shrink-0">
                                            <Mail size={20} />
                                        </div>
                                        {isLoggedIn ? (
                                            <input value={editData.email || ''} onChange={e => handleChange('email', e.target.value)} placeholder="Email" className="bg-slate-50 border-b border-slate-200 focus:outline-none text-sm font-bold p-1 w-full" />
                                        ) : (
                                            <span className="font-bold text-sm shrink-0 truncate max-w-[150px]">{editData.email || 'info@midi.gov.et'}</span>
                                        )}
                                    </div>
                                    <div className="flex items-center gap-4 text-slate-600">
                                        <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center text-blue-600 shadow-sm shrink-0">
                                            <Globe size={20} />
                                        </div>
                                        {isLoggedIn ? (
                                            <input value={editData.website || ''} onChange={e => handleChange('website', e.target.value)} placeholder="Website URL" className="bg-slate-50 border-b border-slate-200 focus:outline-none text-sm font-bold p-1 w-full" />
                                        ) : (
                                            <a href={editData.website || '#'} target="_blank" rel="noreferrer" className="font-bold text-sm text-blue-600 hover:underline flex items-center gap-1">
                                                Visit Site <ExternalLink size={12} />
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Stats and Sub-sectors Section */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                        {/* Sub-sectors Card */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="lg:col-span-4 bg-white rounded-[3rem] p-10 shadow-lg border border-gray-100 flex flex-col"
                        >
                            <h3 className="text-2xl font-black text-blue-950 mb-8 flex items-center gap-4">
                                <Layers className="text-blue-600" />
                                {i18n.language === 'am' ? 'ንዑስ ዘርፎች' : 'Sub-Sectors'}
                            </h3>
                            <div className="space-y-4 flex-grow">
                                {(editData.subSectors || []).map((item, idx) => (
                                    <div key={idx} className="flex items-center gap-4 bg-slate-50 p-5 rounded-2xl border border-slate-100 group">
                                        <div className="w-2 h-2 bg-blue-600 rounded-full" />
                                        {isLoggedIn ? (
                                            <div className="flex-grow flex items-center gap-3">
                                                <input value={item} onChange={e => handleUpdateSubSector(idx, e.target.value)} className="bg-transparent border-b border-blue-200 focus:outline-none w-full font-bold text-blue-900" />
                                                <button onClick={() => handleRemoveSubSector(idx)} className="text-red-300 hover:text-red-600 transition-colors"><Trash2 size={16} /></button>
                                            </div>
                                        ) : (
                                            <span className="font-bold text-slate-700">{item}</span>
                                        )}
                                    </div>
                                ))}
                                {isLoggedIn && (
                                    <button onClick={handleAddSubSector} className="w-full py-4 border-2 border-dashed border-slate-200 rounded-2xl text-slate-400 font-bold hover:border-blue-400 hover:text-blue-500 transition-all flex items-center justify-center gap-2">
                                        <Plus size={20} /> Add Item
                                    </button>
                                )}
                            </div>
                        </motion.div>

                        {/* KPIs Card */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="lg:col-span-8 bg-blue-950 rounded-[3.5rem] p-12 md:p-16 text-white relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 p-16 opacity-[0.05] pointer-events-none">
                                <Factory size={250} />
                            </div>
                            <h3 className="text-2xl font-black mb-12 uppercase tracking-widest text-blue-400">
                                {i18n.language === 'am' ? 'ቁልፍ መረጃዎች (KPIs)' : 'Key Performance Indicators'}
                            </h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 relative z-10">
                                {[
                                    { label: 'Growth Potential', key: 'growth' },
                                    { label: 'Export Revenue', key: 'export' },
                                    { label: 'Employment Created', key: 'jobs' },
                                    { label: 'Active Projects', key: 'projects' }
                                ].map((stat) => (
                                    <div key={stat.key} className="p-8 bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 hover:border-blue-500 transition-all duration-500 group">
                                        <p className="text-blue-300 text-[10px] font-black uppercase tracking-widest mb-4 opacity-70">{stat.label}</p>
                                        {isLoggedIn ? (
                                            <input
                                                value={editData.stats?.[stat.key] || ''}
                                                onChange={e => handleStatChange(stat.key, e.target.value)}
                                                className="text-2xl font-black bg-transparent border-b-2 border-white/20 focus:border-blue-400 outline-none w-full"
                                                placeholder="..."
                                            />
                                        ) : (
                                            <p className="text-4xl font-black tracking-tight">{editData.stats?.[stat.key] || '0'}</p>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>

                    {/* Sector News Section */}
                    {!isNew && (
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="space-y-10"
                        >
                            <div className="flex justify-between items-end border-b border-slate-200 pb-8">
                                <div>
                                    <h3 className="text-3xl font-black text-blue-950">
                                        {i18n.language === 'am' ? 'የዘርፉ ዜናዎች' : 'Latest Sector News'}
                                    </h3>
                                    <p className="text-slate-500 font-medium mt-2">ወቅታዊ መረጃዎች እና ክንውኖች</p>
                                </div>
                                <Link to="/news" className="text-blue-600 font-black text-sm uppercase tracking-widest flex items-center gap-2 hover:gap-4 transition-all">
                                    All News <ArrowRight size={18} />
                                </Link>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                {sectorNews.length > 0 ? (
                                    sectorNews.map((n, idx) => (
                                        <Link key={n.id} to={`/news/${n.id}`} className="group bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all border border-slate-100">
                                            <div className="h-48 overflow-hidden relative">
                                                <img src={n.image} alt={n.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-lg text-[10px] font-black text-blue-900 shadow-sm">
                                                    {n.date}
                                                </div>
                                            </div>
                                            <div className="p-6">
                                                <h4 className="font-black text-blue-950 mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors uppercase text-sm tracking-tight leading-snug">{n.title}</h4>
                                                <p className="text-slate-500 text-xs line-clamp-3 leading-relaxed font-medium">{n.summary}</p>
                                            </div>
                                        </Link>
                                    ))
                                ) : (
                                    <div className="col-span-full py-20 bg-slate-100 rounded-[2.5rem] text-center border-4 border-dashed border-slate-200">
                                        <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6 text-slate-300 shadow-sm">
                                            <Calendar size={32} />
                                        </div>
                                        <p className="text-slate-400 font-bold">No specific news found for this sector.</p>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default SectorDetail;
