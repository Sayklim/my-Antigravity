import React, { useState } from 'react';
import { useContent } from '../../context/ContentContext';
import { Save, Plus, Trash2, Image, Calendar, CheckCircle, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NewsEditor = () => {
    const { news, addNews, updateNews, deleteNews } = useContent();
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState({
        title: '',
        summary: '',
        content: '',
        date: new Date().toISOString().split('T')[0],
        status: 'Published',
        image: ''
    });
    const [isCreating, setIsCreating] = useState(false);
    const [notification, setNotification] = useState(null);

    const showNotification = (message) => {
        setNotification(message);
        setTimeout(() => setNotification(null), 3000);
    };

    const handleEdit = (item) => {
        setEditingId(item.id);
        setFormData(item);
        setIsCreating(false);
    };

    const handleNew = () => {
        setFormData({
            title: '',
            summary: '',
            date: new Date().toISOString().split('T')[0],
            status: 'Published',
            image: ''
        });
        setEditingId(null);
        setIsCreating(true);
    };

    const handleCancel = () => {
        setEditingId(null);
        setIsCreating(false);
        setFormData({
            title: '',
            summary: '',
            date: new Date().toISOString().split('T')[0],
            status: 'Published',
            image: ''
        });
    };

    const handleSave = () => {
        if (!formData.title || !formData.summary) {
            alert('Please fill in title and summary');
            return;
        }

        if (editingId) {
            updateNews(editingId, formData);
            showNotification('News article updated successfully!');
        } else {
            addNews(formData);
            showNotification('News article published successfully!');
        }
        handleCancel();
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
            const reader = new FileReader();
            reader.onloadend = () => {
                setFormData({ ...formData, image: reader.result });
            };
            reader.readAsDataURL(file);
        }
    };

    const isEditing = editingId !== null || isCreating;

    return (
        <div className="space-y-6">
            {/* Success Notification */}
            <AnimatePresence>
                {notification && (
                    <motion.div
                        initial={{ opacity: 0, y: -50 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -50 }}
                        className="fixed top-4 right-4 z-50 bg-green-500 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3"
                    >
                        <CheckCircle size={24} />
                        <span className="font-bold">{notification}</span>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Header */}
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-black text-gray-800">News Management</h2>
                    <p className="text-sm text-gray-500 mt-1">Create and manage news articles</p>
                </div>
                {!isEditing && (
                    <button
                        onClick={handleNew}
                        className="bg-blue-900 text-white px-6 py-3 rounded-xl flex items-center gap-2 font-bold hover:bg-blue-800 transition-all shadow-lg"
                    >
                        <Plus size={20} /> Add News Article
                    </button>
                )}
            </div>

            {/* Editor Form */}
            <AnimatePresence>
                {isEditing && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="bg-white rounded-2xl p-8 shadow-lg border-2 border-blue-100"
                    >
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-black text-gray-800">
                                {editingId ? 'Edit News Article' : 'Create New Article'}
                            </h3>
                            <button
                                onClick={handleCancel}
                                className="text-gray-400 hover:text-gray-600 transition-colors"
                            >
                                <Trash2 size={20} />
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Left Column */}
                            <div className="space-y-6">
                                <div>
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 block">
                                        Article Title
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.title}
                                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                        placeholder="Enter news headline..."
                                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-bold text-gray-800 focus:border-blue-400 outline-none transition-all"
                                    />
                                </div>

                                <div>
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 block">
                                        Summary
                                    </label>
                                    <textarea
                                        value={formData.summary}
                                        onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
                                        placeholder="Brief description of the news..."
                                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-medium text-gray-600 focus:border-blue-400 outline-none transition-all min-h-[150px]"
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 block">
                                            Publication Date
                                        </label>
                                        <input
                                            type="date"
                                            value={formData.date}
                                            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-medium text-gray-600 focus:border-blue-400 outline-none transition-all"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 block">
                                            Status
                                        </label>
                                        <select
                                            value={formData.status}
                                            onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                                            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-bold text-gray-800 focus:border-blue-400 outline-none transition-all"
                                        >
                                            <option value="Published">Published</option>
                                            <option value="Draft">Draft</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            {/* Right Column - Image */}
                            <div className="space-y-4">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 block">
                                    Featured Image
                                </label>
                                <div className="space-y-4">
                                    {formData.image && (
                                        <div className="relative w-full h-64 bg-gray-100 rounded-2xl overflow-hidden">
                                            <img src={formData.image} alt="Preview" className="w-full h-full object-cover" />
                                        </div>
                                    )}
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleImageUpload}
                                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-bold file:bg-blue-50 file:text-blue-600 hover:file:bg-blue-100 cursor-pointer"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Full Content Field */}
                        <div className="mt-6">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 block">
                                Full Article Content
                            </label>
                            <textarea
                                value={formData.content || ''}
                                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                                placeholder="Enter the full article content here..."
                                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-medium text-gray-600 focus:border-blue-400 outline-none transition-all min-h-[300px]"
                            />
                        </div>

                        {/* Action Buttons */}
                        <div className="flex justify-end gap-4 mt-8 pt-6 border-t border-gray-100">
                            <button
                                onClick={handleCancel}
                                className="px-6 py-3 text-gray-600 font-bold hover:bg-gray-100 rounded-xl transition-all"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleSave}
                                className="bg-blue-900 text-white px-8 py-3 rounded-xl font-black flex items-center gap-2 hover:bg-blue-800 transition-all shadow-lg"
                            >
                                <Save size={18} /> {editingId ? 'Update Article' : 'Publish Article'}
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* News List */}
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50 border-b border-gray-200">
                            <tr>
                                <th className="px-6 py-4 text-left text-xs font-black text-gray-500 uppercase tracking-widest">
                                    Article
                                </th>
                                <th className="px-6 py-4 text-left text-xs font-black text-gray-500 uppercase tracking-widest">
                                    Status
                                </th>
                                <th className="px-6 py-4 text-left text-xs font-black text-gray-500 uppercase tracking-widest">
                                    Date
                                </th>
                                <th className="px-6 py-4 text-right text-xs font-black text-gray-500 uppercase tracking-widest">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {news.map((item) => (
                                <tr
                                    key={item.id}
                                    className={`hover:bg-gray-50 transition-colors ${editingId === item.id ? 'bg-blue-50' : ''}`}
                                >
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-4">
                                            {item.image && (
                                                <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                                                    <img src={item.image} alt="" className="w-full h-full object-cover" />
                                                </div>
                                            )}
                                            <div>
                                                <p className="font-bold text-gray-800">{item.title}</p>
                                                <p className="text-sm text-gray-500 line-clamp-1">{item.summary}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span
                                            className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold ${item.status === 'Published'
                                                ? 'bg-green-100 text-green-700'
                                                : 'bg-yellow-100 text-yellow-700'
                                                }`}
                                        >
                                            {item.status === 'Published' ? <CheckCircle size={12} /> : <Clock size={12} />}
                                            {item.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-gray-600 font-medium">{item.date}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center justify-end gap-2">
                                            <button
                                                onClick={() => handleEdit(item)}
                                                className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                                                title="Edit"
                                            >
                                                <Save size={18} />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(item.id)}
                                                className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-all"
                                                title="Delete"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {news.length === 0 && (
                    <div className="text-center py-12">
                        <p className="text-gray-400 font-medium">No news articles yet. Create your first one!</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default NewsEditor;
