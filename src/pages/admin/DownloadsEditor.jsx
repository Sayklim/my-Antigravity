import React, { useState } from 'react';
import { useContent } from '../../context/ContentContext';
import { Plus, Edit, Trash2, X, Save, FileText, Download, Link as LinkIcon, Box, Upload } from 'lucide-react';
import { motion } from 'framer-motion';
import { AdminCard, AdminButton } from '../../components/admin/ui/AdminComponents';

const DownloadsEditor = () => {
    const { downloads, addDownload, updateDownload, deleteDownload } = useContent();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [selectedFile, setSelectedFile] = useState(null);
    const [notification, setNotification] = useState(null);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        category: '',
        fileUrl: '',
        size: ''
    });

    const openModal = (item = null) => {
        if (item) {
            setEditingItem(item);
            setFormData({ ...item });
            setSelectedFile(null);
        } else {
            setEditingItem(null);
            setFormData({
                title: '',
                description: '',
                category: '',
                fileUrl: '',
                size: ''
            });
            setSelectedFile(null);
        }
        setIsModalOpen(true);
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setSelectedFile(file);
            // Auto-fill size
            const sizeInMB = (file.size / (1024 * 1024)).toFixed(2);
            setFormData({
                ...formData,
                size: `${sizeInMB} MB`,
                title: formData.title || file.name.replace(/\.[^/.]+$/, '') // Auto-fill title if empty
            });
        }
    };

    const handleSave = async (e) => {
        e.preventDefault();

        const submitData = new FormData();
        submitData.append('title', formData.title);
        submitData.append('description', formData.description || '');
        submitData.append('category', formData.category);
        submitData.append('size', formData.size);

        if (selectedFile) {
            submitData.append('file', selectedFile);
        } else if (formData.fileUrl) {
            submitData.append('fileUrl', formData.fileUrl);
        }

        if (editingItem) {
            await updateDownload(editingItem.id, submitData);
            setNotification({ type: 'success', message: 'ፋይሉ በተሳካ ሁኔታ ተዘምኗል' });
        } else {
            await addDownload(submitData);
            setNotification({ type: 'success', message: 'አዲስ ፋይል በተሳካ ሁኔታ ተጨምሯል' });
        }
        setIsModalOpen(false);
        setSelectedFile(null);
        setTimeout(() => setNotification(null), 3000);
    };

    const handleDelete = async (id) => {
        if (window.confirm('እርግጠኛ ነዎት ይህን ፋይል መሰረዝ ይፈልጋሉ?')) {
            await deleteDownload(id);
        }
    };

    return (
        <div className="space-y-8">
            <AdminCard
                title="የዶክመንት ማውረጃ አስተዳደር"
                action={<AdminButton icon={Plus} onClick={() => openModal()}>ፋይል ጨምር</AdminButton>}
            >
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-gray-100 text-[10px] font-black uppercase text-slate-400 tracking-widest">
                                <th className="py-4 px-4">ሰነድ</th>
                                <th className="py-4 px-4">ምድብ</th>
                                <th className="py-4 px-4">መጠን</th>
                                <th className="py-4 px-4 text-right">ድርጊቶች</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {(downloads || []).map((file) => (
                                <tr key={file.id} className="group hover:bg-slate-50 transition-colors">
                                    <td className="py-4 px-4">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
                                                <Download size={18} />
                                            </div>
                                            <div>
                                                <p className="font-bold text-slate-800 text-sm">{file.title}</p>
                                                <p className="text-[10px] text-slate-400 font-mono truncate max-w-xs">{file.fileUrl}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-4 px-4 font-bold text-xs text-slate-500">{file.category}</td>
                                    <td className="py-4 px-4">
                                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">
                                            {file.size || 'Unknown'}
                                        </span>
                                    </td>
                                    <td className="py-4 px-4 text-right">
                                        <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button onClick={() => openModal(file)} className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"><Edit size={18} /></button>
                                            <button onClick={() => handleDelete(file.id)} className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"><Trash2 size={18} /></button>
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
                            <div className="w-10 h-10 bg-blue-900 text-white rounded-xl flex items-center justify-center shadow-lg"><Download size={20} /></div>
                            <h2 className="text-2xl font-black text-slate-800">{editingItem ? 'ፋይል አርትዕ' : 'አዲስ ፋይል'}</h2>
                        </div>

                        {notification && (
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className={`mb-4 p-4 rounded-xl text-xs font-black uppercase tracking-widest text-center ${notification.type === 'success' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}
                            >
                                {notification.message}
                            </motion.div>
                        )}

                        <form onSubmit={handleSave} className="space-y-4">
                            <div className="space-y-1.5">
                                <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest px-1">የሰነድ ርዕስ</label>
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
                                    value={formData.description || ''}
                                    onChange={e => setFormData({ ...formData, description: e.target.value })}
                                    className="w-full bg-slate-50 border-2 border-transparent focus:border-blue-100 focus:bg-white px-4 py-3 rounded-xl font-bold text-slate-800 text-sm outline-none transition-all resize-none"
                                    placeholder="ስለ ፋይሉ አጭር መግለጫ..."
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1.5">
                                    <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest px-1">ምድብ</label>
                                    <select
                                        required
                                        value={formData.category}
                                        onChange={e => setFormData({ ...formData, category: e.target.value })}
                                        className="w-full bg-slate-50 border-2 border-transparent focus:border-blue-100 focus:bg-white px-4 py-3 rounded-xl font-bold text-slate-800 text-sm outline-none transition-all"
                                    >
                                        <option value="">ምድብ ይምረጡ</option>
                                        <option value="Directive">Directive</option>
                                        <option value="Application Forms">Application Forms</option>
                                        <option value="Manual">Manual</option>
                                        <option value="Policy">Policy</option>
                                    </select>
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest px-1">የፋይል መጠን</label>
                                    <input
                                        type="text"
                                        placeholder="ለምሳሌ: 2.4 MB"
                                        value={formData.size}
                                        onChange={e => setFormData({ ...formData, size: e.target.value })}
                                        className="w-full bg-slate-50 border-2 border-transparent focus:border-blue-100 focus:bg-white px-4 py-3 rounded-xl font-bold text-slate-800 text-sm outline-none transition-all"
                                    />
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest px-1">ፋይል ይምረጡ</label>
                                <div className="relative">
                                    <input
                                        type="file"
                                        id="file-upload"
                                        onChange={handleFileChange}
                                        className="hidden"
                                        accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.zip,.rar"
                                    />
                                    <label
                                        htmlFor="file-upload"
                                        className="w-full bg-slate-50 border-2 border-dashed border-slate-200 hover:border-blue-300 focus:border-blue-100 focus:bg-white p-4 rounded-xl font-bold text-slate-800 outline-none transition-all cursor-pointer flex flex-col items-center justify-center gap-2 group"
                                    >
                                        <div className="w-12 h-12 bg-blue-50 group-hover:bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center transition-colors">
                                            <Upload size={20} />
                                        </div>
                                        {selectedFile ? (
                                            <div className="text-center">
                                                <p className="text-xs font-black text-blue-900">{selectedFile.name}</p>
                                                <p className="text-[10px] text-slate-400 mt-0.5">{(selectedFile.size / (1024 * 1024)).toFixed(2)} MB</p>
                                            </div>
                                        ) : editingItem && formData.fileUrl ? (
                                            <div className="text-center">
                                                <p className="text-xs font-black text-slate-600">አሁን ያለው ፋይል</p>
                                                <p className="text-[10px] text-slate-400 mt-0.5 truncate max-w-xs">{formData.fileUrl}</p>
                                            </div>
                                        ) : (
                                            <div className="text-center">
                                                <p className="text-xs font-black text-slate-600">ፋይል ለመምረጥ ይጫኑ</p>
                                                <p className="text-[10px] text-slate-400 mt-0.5">PDF, DOC, XLS, PPT, ZIP</p>
                                            </div>
                                        )}
                                    </label>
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
                                            fileUrl: '',
                                            size: ''
                                        });
                                        setSelectedFile(null);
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
                                    <Save size={16} /> {editingItem ? 'አዘምን' : 'ጨምር'}
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}
        </div>
    );
};

export default DownloadsEditor;
