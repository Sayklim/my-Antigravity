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
        summary: '',
        description: '',
        category: 'Data Records',
        type: 'Article',
        link: '',
        resources: {
            links: [],
            docs: [],
            media: [],
            images: [],
            comments: []
        }
    });
    const [newFiles, setNewFiles] = useState([]); // Temporary holder for new file uploads

    const openModal = (item = null) => {
        if (item) {
            setEditingItem(item);
            let resources = { links: [], docs: [], media: [], images: [], comments: [] };
            try {
                if (item.resources) {
                    resources = typeof item.resources === 'string' ? JSON.parse(item.resources) : item.resources;
                }
            } catch (e) { console.error("Resource parse error", e); }

            setFormData({
                ...item,
                resources
            });
        } else {
            setEditingItem(null);
            setFormData({
                title: '',
                summary: '',
                description: '',
                category: 'Data Records',
                type: 'Article',
                link: '',
                resources: {
                    links: [],
                    docs: [],
                    media: [],
                    images: [],
                    comments: []
                }
            });
        }
        setNewFiles([]);
        setIsModalOpen(true);
    };

    const handleSave = async (e) => {
        e.preventDefault();

        // Ensure type and category have defaults if empty
        const submissionData = {
            ...formData,
            type: formData.type || 'Article',
            category: formData.category || 'Data Records',
            files: newFiles
        };

        let success = false;
        if (editingItem) {
            success = await updateInfoItem(editingItem.id, submissionData);
        } else {
            success = await addInfoItem(submissionData);
        }

        if (success) {
            setIsModalOpen(false);
            setEditingItem(null);
            setNewFiles([]);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('ይህን መረጃ በቋሚነት መሰረዝ ይፈልጋሉ? (Are you sure you want to delete this?)')) {
            await deleteInfoItem(id);
        }
    };

    const addResourceItem = (group, value) => {
        const updated = { ...formData.resources };
        updated[group] = [...(updated[group] || []), value];
        setFormData({ ...formData, resources: updated });
    };

    const removeResourceItem = (group, index) => {
        const updated = { ...formData.resources };
        updated[group] = updated[group].filter((_, i) => i !== index);
        setFormData({ ...formData, resources: updated });
    };

    const handleFileChange = (e) => {
        const files = Array.from(e.target.files);
        setNewFiles(prev => [...prev, ...files]);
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
                                                <p className="text-[10px] text-slate-400 truncate max-w-xs">{item.summary || item.description}</p>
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
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm overflow-y-auto">
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="bg-white rounded-[3rem] w-full max-w-4xl shadow-2xl p-8 my-8 relative"
                    >
                        <button onClick={() => setIsModalOpen(false)} className="absolute top-8 right-8 p-2 hover:bg-slate-100 rounded-2xl transition-colors text-slate-400"><X size={24} /></button>

                        <div className="flex items-center gap-4 mb-10">
                            <div className="w-14 h-14 bg-blue-900 text-white rounded-[1.5rem] flex items-center justify-center shadow-xl"><BookOpen size={28} /></div>
                            <div>
                                <h2 className="text-3xl font-black text-slate-800 tracking-tight">{editingItem ? 'መረጃ አርትዕ' : 'አዲስ መረጃ'}</h2>
                                <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-1">የመረጃ ማዕከል ሀብቶች አስተዳዳሪ (Resource Manager)</p>
                            </div>
                        </div>

                        <form onSubmit={handleSave} className="space-y-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {/* Basic Info */}
                                <div className="space-y-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-1">የመረጃ ርዕስ (Title)</label>
                                        <input
                                            type="text"
                                            required
                                            value={formData.title}
                                            onChange={e => setFormData({ ...formData, title: e.target.value })}
                                            className="w-full bg-slate-50 border-2 border-transparent focus:border-blue-100 focus:bg-white px-5 py-4 rounded-2xl font-bold text-slate-800 text-sm outline-none transition-all shadow-inner"
                                            placeholder="Enter Resource Title"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-1">አጭር መግለጫ (Summary)</label>
                                        <textarea
                                            rows="3"
                                            value={formData.summary || ''}
                                            onChange={e => setFormData({ ...formData, summary: e.target.value })}
                                            className="w-full bg-slate-50 border-2 border-transparent focus:border-blue-100 focus:bg-white px-5 py-4 rounded-2xl font-bold text-slate-800 text-sm outline-none transition-all resize-none shadow-inner"
                                            placeholder="Enter Short Summary"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-1">ምድብ (Category)</label>
                                        <select
                                            value={formData.category}
                                            onChange={e => setFormData({ ...formData, category: e.target.value })}
                                            className="w-full bg-slate-50 border-2 border-transparent focus:border-blue-100 focus:bg-white px-5 py-4 rounded-2xl font-black text-slate-800 text-sm outline-none transition-all shadow-inner"
                                        >
                                            <option value="Survey Data">Survey Data</option>
                                            <option value="አጋር ተቋማት መረጃዎች">አጋር ተቋማት መረጃዎች</option>
                                            <option value="Data Records">Data Records</option>
                                        </select>
                                    </div>
                                </div>

                                {/* Body Content */}
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-1">ሙሉ መግለጫ (Body Description)</label>
                                    <textarea
                                        value={formData.description || ''}
                                        onChange={e => setFormData({ ...formData, description: e.target.value })}
                                        className="w-full h-full bg-slate-50 border-2 border-transparent focus:border-blue-100 focus:bg-white px-5 py-4 rounded-2xl font-bold text-slate-800 text-sm outline-none transition-all min-h-[300px] shadow-inner"
                                        placeholder="Enter Full Body Description..."
                                    />
                                </div>
                            </div>

                            <hr className="border-slate-100" />

                            {/* Resources Management */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                {/* Left Side: Interactive Adders */}
                                <div className="space-y-8">
                                    <h3 className="text-xl font-black text-blue-950 flex items-center gap-2">
                                        <Layers size={20} className="text-blue-600" /> ተያያዥ መረጃዎች (Resource Attachments)
                                    </h3>

                                    {/* Links */}
                                    <div className="bg-slate-50 p-6 rounded-[2rem] border border-slate-100">
                                        <div className="flex justify-between items-center mb-4">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">የድረ-ገጽ ሊንኮች (Web Links)</label>
                                            <button type="button" onClick={() => {
                                                const url = prompt('Enter URL:');
                                                if (url) addResourceItem('links', url);
                                            }} className="p-1.5 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-all"><Plus size={16} /></button>
                                        </div>
                                        <div className="space-y-2">
                                            {formData.resources?.links?.map((link, i) => (
                                                <div key={i} className="flex items-center gap-2 bg-white px-3 py-2 rounded-xl text-[10px] font-bold border border-slate-100">
                                                    <span className="truncate flex-grow">{link}</span>
                                                    <button type="button" onClick={() => removeResourceItem('links', i)} className="text-red-400 hover:text-red-600"><Trash2 size={12} /></button>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Comments / Admin Notes */}
                                    <div className="bg-slate-50 p-6 rounded-[2rem] border border-slate-100">
                                        <div className="flex justify-between items-center mb-4">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">የውስጥ አስተያየቶች/ማስታወሻዎች (Internal Notes)</label>
                                            <button type="button" onClick={() => {
                                                const comment = prompt('Enter Comment:');
                                                if (comment) addResourceItem('comments', comment);
                                            }} className="p-1.5 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-all"><Plus size={16} /></button>
                                        </div>
                                        <div className="space-y-2">
                                            {formData.resources?.comments?.map((c, i) => (
                                                <div key={i} className="flex items-start gap-2 bg-white px-3 py-2 rounded-xl text-[10px] font-bold border border-slate-100 italic text-slate-500">
                                                    <span className="flex-grow">"{c}"</span>
                                                    <button type="button" onClick={() => removeResourceItem('comments', i)} className="text-red-400 hover:text-red-600 shrink-0"><Trash2 size={12} /></button>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* Right Side: File Uploaders */}
                                <div className="space-y-6 bg-blue-50/30 p-8 rounded-[2.5rem] border border-blue-100">
                                    <h4 className="text-sm font-black text-blue-900 uppercase tracking-widest mb-4">ፋይሎች እና ሚዲያ (Files & Media)</h4>

                                    <div className="space-y-4">
                                        <div className="p-6 bg-white rounded-2xl border-2 border-dashed border-blue-200 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-blue-50 transition-all relative">
                                            <input type="file" multiple onChange={handleFileChange} className="absolute inset-0 opacity-0 cursor-pointer" />
                                            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-3"><Upload size={24} /></div>
                                            <p className="font-black text-xs text-blue-900 uppercase tracking-tighter">ፋይሎችን ለመጫን እዚህ ይጫኑ</p>
                                            <p className="text-[9px] text-slate-400 font-bold mt-1">PDF, Word, Excel, PPT, Media, Images</p>
                                        </div>

                                        {/* New Files Preview */}
                                        <div className="space-y-2">
                                            {newFiles.map((file, i) => (
                                                <div key={i} className="flex items-center gap-2 bg-white/60 p-2 rounded-xl text-[10px] font-bold border border-blue-100">
                                                    <div className="w-6 h-6 bg-blue-500 text-white rounded flex items-center justify-center shrink-0">
                                                        {file.type.includes('image') ? <Plus size={12} /> : <FileText size={12} />}
                                                    </div>
                                                    <span className="truncate flex-grow">{file.name}</span>
                                                    <button type="button" onClick={() => setNewFiles(prev => prev.filter((_, idx) => idx !== i))} className="text-red-400"><Trash2 size={12} /></button>
                                                </div>
                                            ))}
                                        </div>

                                        {/* Existing Files Preview */}
                                        <div className="space-y-4 pt-4 border-t border-blue-100">
                                            <p className="text-[9px] font-black text-blue-900/40 uppercase tracking-widest">አሁን ያሉ ተያያዥ ፋይሎች (Existing Attachments)</p>
                                            {[
                                                ...(formData.resources?.docs || []),
                                                ...(formData.resources?.media || []),
                                                ...(formData.resources?.images || [])
                                            ].map((res, i) => (
                                                <div key={i} className="flex items-center gap-2 bg-white/40 p-2 rounded-xl text-[9px] font-bold border border-slate-100 group">
                                                    <span className="truncate flex-grow opacity-60">{typeof res === 'string' ? res : res.path || res.name}</span>
                                                    <button type="button" onClick={() => {
                                                        // Complex remove logic: find which group it belongs to and remove
                                                        const updated = { ...formData.resources };
                                                        if (updated.docs.includes(res)) updated.docs = updated.docs.filter(item => item !== res);
                                                        if (updated.media.includes(res)) updated.media = updated.media.filter(item => item !== res);
                                                        if (updated.images.includes(res)) updated.images = updated.images.filter(item => item !== res);
                                                        setFormData({ ...formData, resources: updated });
                                                    }} className="text-red-300 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-opacity"><Trash2 size={10} /></button>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex gap-4 pt-10 border-t border-slate-100">
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="px-10 py-5 bg-slate-100 text-slate-500 rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:bg-slate-200 transition-all flex-grow md:flex-grow-0"
                                >
                                    ሰርዝ (Cancel)
                                </button>
                                <button
                                    type="submit"
                                    className="px-12 py-5 bg-blue-900 text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-2xl shadow-blue-900/30 hover:bg-blue-800 transition-all flex items-center justify-center gap-3 flex-grow md:flex-grow-0 ml-auto"
                                >
                                    <Save size={20} /> {editingItem ? 'ሁሉንም አዘምን' : 'መረጃውን ፍጠር'}
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}
        </div>
    );
};

const Upload = ({ size }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" /></svg>
);

export default InformationEditor;
