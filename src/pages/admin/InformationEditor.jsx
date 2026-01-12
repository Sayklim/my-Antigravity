import React, { useState } from 'react';
import { useContent } from '../../context/ContentContext';
import { Plus, Edit, Trash2, X, Save, BookOpen, Layers, Link as LinkIcon, FileText, Video } from 'lucide-react';
import { motion } from 'framer-motion';
import { AdminCard, AdminButton } from '../../components/admin/ui/AdminComponents';

const InformationEditor = () => {
    const { infoItems, addInfoItem, updateInfoItem, deleteInfoItem } = useContent();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        category: '',
        type: 'Article',
        link: ''
    });

    const openModal = (item = null) => {
        if (item) {
            setEditingItem(item);
            setFormData({ ...item });
        } else {
            setEditingItem(null);
            setFormData({
                title: '',
                description: '',
                category: '',
                type: 'Article',
                link: ''
            });
        }
        setIsModalOpen(true);
    };

    const handleSave = async (e) => {
        e.preventDefault();
        if (editingItem) {
            await updateInfoItem(editingItem.id, formData);
        } else {
            await addInfoItem(formData);
        }
        setIsModalOpen(false);
    };

    const handleDelete = async (id) => {
        if (window.confirm('እርግጠኛ ነዎት ይህን የመረጃ ምንጭ መሰረዝ ይፈልጋሉ?')) {
            await deleteInfoItem(id);
        }
    };

    return (
        <div className="space-y-8">
            <AdminCard
                title="የመረጃ ማእከል አስተዳደር"
                action={<AdminButton icon={Plus} onClick={() => openModal()}>መረጃ ጨምር</AdminButton>}
            >
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-gray-100 text-[10px] font-black uppercase text-slate-400 tracking-widest">
                                <th className="py-4 px-4">መረጃ</th>
                                <th className="py-4 px-4">ምድብ</th>
                                <th className="py-4 px-4">አይነት</th>
                                <th className="py-4 px-4 text-right">ድርጊቶች</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {(infoItems || []).map((item) => (
                                <tr key={item.id} className="group hover:bg-slate-50 transition-colors">
                                    <td className="py-4 px-4">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
                                                {item.type === 'Video' ? <Video size={18} /> : <FileText size={18} />}
                                            </div>
                                            <div>
                                                <p className="font-bold text-slate-800 text-sm">{item.title}</p>
                                                <p className="text-xs text-slate-400 truncate max-w-xs">{item.description}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-4 px-4 font-bold text-xs text-slate-500">{item.category}</td>
                                    <td className="py-4 px-4">
                                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${item.type === 'Video' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}>
                                            {item.type}
                                        </span>
                                    </td>
                                    <td className="py-4 px-4 text-right">
                                        <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button onClick={() => openModal(item)} className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"><Edit size={18} /></button>
                                            <button onClick={() => handleDelete(item.id)} className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"><Trash2 size={18} /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </AdminCard>

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="bg-white rounded-3xl w-full max-w-lg shadow-2xl p-8 overflow-hidden relative"
                    >
                        <button onClick={() => setIsModalOpen(false)} className="absolute top-6 right-6 p-2 hover:bg-slate-100 rounded-xl transition-colors text-slate-400"><X size={20} /></button>

                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 bg-blue-900 text-white rounded-xl flex items-center justify-center shadow-lg"><BookOpen size={20} /></div>
                            <h2 className="text-2xl font-black text-slate-800">{editingItem ? 'መረጃ አርትዕ' : 'አዲስ መረጃ'}</h2>
                        </div>

                        <form onSubmit={handleSave} className="space-y-4">
                            <div className="space-y-1.5">
                                <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest px-1">የመረጃ ርዕስ</label>
                                <input
                                    type="text"
                                    required
                                    value={formData.title}
                                    onChange={e => setFormData({ ...formData, title: e.target.value })}
                                    className="w-full bg-slate-50 border-2 border-transparent focus:border-blue-100 focus:bg-white px-4 py-3 rounded-xl font-bold text-slate-800 text-sm outline-none transition-all"
                                />
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest px-1">መግለጫ</label>
                                <textarea
                                    rows="2"
                                    required
                                    value={formData.description}
                                    onChange={e => setFormData({ ...formData, description: e.target.value })}
                                    className="w-full bg-slate-50 border-2 border-transparent focus:border-blue-100 focus:bg-white px-4 py-3 rounded-xl font-bold text-slate-800 text-sm outline-none transition-all resize-none"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1.5">
                                    <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest px-1">ምድብ</label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="ለምሳሌ: ቴክኒካል መመሪያ"
                                        value={formData.category}
                                        onChange={e => setFormData({ ...formData, category: e.target.value })}
                                        className="w-full bg-slate-50 border-2 border-transparent focus:border-blue-100 focus:bg-white px-4 py-3 rounded-xl font-bold text-slate-800 text-sm outline-none transition-all"
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest px-1">የመረጃ አይነት</label>
                                    <div className="flex gap-2">
                                        {['Article', 'Video'].map(t => (
                                            <button
                                                key={t}
                                                type="button"
                                                onClick={() => setFormData({ ...formData, type: t })}
                                                className={`flex-1 py-3 rounded-xl font-black text-[10px] uppercase tracking-wider transition-all ${formData.type === t ? 'bg-blue-900 text-white' : 'bg-slate-50 text-slate-400'}`}
                                            >
                                                {t}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest px-1">የውጭ አገናኝ</label>
                                <div className="relative">
                                    <LinkIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={16} />
                                    <input
                                        type="url"
                                        required
                                        placeholder="https://..."
                                        value={formData.link}
                                        onChange={e => setFormData({ ...formData, link: e.target.value })}
                                        className="w-full bg-slate-50 border-2 border-transparent focus:border-blue-100 focus:bg-white pl-12 pr-4 py-3 rounded-xl font-bold text-slate-800 text-sm outline-none transition-all"
                                    />
                                </div>
                            </div>

                            <div className="flex gap-2 pt-2">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setFormData({
                                            title: '',
                                            description: '',
                                            category: '',
                                            type: 'Article',
                                            link: ''
                                        });
                                    }}
                                    className="flex-1 py-3 bg-slate-100 text-slate-600 rounded-xl font-black text-xs uppercase tracking-wider hover:bg-slate-200 transition-all"
                                >
                                    አጽዳ
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="flex-1 py-3 bg-slate-100 text-slate-600 rounded-xl font-black text-xs uppercase tracking-wider hover:bg-slate-200 transition-all"
                                >
                                    ሰርዝ
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 py-3 bg-blue-900 text-white rounded-xl font-black text-xs uppercase tracking-wider shadow-lg shadow-blue-950/20 hover:bg-blue-800 transition-all flex items-center justify-center gap-2"
                                >
                                    <Save size={16} /> {editingItem ? 'አዘምን' : 'ፍጠር'}
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}
        </div>
    );
};

export default InformationEditor;
