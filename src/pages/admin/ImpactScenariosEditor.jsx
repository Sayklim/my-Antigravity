import React, { useState } from 'react';
import { useContent } from '../../context/ContentContext';
import { Plus, Edit, Trash2, X, Save, Image as ImageIcon, Type, FileText, Send, Activity } from 'lucide-react';
import { api } from '../../utils/api';
import { motion, AnimatePresence } from 'framer-motion';
import { AdminCard, AdminButton } from '../../components/admin/ui/AdminComponents';

const ImpactScenariosEditor = () => {
    const { impactScenarios, addImpactScenario, updateImpactScenario, deleteImpactScenario } = useContent();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [notification, setNotification] = useState(null);
    const [formData, setFormData] = useState({
        title: '',
        summary: '',
        content: '',
        images: [], // Mixed Files and URLs
    });

    const openModal = (item = null) => {
        if (item) {
            let images = [];
            try {
                images = typeof item.images === 'string' ? JSON.parse(item.images) : (item.images || []);
            } catch (e) {
                console.error("Failed to parse images", e);
            }

            setEditingItem(item);
            setFormData({
                title: item.title,
                summary: item.summary || '',
                content: item.content || '',
                images: images
            });
        } else {
            setEditingItem(null);
            setFormData({
                title: '',
                summary: '',
                content: '',
                images: []
            });
        }
        setIsModalOpen(true);
    };

    const handleImageChange = (e) => {
        const files = Array.from(e.target.files);
        if (files.length > 0) {
            setFormData(prev => ({
                ...prev,
                images: [...prev.images, ...files]
            }));
        }
    };

    const removeImage = (index) => {
        setFormData(prev => ({
            ...prev,
            images: prev.images.filter((_, i) => i !== index)
        }));
    };

    const handleSave = async (e) => {
        e.preventDefault();
        setNotification({ type: 'info', message: 'እየተቀመጠ ነው...' });

        // Separate new files from existing URLs
        const newFiles = formData.images.filter(img => img instanceof File);
        const existingImages = formData.images.filter(img => !(img instanceof File));

        const submissionData = {
            title: formData.title,
            summary: formData.summary,
            content: formData.content,
            images: newFiles,
            existingImages: existingImages
        };

        let success;
        if (editingItem) {
            success = await updateImpactScenario(editingItem.id, submissionData);
        } else {
            success = await addImpactScenario(submissionData);
        }

        if (success) {
            setNotification({ type: 'success', message: 'በተሳካ ሁኔታ ተቀምጧል!' });
            setTimeout(() => {
                setIsModalOpen(false);
                setNotification(null);
            }, 1000);
        } else {
            setNotification({ type: 'error', message: 'ስህተት ተከስቷል!' });
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('እርግጠኛ ነዎት ይህን ውጤት መሰረዝ ይፈልጋሉ?')) {
            await deleteImpactScenario(id);
        }
    };

    return (
        <div className="space-y-6">
            <AdminCard
                title="ተጨባጭ ውጤቶች (Impact Scenarios)"
                action={<AdminButton icon={Plus} onClick={() => openModal()}>አዲስ ውጤት</AdminButton>}
            >
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {(impactScenarios || []).map((item) => {
                        let images = [];
                        try {
                            images = typeof item.images === 'string' ? JSON.parse(item.images) : (item.images || []);
                        } catch (e) { }
                        const mainImage = images[0] || '';

                        return (
                            <div key={item.id} className="bg-slate-50 border border-slate-100 rounded-[1.5rem] overflow-hidden group hover:shadow-lg transition-all relative flex flex-col h-full">
                                <div className="aspect-[16/10] relative overflow-hidden">
                                    <img src={api.getImageUrl(mainImage)} alt={item.title} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                                    <div className="absolute top-2 right-2 flex gap-1">
                                        <button onClick={() => openModal(item)} className="p-2 bg-white/90 backdrop-blur-sm text-blue-600 rounded-lg shadow-sm hover:bg-white transition-colors"><Edit size={14} /></button>
                                        <button onClick={() => handleDelete(item.id)} className="p-2 bg-white/90 backdrop-blur-sm text-red-600 rounded-lg shadow-sm hover:bg-white transition-colors"><Trash2 size={14} /></button>
                                    </div>
                                    {images.length > 1 && (
                                        <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/60 backdrop-blur-md rounded-lg flex items-center gap-1.5 text-[10px] text-white font-black uppercase">
                                            <ImageIcon size={10} /> {images.length}
                                        </div>
                                    )}
                                </div>
                                <div className="p-4 flex flex-col flex-grow">
                                    <h3 className="text-slate-800 font-bold text-sm line-clamp-1 mb-1">{item.title}</h3>
                                    <p className="text-[10px] text-slate-400 font-medium line-clamp-2">{item.summary || item.content?.substring(0, 60)}</p>
                                </div>
                            </div>
                        );
                    })}
                    {(!impactScenarios || impactScenarios.length === 0) && (
                        <div className="col-span-full py-12 text-center bg-slate-50 rounded-[2rem] border border-dashed border-slate-200">
                            <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-3 text-blue-200"><Activity size={24} /></div>
                            <p className="text-slate-400 font-black uppercase tracking-widest text-[10px]">ምንም ተጨባጭ ውጤት አልተመዘገበም (No impact scenarios)</p>
                        </div>
                    )}
                </div>
            </AdminCard>

            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-4 bg-slate-900/60 backdrop-blur-sm overflow-y-auto">
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0, y: 10 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.95, opacity: 0, y: 10 }}
                            className="bg-white rounded-[2rem] w-full max-w-3xl shadow-2xl relative max-h-[90vh] flex flex-col"
                        >
                            <div className="p-6 flex items-center justify-between border-b border-slate-50">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-blue-900 text-white rounded-xl flex items-center justify-center shadow-lg"><Send size={20} /></div>
                                    <div>
                                        <h2 className="text-lg font-black text-slate-800 leading-tight">{editingItem ? 'ውጤት አርትዕ' : 'አዲስ ውጤት'}</h2>
                                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">የተጨባጭ ውጤቶች አርታኢ (Editor)</p>
                                    </div>
                                </div>
                                <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-slate-100 rounded-xl transition-colors text-slate-400"><X size={20} /></button>
                            </div>

                            <div className="flex-grow overflow-y-auto p-6">
                                {notification && (
                                    <div className={`mb-4 p-3 rounded-xl text-center text-[10px] font-black uppercase tracking-widest ${notification.type === 'success' ? 'bg-green-50 text-green-600' : notification.type === 'info' ? 'bg-blue-50 text-blue-600' : 'bg-red-50 text-red-600'}`}>
                                        {notification.message}
                                    </div>
                                )}

                                <form onSubmit={handleSave} className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-4">
                                            <div className="space-y-1.5">
                                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">ርዕስ (Title)</label>
                                                <input
                                                    type="text"
                                                    required
                                                    value={formData.title}
                                                    onChange={e => setFormData({ ...formData, title: e.target.value })}
                                                    className="w-full bg-slate-50 border border-slate-100 focus:border-blue-400 focus:bg-white px-4 py-3 rounded-xl font-bold text-slate-800 text-sm outline-none transition-all"
                                                    placeholder="የውጤቱ ርዕስ..."
                                                />
                                            </div>

                                            <div className="space-y-1.5">
                                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">አጭር ማጠቃለያ (Summary)</label>
                                                <textarea
                                                    rows="2"
                                                    value={formData.summary}
                                                    onChange={e => setFormData({ ...formData, summary: e.target.value })}
                                                    className="w-full bg-slate-50 border border-slate-100 focus:border-blue-400 focus:bg-white px-4 py-3 rounded-xl font-bold text-slate-800 text-sm outline-none transition-all resize-none"
                                                    placeholder="በጥቂት ቃላት..."
                                                />
                                            </div>

                                            <div className="space-y-1.5">
                                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">ምስሎች (Images)</label>
                                                <div className="space-y-3">
                                                    <div className="grid grid-cols-3 gap-2">
                                                        {formData.images.map((img, index) => (
                                                            <div key={index} className="aspect-square rounded-lg overflow-hidden border border-slate-100 relative group">
                                                                <img
                                                                    src={img instanceof File ? URL.createObjectURL(img) : api.getImageUrl(img)}
                                                                    alt="Preview"
                                                                    className="w-full h-full object-cover"
                                                                />
                                                                <button
                                                                    type="button"
                                                                    onClick={() => removeImage(index)}
                                                                    className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded-md opacity-0 group-hover:opacity-100 transition-opacity"
                                                                >
                                                                    <Trash2 size={10} />
                                                                </button>
                                                            </div>
                                                        ))}
                                                        {formData.images.length < 10 && (
                                                            <label className="aspect-square rounded-lg border-2 border-dashed border-slate-200 flex flex-col items-center justify-center gap-1 cursor-pointer hover:bg-slate-50 transition-colors text-slate-400">
                                                                <ImageIcon size={16} />
                                                                <span className="text-[8px] font-black uppercase">ምስል ጨምር (Add Image)</span>
                                                                <input type="file" accept="image/*" multiple onChange={handleImageChange} className="hidden" />
                                                            </label>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="space-y-1.5 flex flex-col h-full">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">ዝርዝር ይዘት (Detailed Content)</label>
                                            <textarea
                                                required
                                                value={formData.content}
                                                onChange={e => setFormData({ ...formData, content: e.target.value })}
                                                className="w-full flex-grow bg-slate-50 border border-slate-100 focus:border-blue-400 focus:bg-white px-4 py-3 rounded-xl font-bold text-slate-800 text-sm outline-none transition-all min-h-[150px]"
                                                placeholder="ሙሉ ዝርዝር እዚህ ይጻፉ..."
                                            />
                                        </div>
                                    </div>

                                    <div className="flex gap-3 pt-6 border-t border-slate-50">
                                        <button
                                            type="button"
                                            onClick={() => setIsModalOpen(false)}
                                            className="flex-1 py-3 bg-slate-100 text-slate-500 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-200 transition-all font-inter"
                                        >
                                            ሰርዝ
                                        </button>
                                        <button
                                            type="submit"
                                            className="flex-[2] py-3 bg-blue-900 text-white rounded-xl font-black text-[10px] uppercase tracking-widest shadow-xl shadow-blue-900/20 hover:bg-blue-800 transition-all flex items-center justify-center gap-2 font-inter"
                                        >
                                            <Save size={16} /> {editingItem ? 'አዘምን' : 'አስቀምጥ'}
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default ImpactScenariosEditor;
