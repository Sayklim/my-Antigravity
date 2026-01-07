import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, Star, Users, CheckCircle, Clock } from 'lucide-react';
import { api } from '../../utils/api';

const Inbox = () => {
    const [activeTab, setActiveTab] = useState('messages');
    const [data, setData] = useState({ messages: [], subscribers: [], feedback: [] });
    const [loading, setLoading] = useState(true);

    const [error, setError] = useState(null);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const data = await api.get('/interactions/all');
            if (data && (data.messages || data.subscribers || data.feedback)) {
                setData(data);
            } else {
                setError("Received empty data from server");
            }
        } catch (error) {
            console.error('Failed to fetch inbox data', error);
            setError("Failed to load inbox data. Please check your connection.");
        } finally {
            setLoading(false);
        }
    };

    const markAsRead = async (id) => {
        try {
            await api.post(`/interactions/mark-read/${id}`);
            // Optimistic update
            setData(prev => ({
                ...prev,
                messages: prev.messages.map(m => m.id === id ? { ...m, read: true } : m)
            }));
        } catch (error) {
            console.error('Failed to mark as read');
        }
    };

    const TabButton = ({ id, label, icon: Icon, count }) => (
        <button
            onClick={() => setActiveTab(id)}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${activeTab === id
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20'
                : 'bg-white text-gray-500 hover:bg-gray-50'
                }`}
        >
            <Icon size={18} />
            {label}
            {count > 0 && (
                <span className={`ml-2 text-xs px-2 py-0.5 rounded-full ${activeTab === id ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-600'}`}>
                    {count}
                </span>
            )}
        </button>
    );

    if (loading) return <div className="p-8 text-center text-gray-500">Loading inbox...</div>;
    if (error) return <div className="p-8 text-center text-red-500 font-bold">Error: {error}</div>;

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <h1 className="text-3xl font-black text-gray-900">Inbox & Feedback</h1>
                <div className="flex gap-2 bg-white p-1 rounded-2xl border border-gray-100">
                    <TabButton id="messages" label="Messages" icon={Mail} count={data.messages.filter(m => !m.read).length} />
                    <TabButton id="subscribers" label="Subscribers" icon={Users} count={data.subscribers.length} />
                    <TabButton id="feedback" label="Feedback" icon={Star} count={data.feedback.length} />
                </div>
            </div>

            <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-xl shadow-blue-900/5 overflow-hidden min-h-[500px]">
                {/* Messages Tab */}
                {activeTab === 'messages' && (
                    <div className="divide-y divide-gray-100">
                        {(!data.messages || data.messages.length === 0) ? (
                            <div className="p-12 text-center text-gray-400">No messages yet.</div>
                        ) : (
                            data.messages.map((msg) => (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    key={msg.id}
                                    className={`p-6 hover:bg-slate-50 transition-colors cursor-pointer ${!msg.read ? 'bg-blue-50/30' : ''}`}
                                    onClick={() => !msg.read && markAsRead(msg.id)}
                                >
                                    <div className="flex justify-between items-start mb-2">
                                        <div className="flex items-center gap-3">
                                            <div className={`w-2 h-2 rounded-full ${!msg.read ? 'bg-blue-500' : 'bg-transparent'}`} />
                                            <h3 className={`font-bold text-gray-900 ${!msg.read ? 'text-lg' : 'text-base'}`}>{msg.subject || 'No Subject'}</h3>
                                        </div>
                                        <span className="text-xs font-bold text-gray-400">{new Date(msg.createdAt).toLocaleDateString()}</span>
                                    </div>
                                    <div className="ml-5">
                                        <p className="text-sm font-bold text-blue-900 mb-2">{msg.name} &lt;{msg.email}&gt;</p>
                                        <p className="text-gray-600 leading-relaxed text-sm bg-gray-50 p-4 rounded-xl border border-gray-100">
                                            {msg.message}
                                        </p>
                                    </div>
                                </motion.div>
                            ))
                        )}
                    </div>
                )}

                {/* Subscribers Tab */}
                {activeTab === 'subscribers' && (
                    <div className="p-6">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="border-b border-gray-100 text-sm uppercase text-gray-400">
                                        <th className="pb-4 pl-4 font-black">Email</th>
                                        <th className="pb-4 font-black">Status</th>
                                        <th className="pb-4 font-black">Joined</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-50">
                                    {data.subscribers && data.subscribers.length > 0 ? (
                                        data.subscribers.map((sub) => (
                                            <tr key={sub.id} className="group hover:bg-gray-50 transition-colors">
                                                <td className="py-4 pl-4 font-bold text-gray-700">{sub.email}</td>
                                                <td className="py-4">
                                                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-green-100 text-green-700 text-xs font-black">
                                                        <CheckCircle size={12} /> Active
                                                    </span>
                                                </td>
                                                <td className="py-4 text-sm text-gray-500">
                                                    {new Date(sub.createdAt).toLocaleDateString()}
                                                </td>
                                            </tr>
                                        ))) : (
                                        <tr><td colSpan="3" className="p-4 text-center text-gray-500">No subscribers yet</td></tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* Feedback Tab */}
                {activeTab === 'feedback' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-8">
                        {data.feedback && data.feedback.length > 0 ? (
                            data.feedback.map((item) => (
                                <div key={item.id} className="bg-slate-50 p-6 rounded-3xl border border-gray-100 relative">
                                    <div className="flex bg-white w-max px-3 py-1 rounded-full shadow-sm mb-4 border border-gray-100">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} size={14} className={i < item.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-200"} />
                                        ))}
                                    </div>
                                    <p className="text-gray-600 text-sm font-medium italic mb-4">
                                        "{item.comment || 'No comment provided.'}"
                                    </p>
                                    <div className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-widest">
                                        <Clock size={12} />
                                        {new Date(item.createdAt).toLocaleDateString()}
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="col-span-full p-12 text-center text-gray-400">No feedback yet.</div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Inbox;
