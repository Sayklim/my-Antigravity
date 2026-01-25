import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Edit2, Trash2, Link, FileText, Check, X, AlertCircle, Save, Database } from 'lucide-react';
import { api } from '../../utils/api';

const KoboFormManager = () => {
    const [forms, setForms] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [showForm, setShowForm] = useState(false);
    const [editingForm, setEditingForm] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        assetUid: '',
        isActive: true
    });
    const [notification, setNotification] = useState(null);

    const fetchForms = async () => {
        setLoading(true);
        try {
            const data = await api.get('/kobo-forms');
            setForms(data || []);
        } catch (err) {
            setError('Failed to load Kobo forms');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchForms();
    }, []);

    const handleSave = async (e) => {
        e.preventDefault();
        try {
            if (editingForm) {
                await api.put(`/kobo-forms/${editingForm.id}`, formData);
                setNotification({ type: 'success', message: 'Form updated successfully' });
            } else {
                await api.post('/kobo-forms', formData);
                setNotification({ type: 'success', message: 'New form added successfully' });
            }
            setShowForm(false);
            setEditingForm(null);
            setFormData({ name: '', description: '', assetUid: '', isActive: true });
            fetchForms();
        } catch (err) {
            setNotification({ type: 'error', message: err.message || 'Failed to save form' });
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this form connection?')) return;
        try {
            await api.delete(`/kobo-forms/${id}`);
            setNotification({ type: 'success', message: 'Form deleted successfully' });
            fetchForms();
        } catch (err) {
            setNotification({ type: 'error', message: 'Failed to delete form' });
        }
    };

    const openEdit = (form) => {
        setEditingForm(form);
        setFormData({
            name: form.name,
            description: form.description || '',
            assetUid: form.assetUid,
            isActive: form.isActive
        });
        setShowForm(true);
    };

    useEffect(() => {
        if (notification) {
            const timer = setTimeout(() => setNotification(null), 3000);
            return () => clearTimeout(timer);
        }
    }, [notification]);

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-black text-blue-950">Kobo Form Management</h2>
                    <p className="text-slate-500 font-medium">Connect and manage multiple KoboToolbox surveys</p>
                </div>
                <button
                    onClick={() => {
                        setEditingForm(null);
                        setFormData({ name: '', description: '', assetUid: '', isActive: true });
                        setShowForm(true);
                    }}
                    className="px-6 py-3 bg-blue-900 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-blue-800 transition-all shadow-lg flex items-center gap-2"
                >
                    <Plus size={18} />
                    Add New Form
                </button>
            </div>

            {/* Notification */}
            <AnimatePresence>
                {notification && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className={`p-4 rounded-2xl flex items-center gap-3 font-bold text-sm ${notification.type === 'success' ? 'bg-green-50 text-green-700 border border-green-100' : 'bg-red-50 text-red-700 border border-red-100'}`}
                    >
                        {notification.type === 'success' ? <Check size={18} /> : <AlertCircle size={18} />}
                        {notification.message}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Form Editor Modal */}
            <AnimatePresence>
                {showForm && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-blue-950/40 backdrop-blur-sm">
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.95, opacity: 0 }}
                            className="bg-white rounded-[2.5rem] w-full max-w-xl shadow-2xl overflow-hidden border border-slate-100"
                        >
                            <div className="p-8 border-b border-slate-50 flex items-center justify-between bg-slate-50/50">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600">
                                        <Database size={24} />
                                    </div>
                                    <h3 className="text-xl font-black text-blue-950">{editingForm ? 'Edit Kobo Form' : 'Connect New Survey'}</h3>
                                </div>
                                <button onClick={() => setShowForm(false)} className="w-10 h-10 rounded-xl hover:bg-red-50 hover:text-red-500 transition-colors flex items-center justify-center text-slate-400">
                                    <X size={20} />
                                </button>
                            </div>

                            <form onSubmit={handleSave} className="p-8 space-y-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Form Display Name</label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        placeholder="e.g., Annual Industrial Survey 2023"
                                        className="w-full px-6 py-4 bg-slate-50 rounded-2xl border border-transparent focus:border-blue-200 outline-none font-bold text-blue-950 transition-all placeholder:text-slate-300"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Kobo Asset UID</label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.assetUid}
                                        onChange={(e) => setFormData({ ...formData, assetUid: e.target.value })}
                                        placeholder="e.g., aH8m5... (From Kobo URL)"
                                        className="w-full px-6 py-4 bg-slate-50 rounded-2xl border border-transparent focus:border-blue-200 outline-none font-bold text-blue-900 font-mono transition-all placeholder:text-slate-300"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Short Description</label>
                                    <textarea
                                        value={formData.description}
                                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                        placeholder="What is this survey about?"
                                        className="w-full px-6 py-4 bg-slate-50 rounded-2xl border border-transparent focus:border-blue-200 outline-none font-bold text-blue-950 transition-all placeholder:text-slate-300 h-32 resize-none"
                                    />
                                </div>

                                <div className="flex items-center gap-3 px-1">
                                    <input
                                        type="checkbox"
                                        id="isActive"
                                        checked={formData.isActive}
                                        onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                                        className="w-5 h-5 rounded-lg border-slate-200 text-blue-600 focus:ring-blue-500"
                                    />
                                    <label htmlFor="isActive" className="text-sm font-bold text-slate-600 cursor-pointer">Published & Visible to Public</label>
                                </div>

                                <div className="pt-4">
                                    <button
                                        type="submit"
                                        className="w-full py-5 bg-blue-950 text-white rounded-[1.5rem] font-black text-[10px] uppercase tracking-[0.2em] hover:bg-blue-900 transition-all shadow-xl shadow-blue-900/10 flex items-center justify-center gap-3"
                                    >
                                        <Save size={18} />
                                        {editingForm ? 'Update Connection' : 'Register Service'}
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* List of Forms */}
            {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[1, 2, 3].map(i => <div key={i} className="h-64 bg-white rounded-[2.5rem] animate-pulse border border-slate-50 shadow-sm" />)}
                </div>
            ) : forms.length === 0 ? (
                <div className="py-20 text-center bg-white rounded-[3rem] border border-slate-100 border-dashed">
                    <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Link size={24} className="text-slate-300" />
                    </div>
                    <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px]">No Kobo forms connected yet</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {forms.map(form => (
                        <div key={form.id} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all group relative overflow-hidden">
                            <div className="flex items-start justify-between mb-6">
                                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${form.isActive ? 'bg-blue-50 text-blue-600' : 'bg-slate-100 text-slate-400'}`}>
                                    <FileText size={24} />
                                </div>
                                <div className="flex items-center gap-2">
                                    <button onClick={() => openEdit(form)} className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"><Edit2 size={16} /></button>
                                    <button onClick={() => handleDelete(form.id)} className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"><Trash2 size={16} /></button>
                                </div>
                            </div>

                            <h4 className="text-xl font-black text-blue-950 mb-2 truncate">{form.name}</h4>
                            <p className="text-slate-500 font-medium text-xs line-clamp-2 mb-6 h-8">{form.description || 'No description provided'}</p>

                            <div className="space-y-3 pt-6 border-t border-slate-50">
                                <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest">
                                    <span className="text-slate-400">Status</span>
                                    <span className={form.isActive ? 'text-green-500' : 'text-slate-400'}>{form.isActive ? 'Live' : 'Draft'}</span>
                                </div>
                                <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest overflow-hidden">
                                    <span className="text-slate-400">Asset UID</span>
                                    <span className="text-blue-900 font-mono text-[9px] truncate max-w-[120px]">{form.assetUid}</span>
                                </div>
                            </div>

                            {/* Decorative accent */}
                            <div className={`absolute bottom-0 left-0 h-1 transition-all group-hover:h-3 ${form.isActive ? 'bg-blue-600 w-full' : 'bg-slate-200 w-full'}`}></div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default KoboFormManager;
