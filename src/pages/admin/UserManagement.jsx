import React, { useState, useEffect } from 'react';
import { api } from '../../utils/api';
import { UserCircle, Shield, Trash2, Edit, Plus, X, Save, Lock, Mail, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { AdminCard, AdminButton } from '../../components/admin/ui/AdminComponents';

const UserManagement = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingUser, setEditingUser] = useState(null);
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        role: 'USER'
    });

    const fetchUsers = async () => {
        try {
            const data = await api.get('/users');
            setUsers(data);
            setLoading(false);
        } catch (error) {
            console.error('Failed to fetch users:', error);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const openModal = (user = null) => {
        if (user) {
            setEditingUser(user);
            setFormData({ ...user, password: '' });
        } else {
            setEditingUser(null);
            setFormData({ username: '', email: '', password: '', role: 'USER' });
        }
        setIsModalOpen(true);
    };

    const handleSave = async (e) => {
        e.preventDefault();
        try {
            if (editingUser) {
                await api.put(`/users/${editingUser.id}`, formData);
            } else {
                await api.post('/users', formData);
            }
            fetchUsers();
            setIsModalOpen(false);
        } catch (error) {
            alert(error.message || 'Action failed');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this user?')) {
            try {
                await api.delete(`/users/${id}`);
                fetchUsers();
            } catch (error) {
                alert(error.message || 'Delete failed');
            }
        }
    };

    return (
        <div className="space-y-8">
            <AdminCard
                title="Personnel & Access Control"
                action={<AdminButton icon={Plus} onClick={() => openModal()}>Create User</AdminButton>}
            >
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-gray-100 text-[10px] font-black uppercase text-slate-400 tracking-widest">
                                <th className="py-4 px-4">Identify</th>
                                <th className="py-4 px-4">Contact</th>
                                <th className="py-4 px-4">Security Role</th>
                                <th className="py-4 px-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {users.map((u) => (
                                <tr key={u.id} className="group hover:bg-slate-50 transition-colors">
                                    <td className="py-4 px-4">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-400">
                                                <UserCircle size={20} />
                                            </div>
                                            <p className="font-bold text-slate-800 text-sm">{u.username}</p>
                                        </div>
                                    </td>
                                    <td className="py-4 px-4 font-bold text-xs text-slate-500">{u.email}</td>
                                    <td className="py-4 px-4">
                                        <div className="flex items-center gap-2">
                                            <Shield size={14} className={u.role === 'ADMIN' ? 'text-red-500' : 'text-blue-500'} />
                                            <span className={`text-[10px] font-black uppercase ${u.role === 'ADMIN' ? 'text-red-700' : 'text-blue-700'}`}>
                                                {u.role}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="py-4 px-4 text-right">
                                        <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button onClick={() => openModal(u)} className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"><Edit size={18} /></button>
                                            <button onClick={() => handleDelete(u.id)} className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"><Trash2 size={18} /></button>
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
                            <div className="w-10 h-10 bg-blue-900 text-white rounded-xl flex items-center justify-center shadow-lg"><User size={20} /></div>
                            <h2 className="text-2xl font-black text-slate-800">{editingUser ? 'ተጠቃሚ አርትዕ' : 'አዲስ ተጠቃሚ'}</h2>
                        </div>

                        <form onSubmit={handleSave} className="space-y-4">
                            <div className="space-y-1.5">
                                <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest px-1">የተጠቃሚ ስም</label>
                                <div className="relative">
                                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={16} />
                                    <input
                                        type="text"
                                        required
                                        value={formData.username}
                                        onChange={e => setFormData({ ...formData, username: e.target.value })}
                                        className="w-full bg-slate-50 border-2 border-transparent focus:border-blue-100 focus:bg-white pl-12 pr-4 py-3 rounded-xl font-bold text-slate-800 text-sm outline-none transition-all"
                                    />
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest px-1">ኢሜይል</label>
                                <div className="relative">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={16} />
                                    <input
                                        type="email"
                                        required
                                        value={formData.email}
                                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                                        className="w-full bg-slate-50 border-2 border-transparent focus:border-blue-100 focus:bg-white pl-12 pr-4 py-3 rounded-xl font-bold text-slate-800 text-sm outline-none transition-all"
                                    />
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest px-1">የይለፍ ቃል {editingUser && <span className="text-slate-300">(አማራጭ)</span>}</label>
                                <div className="relative">
                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={16} />
                                    <input
                                        type="password"
                                        required={!editingUser}
                                        value={formData.password}
                                        onChange={e => setFormData({ ...formData, password: e.target.value })}
                                        placeholder={editingUser ? "ባዶ ይተዉት ካልተቀየረ" : ""}
                                        className="w-full bg-slate-50 border-2 border-transparent focus:border-blue-100 focus:bg-white pl-12 pr-4 py-3 rounded-xl font-bold text-slate-800 text-sm outline-none transition-all"
                                    />
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest px-1">ሚና</label>
                                <div className="flex gap-2">
                                    {['USER', 'ADMIN'].map(r => (
                                        <button
                                            key={r}
                                            type="button"
                                            onClick={() => setFormData({ ...formData, role: r })}
                                            className={`flex-1 py-3 rounded-xl font-black text-[10px] uppercase tracking-wider transition-all flex items-center justify-center gap-2 ${formData.role === r ? 'bg-blue-900 text-white' : 'bg-slate-50 text-slate-400'}`}
                                        >
                                            <Shield size={14} />
                                            {r === 'USER' ? 'አዘጋጅ' : 'አስተዳዳሪ'}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="flex gap-2 pt-2">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setFormData({
                                            username: '',
                                            email: '',
                                            password: '',
                                            role: 'USER'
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
                                    <Save size={16} /> {editingUser ? 'አዘምን' : 'ፍጠር'}
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}
        </div>
    );
};

export default UserManagement;
