import React, { useState } from 'react';
import { Save, Lock, User, Shield, AlertCircle, CheckCircle2 } from 'lucide-react';
import { AdminCard, AdminInput, AdminButton } from '../../components/admin/ui/AdminComponents';
import { api } from '../../utils/api';
import { useAuth } from '../../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';

const SettingsEditor = () => {
    const { user } = useAuth();
    const [formData, setFormData] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    });
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState({ type: '', message: '' });

    const handlePasswordChange = async (e) => {
        e.preventDefault();

        if (formData.newPassword !== formData.confirmPassword) {
            setStatus({ type: 'error', message: 'New passwords do not match' });
            return;
        }

        if (formData.newPassword.length < 6) {
            setStatus({ type: 'error', message: 'Password must be at least 6 characters' });
            return;
        }

        setLoading(true);
        setStatus({ type: '', message: '' });

        try {
            await api.put('/auth/update-password', {
                currentPassword: formData.currentPassword,
                newPassword: formData.newPassword
            });
            setStatus({ type: 'success', message: 'Security credentials updated successfully!' });
            setFormData({ currentPassword: '', newPassword: '', confirmPassword: '' });
        } catch (error) {
            setStatus({
                type: 'error',
                message: error.response?.data?.error || 'Failed to update credentials. Please verify your current password.'
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-5xl space-y-8 pb-12">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Profile Overview */}
                <div className="lg:col-span-1">
                    <AdminCard title="Identity Overview">
                        <div className="flex flex-col items-center py-6">
                            <div className="relative mb-6">
                                <div className="w-28 h-28 bg-gradient-to-br from-blue-600 to-indigo-800 rounded-3xl flex items-center justify-center text-white text-4xl font-black shadow-2xl rotate-3">
                                    <span className="-rotate-3">{user?.username?.charAt(0).toUpperCase()}</span>
                                </div>
                                <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-emerald-500 border-4 border-white rounded-full flex items-center justify-center shadow-lg">
                                    <Shield size={18} className="text-white" />
                                </div>
                            </div>

                            <h3 className="text-2xl font-black text-slate-800 tracking-tight">{user?.username}</h3>
                            <div className="mt-2 px-3 py-1 bg-blue-50 text-blue-700 text-[10px] font-black uppercase tracking-widest rounded-lg">
                                System Administrator
                            </div>

                            <div className="w-full mt-10 space-y-4 pt-8 border-t border-gray-100">
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-gray-400 font-bold uppercase tracking-tighter text-[10px]">Access Level</span>
                                    <span className="text-slate-800 font-black">Level 10 (Root)</span>
                                </div>
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-gray-400 font-bold uppercase tracking-tighter text-[10px]">User Reference</span>
                                    <span className="text-slate-800 font-black">#{user?.id?.toString().padStart(4, '0')}</span>
                                </div>
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-gray-400 font-bold uppercase tracking-tighter text-[10px]">Two-Factor Auth</span>
                                    <span className="text-amber-500 font-black">Disabled</span>
                                </div>
                            </div>
                        </div>
                    </AdminCard>
                </div>

                {/* Security Form */}
                <div className="lg:col-span-2">
                    <AdminCard
                        title="Security Hardening"
                    >
                        <p className="text-slate-500 font-medium mb-8 -mt-2">
                            Update your login credentials to maintain system integrity. We recommend a strong password containing symbols and numbers.
                        </p>

                        <form onSubmit={handlePasswordChange} className="space-y-8">
                            <AnimatePresence mode="wait">
                                {status.message && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        exit={{ opacity: 0, height: 0 }}
                                        className={`p-5 rounded-2xl flex items-center gap-4 border ${status.type === 'success'
                                                ? 'bg-emerald-50 border-emerald-100 text-emerald-700'
                                                : 'bg-red-50 border-red-100 text-red-700'
                                            }`}
                                    >
                                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${status.type === 'success' ? 'bg-emerald-100' : 'bg-red-100'
                                            }`}>
                                            {status.type === 'success' ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
                                        </div>
                                        <p className="font-bold text-sm tracking-tight">{status.message}</p>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <div className="space-y-6">
                                <AdminInput
                                    label="Confirm Current Password"
                                    type="password"
                                    value={formData.currentPassword}
                                    onChange={(e) => setFormData({ ...formData, currentPassword: e.target.value })}
                                    placeholder="Enter current password to authorize change"
                                />

                                <div className="h-px bg-gray-100 w-full" />

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <AdminInput
                                        label="Strategic New Password"
                                        type="password"
                                        value={formData.newPassword}
                                        onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })}
                                        placeholder="Generate new secret"
                                    />
                                    <AdminInput
                                        label="Verify New Password"
                                        type="password"
                                        value={formData.confirmPassword}
                                        onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                                        placeholder="Repeat new secret"
                                    />
                                </div>
                            </div>

                            <div className="pt-6 border-t border-gray-100 flex justify-end items-center gap-4">
                                <AdminButton
                                    type="submit"
                                    icon={Save}
                                    disabled={loading}
                                    className="px-8 shadow-blue-900/20"
                                >
                                    {loading ? 'Encrypting...' : 'Deploy Security Update'}
                                </AdminButton>
                            </div>
                        </form>
                    </AdminCard>
                </div>
            </div>
        </div>
    );
};

export default SettingsEditor;
