import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Lock, User, LogIn, ChevronRight, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const from = location.state?.from?.pathname || '/admin';

    const handleSubmit = async (e) => {
        e.preventDefault();
        const success = await login(username, password);
        if (success) {
            navigate(from, { replace: true });
        } else {
            setError('ተሳስተዋል። እባክዎን ደግመው ይሞክሩ (Invalid credentials)');
        }
    };

    return (
        <div className="min-h-screen bg-white flex items-center justify-center p-4 relative overflow-hidden">
            {/* Technical Grid Pattern */}
            <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{ backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', backgroundSize: '60px 60px' }}></div>

            {/* Decorative Glows */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-50 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-50 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/2"></div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-md w-full relative z-10"
            >
                <div className="bg-white rounded-[2.5rem] shadow-[0_40px_100px_-20px_rgba(30,58,138,0.15)] border border-gray-100 p-10 md:p-12">
                    <div className="text-center mb-10">
                        <div className="inline-flex mb-6">
                            <img src="/logo.png" alt="MIDI Logo" className="w-24 h-24 object-contain" />
                        </div>
                        <h1 className="text-3xl font-black text-blue-950 mb-2">Admin Login</h1>
                        <p className="text-gray-500 font-bold uppercase tracking-widest text-xs">MIDI Management Portal</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {error && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="p-4 bg-red-50 border border-red-100 text-red-600 rounded-2xl text-sm font-bold text-center"
                            >
                                {error}
                            </motion.div>
                        )}

                        <div className="space-y-2">
                            <label className="text-xs font-black text-blue-900 uppercase tracking-widest ml-4">Username</label>
                            <div className="relative group">
                                <div className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-600 transition-colors">
                                    <User size={20} />
                                </div>
                                <input
                                    type="text"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    placeholder="መለያ ስም"
                                    className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl pl-16 pr-6 py-4 focus:ring-4 focus:ring-blue-50 focus:border-blue-600 focus:bg-white transition-all outline-none font-bold text-blue-950 block"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-black text-blue-900 uppercase tracking-widest ml-4">Password</label>
                            <div className="relative group">
                                <div className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-600 transition-colors">
                                    <Lock size={20} />
                                </div>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl pl-16 pr-6 py-4 focus:ring-4 focus:ring-blue-50 focus:border-blue-600 focus:bg-white transition-all outline-none font-bold text-blue-950 block"
                                    required
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-blue-900 text-white py-5 px-10 rounded-2xl font-black text-lg hover:bg-blue-800 transition-all shadow-2xl shadow-blue-900/40 active:scale-95 flex items-center justify-center gap-3 mt-8 group"
                        >
                            Sign In
                            <LogIn size={20} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </form>

                    <div className="mt-10 pt-8 border-t border-gray-100 text-center">
                        <p className="text-gray-400 text-sm font-medium">
                            Authorized personnel only. <br />
                            <span className="text-blue-900/40 font-black italic">Producer Industry Development Institute</span>
                        </p>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default Login;
