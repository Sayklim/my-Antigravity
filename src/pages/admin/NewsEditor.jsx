import React, { useState } from 'react';
import { useContent } from '../../context/ContentContext';
import { Save, Plus, Trash2, CheckCircle, Clock, Edit } from 'lucide-react';
import { api } from '../../utils/api';
import { motion, AnimatePresence } from 'framer-motion';
import { AdminCard, AdminInput, AdminTextArea, AdminButton } from '../../components/admin/ui/AdminComponents';

const NewsEditor = () => {
    const { news, addNews, updateNews, deleteNews } = useContent();
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState({
        title: '',
        summary: '',
        content: '',
        date: new Date().toISOString().split('T')[0],
        status: 'Published',
        category: 'HEAD_OFFICE',
        isArchived: false,
        image: ''
    });
    const [previewImage, setPreviewImage] = useState(null);
    const [isCreating, setIsCreating] = useState(false);
    const [notification, setNotification] = useState(null);

    const showNotification = (message) => {
        setNotification(message);
        setTimeout(() => setNotification(null), 3000);
    };

    const handleEdit = (item) => {
        setEditingId(item.id);
        const { id, createdAt, ...rest } = item;
        setFormData(rest);
        setPreviewImage(item.image);
        setIsCreating(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleNew = () => {
        setFormData({
            title: '',
            summary: '',
            content: '',
            date: new Date().toISOString().split('T')[0],
            status: 'Published',
            category: 'HEAD_OFFICE',
            isArchived: false,
            image: ''
        });
        setPreviewImage(null);
        setEditingId(null);
        setIsCreating(true);
    };

    const handleCancel = () => {
        setEditingId(null);
        setIsCreating(false);
        setFormData({
            title: '',
            summary: '',
            content: '',
            date: new Date().toISOString().split('T')[0],
            status: 'Published',
            category: 'HEAD_OFFICE',
            isArchived: false,
            image: ''
        });
        setPreviewImage(null);
    };

    const handleSave = async () => {
        if (!formData.title || !formData.summary) {
            alert('Please fill in title and summary');
            return;
        }

        let success = false;
        if (editingId) {
            success = await updateNews(editingId, formData);
            if (success) showNotification('News article updated successfully!');
        } else {
            success = await addNews(formData);
            if (success) showNotification('News article published successfully!');
        }

        if (success) {
            handleCancel();
        } else {
            alert('Failed to save news article. Please try again.');
        }
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this news article?')) {
            deleteNews(id);
            if (editingId === id) {
                handleCancel();
            }
        }
    };

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            setFormData({ ...formData, image: file });
            setPreviewImage(URL.createObjectURL(file));
        }
    };

    const isEditing = editingId !== null || isCreating;

    return (
        <div className="space-y-8">
            {/* Success Notification */}
            <AnimatePresence>
                {notification && (
                    <motion.div
                        initial={{ opacity: 0, y: -50 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -50 }}
                        className="fixed top-24 right-4 z-[100] bg-blue-900 text-white px-8 py-4 rounded-2xl shadow-2xl flex items-center gap-3 border border-blue-800"
                    >
                        <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                            <CheckCircle size={18} />
                        </div>
                        <span className="font-black text-sm uppercase tracking-wider">{notification}</span>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Header Action */}
            {!isEditing && (
                <div className="flex justify-end">
                    <AdminButton onClick={handleNew} icon={Plus}>Add News Article</AdminButton>
                </div>
            )}

            {/* Editor Form */}
            <AnimatePresence>
                {isEditing && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                    >
                        <AdminCard title={editingId ? 'Edit News Article' : 'Create New Article'}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-6">
                                    <AdminInput
                                        label="Article Title"
                                        value={formData.title}
                                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                        placeholder="Enter news headline..."
                                    />
                                    <AdminTextArea
                                        label="Summary"
                                        value={formData.summary}
                                        onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
                                        placeholder="Brief description..."
                                        minHeight="120px"
                                    />
                                    <div className="grid grid-cols-2 gap-4">
                                        <AdminInput
                                            label="Publication Date"
                                            type="date"
                                            value={formData.date}
                                            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                        />
                                        <div>
                                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 block">
                                                Status
                                            </label>
                                            <select
                                                value={formData.status}
                                                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                                                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 font-bold text-gray-800 focus:border-blue-400 outline-none transition-all"
                                            >
                                                <option value="Published">Published</option>
                                                <option value="Draft">Draft</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-1 gap-4">
                                        <div>
                                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 block">
                                                Category
                                            </label>
                                            <select
                                                value={formData.category || 'HEAD_OFFICE'}
                                                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 font-bold text-gray-800 focus:border-blue-400 outline-none transition-all"
                                            >
                                                <option value="HEAD_OFFICE">Head Office</option>
                                                <option value="CENTERS">from Centers</option>
                                                <option value="EXTERNAL">External Sources</option>
                                            </select>
                                        </div>
                                        <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                                            <div className="flex-grow">
                                                <h4 className="text-xs font-black text-blue-950 uppercase">Archive Article</h4>
                                                <p className="text-[10px] text-gray-500 font-bold">Hidden from public list</p>
                                            </div>
                                            <label className="relative inline-flex items-center cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    className="sr-only peer"
                                                    checked={formData.isArchived || false}
                                                    onChange={(e) => setFormData({ ...formData, isArchived: e.target.checked })}
                                                />
                                                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                                            </label>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 block">
                                        Featured Image
                                    </label>
                                    <div className="space-y-4">
                                        {previewImage ? (
                                            <div className="relative w-full h-64 bg-gray-50 rounded-2xl overflow-hidden border border-gray-100">
                                                <img src={api.getImageUrl(previewImage)} alt="Preview" className="w-full h-full object-cover" />
                                            </div>
                                        ) : (
                                            <div className="w-full h-64 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200 flex items-center justify-center text-gray-400 font-medium">
                                                No image selected
                                            </div>
                                        )}
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={handleImageUpload}
                                            className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-blue-50 file:text-blue-600 hover:file:bg-blue-100 cursor-pointer"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="mt-8">
                                <AdminTextArea
                                    label="Full Content"
                                    value={formData.content || ''}
                                    onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                                    placeholder="Full article content..."
                                    minHeight="300px"
                                />
                            </div>

                            <div className="flex justify-end gap-4 mt-8 pt-6 border-t border-gray-100">
                                <AdminButton onClick={handleCancel} variant="secondary">Cancel</AdminButton>
                                <AdminButton onClick={handleSave} icon={Save}>{editingId ? 'Update Article' : 'Publish Article'}</AdminButton>
                            </div>
                        </AdminCard>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* List View */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full">
                    <thead className="bg-gray-50 border-b border-gray-100">
                        <tr>
                            <th className="px-6 py-4 text-left text-xs font-black text-gray-400 uppercase tracking-widest">Article</th>
                            <th className="px-6 py-4 text-left text-xs font-black text-gray-400 uppercase tracking-widest">Status</th>
                            <th className="px-6 py-4 text-right text-xs font-black text-gray-400 uppercase tracking-widest">Date</th>
                            <th className="px-6 py-4 text-right text-xs font-black text-gray-400 uppercase tracking-widest">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {news.map((item) => (
                            <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-4">
                                        {item.image && (
                                            <div className="w-12 h-12 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                                                <img src={api.getImageUrl(item.image)} alt="" className="w-full h-full object-cover" />
                                            </div>
                                        )}
                                        <div>
                                            <p className="font-bold text-slate-800 line-clamp-1">{item.title}</p>
                                            <p className="text-xs text-slate-500 line-clamp-1">{item.summary}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold ${item.status === 'Published' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
                                        }`}>
                                        {item.status === 'Published' ? <CheckCircle size={12} /> : <Clock size={12} />}
                                        {item.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right text-sm text-slate-500 font-medium">
                                    {item.date}
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex items-center justify-end gap-2">
                                        <button onClick={() => handleEdit(item)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                                            <Edit size={16} />
                                        </button>
                                        <button onClick={() => handleDelete(item.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {news.length === 0 && (
                    <div className="text-center py-12">
                        <p className="text-gray-400 font-medium">No news articles yet.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default NewsEditor;
