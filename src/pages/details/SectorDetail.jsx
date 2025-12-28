import React, { useMemo, useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle, Save, Edit, X, Plus, Trash2, Bell, ShieldCheck, Factory } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useContent } from '../../context/ContentContext';
import { useAuth } from '../../context/AuthContext';
import { useTranslation } from 'react-i18next';

const SectorDetail = () => {
    const { id } = useParams();
    const { sectors, updateSector, addSector } = useContent();
    const { isLoggedIn } = useAuth();
    const { i18n } = useTranslation();
    const navigate = useNavigate();
    const isNew = id === 'new';

    const originalSector = useMemo(() => {
        if (isNew) return {
            id: 'new',
            name: '',
            desc: '',
            image: '',
            subSectors: [],
            stats: { growth: '', export: '', jobs: '', projects: '' }
        };
        return sectors.find(s => s.id === id);
    }, [sectors, id, isNew]);

    const [editData, setEditData] = useState(null);
    const [isDirty, setIsDirty] = useState(false);
    const [notification, setNotification] = useState(null);

    // Sync editData when originalSector changes (e.g. initial load or navigation between sectors)
    useEffect(() => {
        if (originalSector) {
            setEditData({ ...originalSector });
            setIsDirty(false);
        }
    }, [originalSector]);

    useEffect(() => {
        if (notification) {
            const timer = setTimeout(() => setNotification(null), 5000);
            return () => clearTimeout(timer);
        }
    }, [notification]);

    if (!originalSector) {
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

    const handleSave = () => {
        if (isNew) {
            if (!editData.name || !editData.desc) {
                alert('Please fill in at least the name and description.');
                return;
            }
            const newSector = addSector(editData);
            setNotification({
                type: 'success',
                message: 'Strategic Sector Created Successfully!'
            });
            setIsDirty(false);
            // After small delay, redirect to the new sector
            setTimeout(() => {
                navigate(`/sectors/${editData.name.toLowerCase().replace(/\s+/g, '-')}`);
            }, 1500);
        } else {
            updateSector(id, editData);
            setNotification({
                type: 'success',
                message: 'Sector Content Updated Successfully!'
            });
            setIsDirty(false);
        }
    };

    const handleDiscard = () => {
        if (window.confirm(i18n.language === 'en' ? 'Are you sure you want to discard your changes?' : 'ያደረጓቸውን ለውጦች መሰረዝ እርግጠኛ ነዎት?')) {
            if (isNew) {
                navigate('/sectors');
            } else {
                setEditData({ ...originalSector });
                setIsDirty(false);
            }
        }
    };

    const handleAddSubSector = () => {
        setEditData({
            ...editData,
            subSectors: [...(editData.subSectors || []), 'New Sub-sector']
        });
        setIsDirty(true);
    };

    const handleRemoveSubSector = (index) => {
        const newList = editData.subSectors.filter((_, i) => i !== index);
        handleChange('subSectors', newList);
    };

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                handleChange('image', reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleUpdateSubSector = (idx, value) => {
        const updated = [...editData.subSectors];
        updated[idx] = value;
        setEditData({ ...editData, subSectors: updated });
        setIsDirty(true);
    };

    return (
        <div className="bg-white min-h-screen">
            <div className="max-w-7xl mx-auto px-4 py-12 relative">
                {/* Status Bar / Notification */}
                <AnimatePresence>
                    {notification && (
                        <motion.div
                            initial={{ opacity: 0, y: -100 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -100 }}
                            className="fixed top-24 left-1/2 -translate-x-1/2 z-[110] w-[90%] max-w-lg"
                        >
                            <div className="bg-blue-900 text-white p-6 rounded-[2rem] shadow-2xl shadow-blue-950/40 flex items-center gap-4 border border-white/10">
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

                <div className="flex justify-between items-center mb-12">
                    <Link to="/sectors" className="inline-flex items-center text-blue-900 hover:text-blue-700 font-black uppercase text-xs tracking-[0.2em] group">
                        <ArrowLeft size={18} className="mr-3 group-hover:-translate-x-2 transition-transform" />
                        Back to Gallery
                    </Link>

                    <AnimatePresence>
                        {isLoggedIn && isDirty && (
                            <div className="flex items-center gap-4">
                                <motion.button
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    onClick={handleDiscard}
                                    className="px-8 py-3 bg-red-50 text-red-600 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all shadow-sm border border-red-100"
                                >
                                    Discard Changes
                                </motion.button>
                                <motion.button
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    onClick={handleSave}
                                    className="px-10 py-4 bg-blue-900 text-white rounded-2xl font-black text-sm uppercase tracking-[0.2em] shadow-2xl shadow-blue-900/40 hover:bg-blue-800 transition-all flex items-center gap-3"
                                >
                                    <Save size={20} /> {isNew ? 'Create Sector' : 'Update Content'}
                                </motion.button>
                            </div>
                        )}
                    </AnimatePresence>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-[4rem] p-10 md:p-20 shadow-[0_50px_100px_-30px_rgba(30,58,138,0.08)] border border-gray-100 overflow-hidden relative"
                >
                    {isLoggedIn && (
                        <div className="absolute top-10 right-10 bg-blue-50 text-blue-600 px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] flex items-center gap-3 border border-blue-100">
                            <ShieldCheck size={16} /> {isNew ? 'NEW SECTOR CREATOR' : 'WYSIWYG EDIT MODE'}
                        </div>
                    )}

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                        {/* Left side: Information */}
                        <div className="space-y-10">
                            <div>
                                <span className="text-blue-500 font-bold uppercase tracking-[0.4em] text-[10px] mb-6 block">Industrial Intelligence</span>
                                {isLoggedIn ? (
                                    <div className="space-y-4">
                                        <label className="text-[10px] font-black text-blue-300 uppercase tracking-widest ml-1">Sector Title</label>
                                        <input
                                            type="text"
                                            value={editData.name}
                                            placeholder="Enter Industrial Sector Name..."
                                            onChange={(e) => handleChange('name', e.target.value)}
                                            className="text-4xl md:text-5xl font-black text-blue-950 bg-gray-50/50 rounded-3xl px-8 py-6 border-2 border-transparent focus:border-blue-200 outline-none w-full transition-all"
                                        />
                                    </div>
                                ) : (
                                    <h1 className="text-5xl md:text-6xl font-black text-blue-950 leading-tight tracking-tight">{editData.name}</h1>
                                )}
                            </div>

                            {isLoggedIn ? (
                                <div className="space-y-4">
                                    <label className="text-[10px] font-black text-blue-300 uppercase tracking-widest ml-1">Strategic Description</label>
                                    <textarea
                                        value={editData.desc}
                                        placeholder="Enter the strategic importance and mission of this sector..."
                                        onChange={(e) => handleChange('desc', e.target.value)}
                                        className="text-xl text-gray-500 bg-gray-50/50 rounded-3xl px-8 py-6 border-2 border-transparent focus:border-blue-200 outline-none w-full transition-all min-h-[200px] font-medium leading-relaxed"
                                    />
                                </div>
                            ) : (
                                <p className="text-2xl text-gray-400 font-medium leading-relaxed">
                                    {editData.desc}
                                </p>
                            )}

                            <div className="flex flex-wrap gap-4 pt-4">
                                <div className="px-8 py-3 bg-blue-50 text-blue-700 rounded-2xl font-black text-xs uppercase tracking-widest border border-blue-100">
                                    Strategic Focus
                                </div>
                                <div className="px-8 py-3 bg-green-50 text-green-700 rounded-2xl font-black text-xs uppercase tracking-widest border border-green-100">
                                    Growth Sector
                                </div>
                            </div>
                        </div>

                        {/* Right side: Image */}
                        <div className="relative group min-h-[500px] lg:h-[700px]">
                            <div className="absolute inset-0 bg-blue-600 rounded-[3rem] rotate-3 opacity-5"></div>
                            <div className="absolute inset-0 bg-indigo-600 rounded-[3rem] -rotate-3 opacity-5"></div>
                            <div className="relative h-full w-full rounded-[3.5rem] overflow-hidden shadow-2xl shadow-blue-900/10 border border-gray-100 group">
                                {editData.image ? (
                                    <img
                                        src={editData.image}
                                        alt={editData.name}
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <div className="w-full h-full bg-gray-50 flex items-center justify-center text-center p-10 flex-col gap-4">
                                        <Factory size={100} className="text-blue-100" />
                                        <p className="text-gray-300 font-black uppercase tracking-[0.3em] text-xs">No Industrial Image Uploaded</p>
                                    </div>
                                )}

                                {isLoggedIn && (
                                    <div className="absolute inset-x-0 bottom-0 p-10 bg-blue-950/90 backdrop-blur-xl border-t border-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out">
                                        <label className="text-xs font-black text-blue-300 uppercase tracking-widest block mb-6 text-center">Update Production Environment Photo</label>
                                        <input
                                            type="file"
                                            accept="image/*"
                                            id="detail-image-upload"
                                            onChange={handleImageUpload}
                                            className="hidden"
                                        />
                                        <label
                                            htmlFor="detail-image-upload"
                                            className="w-full block text-center bg-blue-600 text-white rounded-2xl px-8 py-5 text-sm font-black uppercase tracking-[0.2em] cursor-pointer hover:bg-blue-500 transition-all shadow-xl shadow-blue-600/30 active:scale-95"
                                        >
                                            Upload High-Res Photo
                                        </label>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Bottom section: Stats and Sub-sectors */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mt-32 pt-32 border-t-2 border-gray-50">
                        <div className="bg-gray-50/50 p-12 rounded-[4rem] border border-gray-100 relative shadow-sm">
                            <div className="absolute -top-8 left-12 bg-white p-4 rounded-3xl shadow-xl shadow-blue-900/5 text-blue-600 border border-gray-50">
                                <Plus size={32} />
                            </div>
                            <h3 className="text-2xl font-black mb-10 text-blue-950 flex items-center gap-4 mt-4">
                                ንዑስ ዘርፎች እና ትኩረት የሚሹ መስኮች
                            </h3>
                            <div className="space-y-6">
                                <div className="grid grid-cols-1 gap-4">
                                    {(editData.subSectors || []).map((item, idx) => (
                                        <motion.div
                                            key={idx}
                                            className="flex items-center gap-4 bg-white p-5 rounded-3xl border border-gray-100 shadow-sm group/item"
                                        >
                                            <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                                            {isLoggedIn ? (
                                                <div className="flex-grow flex items-center gap-4">
                                                    <input
                                                        type="text"
                                                        value={item}
                                                        onChange={(e) => handleUpdateSubSector(idx, e.target.value)}
                                                        className="bg-transparent border-b-2 border-blue-50 focus:border-blue-400 outline-none w-full font-bold text-blue-900 py-1 transition-all"
                                                    />
                                                    <button onClick={() => handleRemoveSubSector(idx)} className="p-3 text-red-300 hover:text-red-600 hover:bg-red-50 rounded-2xl transition-all">
                                                        <Trash2 size={20} />
                                                    </button>
                                                </div>
                                            ) : (
                                                <span className="text-blue-900 font-bold text-lg">{item}</span>
                                            )}
                                        </motion.div>
                                    ))}
                                </div>
                                {isLoggedIn && (
                                    <button
                                        onClick={handleAddSubSector}
                                        className="w-full py-5 bg-white border-4 border-dashed border-gray-100 text-gray-400 rounded-3xl font-black uppercase tracking-[0.2em] text-xs hover:border-blue-200 hover:text-blue-400 hover:bg-blue-50 transition-all flex items-center justify-center gap-3"
                                    >
                                        <Plus size={20} /> Add New Sub-sector
                                    </button>
                                )}
                            </div>
                        </div>

                        <div className="bg-blue-950 p-12 md:p-16 rounded-[4rem] shadow-3xl shadow-blue-950/40 relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-12 opacity-[0.03] pointer-events-none">
                                <Factory size={300} />
                            </div>
                            <h3 className="text-2xl font-black mb-12 text-white uppercase tracking-widest">የአፈፃፀም ጠቋሚዎች (KPIs)</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 relative z-10">
                                {[
                                    { label: 'Growth Potential', key: 'growth' },
                                    { label: 'Export Revenue', key: 'export' },
                                    { label: 'Employment Created', key: 'jobs' },
                                    { label: 'Active Projects', key: 'projects' }
                                ].map((stat) => (
                                    <div key={stat.key} className="p-8 bg-white/5 backdrop-blur-xl rounded-[2.5rem] border border-white/10 group hover:border-blue-500 transition-all duration-500">
                                        <p className="text-blue-400 text-[10px] font-black uppercase tracking-[0.3em] mb-4 opacity-70 leading-none">{stat.label}</p>
                                        {isLoggedIn ? (
                                            <input
                                                type="text"
                                                value={editData.stats?.[stat.key] || ''}
                                                placeholder="Value..."
                                                onChange={(e) => handleStatChange(stat.key, e.target.value)}
                                                className="text-2xl font-black text-white bg-transparent border-b-2 border-white/10 focus:border-blue-500 outline-none w-full py-2 transition-all placeholder:text-white/10"
                                            />
                                        ) : (
                                            <p className="text-4xl font-black text-white tabular-nums tracking-tighter">{editData.stats?.[stat.key] || '0'}</p>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Bottom Actions for Admin */}
                <AnimatePresence>
                    {isLoggedIn && isDirty && (
                        <motion.div
                            initial={{ opacity: 0, y: 100 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 100 }}
                            className="fixed bottom-12 left-1/2 -translate-x-1/2 z-[100] bg-white/95 backdrop-blur-3xl px-12 py-8 rounded-[4rem] shadow-[0_60px_120px_-20px_rgba(30,58,138,0.4)] border border-blue-100 flex items-center gap-12"
                        >
                            <div className="flex flex-col">
                                <span className="text-[10px] font-black text-blue-400 uppercase tracking-[0.4em] leading-none mb-2">Unsaved Intelligence</span>
                                <span className="text-lg font-black text-blue-950">Draft modifications detected</span>
                            </div>
                            <div className="h-12 w-[2px] bg-blue-100 mx-4"></div>
                            <div className="flex items-center gap-6">
                                <button
                                    onClick={handleDiscard}
                                    className="px-8 py-4 text-red-600 font-black text-xs uppercase tracking-widest hover:bg-red-50 rounded-2xl transition-all"
                                >
                                    Discard Changes
                                </button>
                                <button
                                    onClick={handleSave}
                                    className="px-12 py-5 bg-blue-900 text-white rounded-[2.5rem] font-black text-sm uppercase tracking-[0.2em] shadow-2xl shadow-blue-900/20 hover:bg-blue-800 transition-all flex items-center gap-4"
                                >
                                    <Save size={24} /> {isNew ? 'Create New Sector Now' : 'Sync Changes Now'}
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default SectorDetail;
