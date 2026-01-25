import React, { useMemo, useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useContent } from '../../context/ContentContext';
import { useAuth } from '../../context/AuthContext';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, CheckCircle, Save, Edit, X, Plus, Trash2, Bell, ShieldCheck, Factory, MapPin, Phone, Mail, Globe, ExternalLink, Calendar, ArrowRight, Layers, Info } from 'lucide-react';
import { api } from '../../utils/api';

const SectorDetail = () => {
    const { id } = useParams();
    const { sectors, updateSector, addSector, news, addNews, loading: contentLoading } = useContent();
    const { isLoggedIn } = useAuth();
    const { t, i18n } = useTranslation();
    const navigate = useNavigate();
    const isNew = String(id).toLowerCase() === 'new';

    // News Manager State
    const [showNewsForm, setShowNewsForm] = useState(false);
    const [newNews, setNewNews] = useState({
        title: '',
        summary: '',
        date: new Date().toISOString().split('T')[0],
        image: '',
        status: 'Published'
    });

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

        if (!Array.isArray(sectors) || sectors.length === 0) return null;

        // Type-safe and case-insensitive ID matching
        const found = sectors.find(s => {
            if (!s || s.id === undefined || s.id === null) return false;
            return String(s.id).toLowerCase() === String(id).toLowerCase();
        });

        if (found) {
            // Ensure stats is an object, even if stored as array in DB
            const stats = Array.isArray(found.stats) ? { growth: '', export: '', jobs: '', projects: '' } : (found.stats || { growth: '', export: '', jobs: '', projects: '' });
            return {
                ...found,
                stats,
                subSectors: Array.isArray(found.subSectors) ? found.subSectors : []
            };
        }
        return null;
    }, [sectors, id, isNew]);

    const [editData, setEditData] = useState(null);
    const [previewImage, setPreviewImage] = useState(null);
    const [isDirty, setIsDirty] = useState(false);
    const [notification, setNotification] = useState(null);

    // Filter news for this sector - Case-insensitive match
    const sectorNews = useMemo(() => {
        if (isNew || !Array.isArray(news)) return [];
        return news.filter(n => {
            if (!n || !n.sectorId) return false;
            return String(n.sectorId).toLowerCase() === String(id).toLowerCase();
        }).slice(0, 3);
    }, [news, id, isNew]);

    const initializedId = React.useRef(null);

    useEffect(() => {
        // Strict check: Only initialize ONCE per sector ID
        if (originalSector && initializedId.current !== originalSector.id) {
            console.log('🔄 Initializing Sector Editor for ID:', originalSector.id);
            setEditData({
                ...originalSector,
                stats: originalSector.stats || { growth: '', export: '', jobs: '', projects: '' },
                subSectors: originalSector.subSectors || []
            });
            setPreviewImage(originalSector.image);
            setIsDirty(false);
            initializedId.current = originalSector.id;
        } else if (isNew && initializedId.current !== 'new') {
            // Handle new sector case
            initializedId.current = 'new';
        }
        else if (!isNew && !contentLoading && sectors.length > 0 && !originalSector) {
            console.warn('Sector not found in local state after loading:', id);
        }
    }, [originalSector, isNew, contentLoading, sectors, id]);

    useEffect(() => {
        console.log('SectorDetail mounted for ID:', id);
        if (notification) {
            const timer = setTimeout(() => setNotification(null), 5000);
            return () => clearTimeout(timer);
        }
    }, [notification, id]);

    if (contentLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-white">
                <div className="flex flex-col items-center gap-4">
                    <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-blue-900"></div>
                    <p className="text-blue-900 font-bold text-xs uppercase tracking-widest animate-pulse">Loading Sector Data...</p>
                </div>
            </div>
        );
    }

    if (!originalSector && !isNew) {
        console.warn('Sector not found for ID:', id, 'Available sectors:', sectors?.length);
        return (
            <div className="min-h-screen flex flex-col items-center justify-center p-10 text-center bg-white">
                <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6 border border-gray-100">
                    <Info size={40} className="text-gray-300" />
                </div>
                <h2 className="text-2xl font-black text-blue-950 mb-4 tracking-tight">Sector Not Found</h2>
                <p className="text-gray-500 mb-8 max-w-sm text-sm">The industrial sector you are looking for (ID: <span className="text-blue-600 underline font-mono">{id}</span>) might have been moved or deleted.</p>
                <Link to="/sectors" className="px-8 py-3 bg-blue-900 text-white rounded-2xl font-black shadow-xl shadow-blue-900/20 hover:bg-blue-800 transition-all text-xs uppercase tracking-widest">
                    Back to Gallery
                </Link>
            </div>
        );
    }

    if (!editData) {
        console.log('editData not ready yet for sector:', id);
        return (
            <div className="min-h-screen flex items-center justify-center bg-white">
                <div className="flex flex-col items-center gap-4">
                    <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-900"></div>
                    <p className="text-slate-400 text-[10px] font-bold">Initializing Editor...</p>
                </div>
            </div>
        );
    }

    const handleChange = (field, value) => {
        if (!editData) return;
        setEditData({ ...editData, [field]: value });
        setIsDirty(true);
    };

    const handleStatChange = (statKey, value) => {
        if (!editData || !editData.stats) return;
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
            const updatedSector = await updateSector(id, editData);
            if (updatedSector) {
                setNotification({ type: 'success', message: 'Sector Content Updated Successfully!' });

                // Force update local state with the server response (contains new image URL)
                const newStats = Array.isArray(updatedSector.stats) ? { growth: '', export: '', jobs: '', projects: '' } : (updatedSector.stats || { growth: '', export: '', jobs: '', projects: '' });
                const newData = {
                    ...updatedSector,
                    stats: newStats,
                    subSectors: Array.isArray(updatedSector.subSectors) ? updatedSector.subSectors : []
                };

                setEditData(newData);
                setPreviewImage(updatedSector.image);

                // Update the ref to prevent the useEffect from overwriting this new data
                initializedId.current = updatedSector.id;

                setIsDirty(false);
            } else {
                alert('Failed to update sector. Please try again.');
            }
        }
    };

    const handleCreateNews = async () => {
        if (!newNews.title || !newNews.summary) {
            alert('Title and Summary are required for news.');
            return;
        }

        const success = await addNews({
            ...newNews,
            sectorId: id,
            category: 'CENTERS',
            status: 'Published'
        });

        if (success) {
            setNotification({ type: 'success', message: 'Sector News Published!' });
            setNewNews({
                title: '',
                summary: '',
                date: new Date().toISOString().split('T')[0],
                image: '',
                status: 'Published'
            });
            setShowNewsForm(false);
        } else {
            alert('Failed to publish news.');
        }
    };

    const handleDiscard = () => {
        if (window.confirm(i18n?.language === 'en' ? 'Are you sure you want to discard your changes?' : 'ያደረጓቸውን ለውጦች መሰረዝ እርግጠኛ ነዎት?')) {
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
        <div className="bg-white min-h-screen">
            {/* Debug Mount Indicator */}
            <div className="sr-only">SectorDetail Mounted: {id}</div>
            {/* Standardized Hero Section */}
            <div className="relative h-[350px] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src={api.getImageUrl(previewImage || "https://images.unsplash.com/photo-1541888946425-d81bb19480c5?q=80&w=2070&auto=format&fit=crop")}
                        alt={editData?.name || 'Sector Detail'}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-blue-950/85 backdrop-blur-sm"></div>
                </div>

                {/* Technical Grid Pattern Overlay */}
                <div className="absolute inset-0 opacity-[0.1] z-10" style={{ backgroundImage: 'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)', backgroundSize: '50px 50px' }}></div>

                <div className="relative z-20 text-center px-4 w-full">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="mb-4 inline-flex p-3 bg-white/10 rounded-2xl backdrop-blur-md border border-white/20 text-white mx-auto"
                    >
                        <Factory size={32} />
                    </motion.div>
                    <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-blue-400 font-bold tracking-[0.3em] uppercase text-xs mb-3 block"
                    >
                        {i18n?.language === 'am' ? 'ስትራቴጂካዊ የኢንዱስትሪ ዘርፍ' : 'Strategic Industrial Sector'}
                    </motion.span>

                    {isLoggedIn ? (
                        <motion.input
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            type="text"
                            value={editData?.name || ''}
                            onChange={(e) => handleChange('name', e.target.value)}
                            className="text-2xl md:text-5xl font-black text-white bg-white/5 border-b-2 border-blue-500 focus:outline-none text-center px-4 py-1 w-full max-w-4xl"
                        />
                    ) : (
                        <motion.h1
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-3xl md:text-5xl font-black text-white max-w-4xl mx-auto"
                        >
                            {editData?.name || 'Loading Sector...'}
                        </motion.h1>
                    )}
                </div>

                {isLoggedIn && (
                    <div className="absolute bottom-6 right-6 z-30">
                        <label htmlFor="sector-image-upload" className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest cursor-pointer hover:bg-white/20 transition-all flex items-center gap-2">
                            Change Header Photo
                        </label>
                        <input type="file" id="sector-image-upload" className="hidden" accept="image/*" onChange={handleImageUpload} />
                    </div>
                )}
            </div>

            <div className="max-w-7xl mx-auto px-4 py-10 relative">
                {/* Notification */}
                <AnimatePresence>
                    {notification && (
                        <motion.div
                            initial={{ opacity: 0, y: -50 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -50 }}
                            className="fixed top-24 left-1/2 -translate-x-1/2 z-[110] w-[90%] max-w-md"
                        >
                            <div className="bg-blue-900 text-white p-4 rounded-2xl shadow-2xl flex items-center gap-4 border border-white/10">
                                <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center flex-shrink-0">
                                    <Bell size={20} className="animate-pulse" />
                                </div>
                                <div className="flex-grow">
                                    <p className="text-sm font-bold">{notification.message}</p>
                                </div>
                                <button onClick={() => setNotification(null)} className="p-1.5 hover:bg-white/10 rounded-lg transition-colors">
                                    <X size={16} />
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                <div className="flex justify-between items-center mb-10">
                    <Link to="/sectors" className="inline-flex items-center text-blue-900 hover:text-blue-700 font-black uppercase text-[10px] tracking-[0.2em] group bg-white px-4 py-2 rounded-xl shadow-sm border border-gray-100">
                        <ArrowLeft size={14} className="mr-2 group-hover:-translate-x-1 transition-transform" />
                        {i18n?.language === 'am' ? 'ወደ ዘርፎች ይመለሱ' : 'Back to Gallery'}
                    </Link>

                    {isLoggedIn && isDirty && (
                        <div className="flex items-center gap-3">
                            <button onClick={handleDiscard} className="px-5 py-2 bg-white text-red-600 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-red-50 transition-all shadow-sm border border-red-100">
                                Discard
                            </button>
                            <button onClick={handleSave} className="px-6 py-2 bg-blue-900 text-white rounded-xl font-black text-xs uppercase tracking-[0.2em] shadow-lg shadow-blue-900/20 hover:bg-blue-800 transition-all flex items-center gap-2">
                                <Save size={16} /> {isNew ? 'Create' : 'Save'}
                            </button>
                        </div>
                    )}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                    {/* Main Content Area */}
                    <div className="lg:col-span-8 space-y-10">
                        <motion.section
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white rounded-3xl p-8 md:p-10 border border-gray-100 shadow-sm"
                        >
                            <h2 className="text-2xl font-black text-blue-950 mb-6 flex items-center gap-3">
                                <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600">
                                    <Layers size={18} />
                                </div>
                                {i18n?.language === 'am' ? 'ስለ ዘርፉ አጭር መግለጫ' : 'About the Sector'}
                            </h2>
                            {isLoggedIn ? (
                                <textarea
                                    value={editData?.desc || ''}
                                    onChange={(e) => handleChange('desc', e.target.value)}
                                    className="text-base text-slate-600 font-medium leading-relaxed bg-slate-50 rounded-2xl p-6 w-full min-h-[200px] focus:outline-none border border-slate-200"
                                    placeholder="Enter detailed description here..."
                                />
                            ) : (
                                <p className="text-lg text-slate-500 font-medium leading-relaxed">
                                    {editData?.desc || 'No description available for this strategic sector.'}
                                </p>
                            )}
                            {/* Contact Mini-Info */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8 pt-8 border-t border-slate-100">
                                <div className="flex items-center gap-3 text-slate-600">
                                    <div className="w-9 h-9 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600 shrink-0">
                                        <MapPin size={16} />
                                    </div>
                                    {isLoggedIn ? (
                                        <input value={editData?.address || ''} onChange={e => handleChange('address', e.target.value)} placeholder="Address" className="bg-slate-50 border-b border-slate-200 focus:outline-none text-xs font-bold p-1 w-full" />
                                    ) : (
                                        <span className="font-bold text-xs">{editData?.address || (i18n?.language === 'am' ? 'አዲስ አበባ፣ ኢትዮጵያ' : 'Addis Ababa, Ethiopia')}</span>
                                    )}
                                </div>
                                <div className="flex items-center gap-3 text-slate-600">
                                    <div className="w-9 h-9 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600 shrink-0">
                                        <Phone size={16} />
                                    </div>
                                    {isLoggedIn ? (
                                        <input value={editData?.phone || ''} onChange={e => handleChange('phone', e.target.value)} placeholder="Phone" className="bg-slate-50 border-b border-slate-200 focus:outline-none text-xs font-bold p-1 w-full" />
                                    ) : (
                                        <span className="font-bold text-xs">{editData?.phone || '+251 11-XXX-XXXX'}</span>
                                    )}
                                </div>
                                <div className="flex items-center gap-3 text-slate-600">
                                    <div className="w-9 h-9 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600 shrink-0">
                                        <Mail size={16} />
                                    </div>
                                    {isLoggedIn ? (
                                        <input value={editData?.email || ''} onChange={e => handleChange('email', e.target.value)} placeholder="Email" className="bg-slate-50 border-b border-slate-200 focus:outline-none text-xs font-bold p-1 w-full" />
                                    ) : (
                                        <span className="font-bold text-xs truncate max-w-[150px]">{editData?.email || 'info@midi.gov.et'}</span>
                                    )}
                                </div>
                                <div className="flex items-center gap-3 text-slate-600">
                                    <div className="w-9 h-9 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600 shrink-0">
                                        <Globe size={16} />
                                    </div>
                                    {isLoggedIn ? (
                                        <input value={editData?.website || ''} onChange={e => handleChange('website', e.target.value)} placeholder="Website URL" className="bg-slate-50 border-b border-slate-200 focus:outline-none text-xs font-bold p-1 w-full" />
                                    ) : (
                                        <a href={editData?.website || '#'} target="_blank" rel="noreferrer" className="font-bold text-xs text-blue-600 hover:underline flex items-center gap-1">
                                            Visit Site <ExternalLink size={10} />
                                        </a>
                                    )}
                                </div>
                            </div>
                        </motion.section>

                        {/* Sector News Section */}
                        {!isNew && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="space-y-6"
                            >
                                <div className="flex justify-between items-end border-b border-slate-100 pb-4">
                                    <h3 className="text-xl font-black text-blue-950">
                                        {i18n?.language === 'am' ? 'የዘርፉ ዜናዎች' : 'Latest Sector News'}
                                    </h3>
                                    {isLoggedIn && (
                                        <button
                                            onClick={() => setShowNewsForm(!showNewsForm)}
                                            className="bg-blue-600 text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2"
                                        >
                                            <Plus size={14} /> {showNewsForm ? 'Cancel' : 'Add Sector News'}
                                        </button>
                                    )}
                                </div>

                                {isLoggedIn && showNewsForm && (
                                    <div className="bg-slate-50 p-6 rounded-2xl border-2 border-dashed border-blue-200 space-y-4">
                                        <h4 className="font-black text-blue-900 text-sm uppercase">Create New Sector Article</h4>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <input
                                                type="text"
                                                placeholder="News Title"
                                                value={newNews.title}
                                                onChange={e => setNewNews({ ...newNews, title: e.target.value })}
                                                className="bg-white border border-slate-200 rounded-xl p-3 text-xs font-bold focus:border-blue-400 outline-none"
                                            />
                                            <input
                                                type="date"
                                                value={newNews.date}
                                                onChange={e => setNewNews({ ...newNews, date: e.target.value })}
                                                className="bg-white border border-slate-200 rounded-xl p-3 text-xs font-bold focus:border-blue-400 outline-none"
                                            />
                                        </div>
                                        <textarea
                                            placeholder="News Summary"
                                            value={newNews.summary}
                                            onChange={e => setNewNews({ ...newNews, summary: e.target.value })}
                                            className="w-full bg-white border border-slate-200 rounded-xl p-3 text-xs font-bold focus:border-blue-400 outline-none min-h-[80px]"
                                        />
                                        <div className="flex items-center gap-4">
                                            <input
                                                type="file"
                                                accept="image/*"
                                                onChange={e => setNewNews({ ...newNews, image: e.target.files[0] })}
                                                className="text-[10px] text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-[10px] file:font-black file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                                            />
                                            <button
                                                onClick={handleCreateNews}
                                                className="ml-auto bg-blue-900 text-white px-6 py-2 rounded-xl font-black text-[10px] uppercase tracking-widest"
                                            >
                                                Publish News
                                            </button>
                                        </div>
                                    </div>
                                )}

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    {sectorNews.length > 0 ? (
                                        sectorNews.map((n, idx) => (
                                            <Link key={n.id} to={`/news/${n.id}`} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all border border-slate-100 flex flex-col">
                                                <div className="h-32 overflow-hidden relative">
                                                    {n.image ? (
                                                        <img src={api.getImageUrl(n.image)} alt={n.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                                    ) : (
                                                        <div className="w-full h-full bg-slate-100 flex items-center justify-center text-slate-300">
                                                            <Layers size={24} />
                                                        </div>
                                                    )}
                                                    <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-md px-2 py-0.5 rounded-md text-[8px] font-black text-blue-900 shadow-sm border border-white/50">
                                                        {n.date}
                                                    </div>
                                                </div>
                                                <div className="p-4 flex-grow">
                                                    <h4 className="font-bold text-blue-950 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors text-xs leading-tight">{n.title}</h4>
                                                    <p className="text-slate-500 text-[10px] line-clamp-2 leading-relaxed font-medium">{n.summary}</p>
                                                </div>
                                            </Link>
                                        ))
                                    ) : (
                                        <div className="col-span-full py-10 bg-slate-50 rounded-2xl text-center border-2 border-dashed border-slate-200">
                                            <Calendar size={24} className="mx-auto mb-2 text-slate-300" />
                                            <p className="text-slate-400 text-xs font-bold">No news found for this sector.</p>
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        )}
                    </div>

                    {/* Sidebar: Sub-sectors & KPIs */}
                    <div className="lg:col-span-4 space-y-8">
                        {/* Key Stats Card */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="bg-blue-950 rounded-3xl p-8 text-white relative overflow-hidden shadow-xl"
                        >
                            <div className="absolute -top-10 -right-10 opacity-[0.05] pointer-events-none">
                                <Factory size={150} />
                            </div>
                            <h3 className="text-sm font-black mb-8 uppercase tracking-widest text-blue-400 border-b border-white/10 pb-4 flex items-center gap-2">
                                <CheckCircle size={16} />
                                {i18n?.language === 'am' ? 'ቁልፍ መረጃዎች' : 'Performance Indicators'}
                            </h3>
                            <div className="space-y-6 relative z-10">
                                {[
                                    { label: 'Growth Potential', key: 'growth' },
                                    { label: 'Export Revenue', key: 'export' },
                                    { label: 'Employment Created', key: 'jobs' },
                                    { label: 'Active Projects', key: 'projects' }
                                ].map((stat) => (
                                    <div key={stat.key} className="group">
                                        <p className="text-blue-300 text-[9px] font-black uppercase tracking-widest mb-2 opacity-70">{stat.label}</p>
                                        {isLoggedIn ? (
                                            <input
                                                value={editData?.stats?.[stat.key] || ''}
                                                onChange={e => handleStatChange(stat.key, e.target.value)}
                                                className="text-lg font-black bg-white/5 border-b border-white/20 focus:border-blue-400 outline-none w-full px-2 py-1 rounded"
                                                placeholder="..."
                                            />
                                        ) : (
                                            <p className="text-2xl font-black tracking-tight group-hover:text-blue-400 transition-colors">{editData?.stats?.[stat.key] || '0'}</p>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Sub-sectors Card */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100"
                        >
                            <h3 className="text-sm font-black text-blue-950 mb-6 uppercase tracking-widest border-b border-slate-100 pb-4 flex items-center gap-2">
                                <Layers size={16} className="text-blue-600" />
                                {i18n?.language === 'am' ? 'ንዑስ ዘርፎች' : 'Sub-Sectors'}
                            </h3>
                            <div className="space-y-3">
                                {(editData?.subSectors || []).map((item, idx) => (
                                    <div key={idx} className="flex items-center gap-3 bg-slate-50 p-3 rounded-xl border border-slate-100 group">
                                        <div className="w-1.5 h-1.5 bg-blue-600 rounded-full shrink-0" />
                                        {isLoggedIn ? (
                                            <div className="flex-grow flex items-center gap-2">
                                                <input value={item} onChange={e => handleUpdateSubSector(idx, e.target.value)} className="bg-transparent border-b border-blue-100 focus:border-blue-400 focus:outline-none w-full font-bold text-blue-900 text-xs" />
                                                <button onClick={() => handleRemoveSubSector(idx)} className="text-red-300 hover:text-red-600 transition-colors"><Trash2 size={14} /></button>
                                            </div>
                                        ) : (
                                            <span className="font-bold text-slate-700 text-xs">
                                                {typeof item === 'object' ? (item.name || JSON.stringify(item)) : item}
                                            </span>
                                        )}
                                    </div>
                                ))}
                                {isLoggedIn && (
                                    <button onClick={handleAddSubSector} className="w-full py-3 border-2 border-dashed border-slate-200 rounded-xl text-slate-400 font-bold hover:border-blue-400 hover:text-blue-500 transition-all flex items-center justify-center gap-2 text-xs">
                                        <Plus size={16} /> Add Item
                                    </button>
                                )}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SectorDetail;
