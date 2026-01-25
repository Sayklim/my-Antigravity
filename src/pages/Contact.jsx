import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { api } from '../utils/api';
import { useState } from 'react';

const Contact = () => {
    const { t } = useTranslation();
    const { contactContent } = useContent();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [notification, setNotification] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        const formData = new FormData(e.target);
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            subject: formData.get('subject'),
            message: formData.get('message')
        };

        try {
            await api.post('/interactions/contact', data);
            setNotification({ type: 'success', message: 'መልዕክትዎ በተሳካ ሁኔታ ተልኳል!' });
            e.target.reset();
        } catch (error) {
            setNotification({ type: 'error', message: 'መልዕክት መላክ አልተቻለም። እባክዎ እንደገና ይሞክሩ።' });
        } finally {
            setIsSubmitting(false);
            setTimeout(() => setNotification(null), 5000);
        }
    };

    // Use content from context or fallback to defaults
    // Guard if content is loading or null, though we have a fallback object, let's be safe if structure differs
    if (!contactContent) {
        return <div className="min-h-screen flex items-center justify-center text-blue-900 font-bold">Loading...</div>;
    }

    const content = contactContent;

    const contactIcons = [MapPin, Phone, Mail];

    return (
        <div className="bg-white min-h-screen">
            {/* Contact Hero Section */}
            <div className="relative h-[400px] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2070&auto=format&fit=crop"
                        alt="Contact Us"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-blue-950/85 backdrop-blur-sm"></div>
                </div>

                {/* Technical Grid Pattern Overlay */}
                <div className="absolute inset-0 opacity-[0.1] z-10" style={{ backgroundImage: 'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)', backgroundSize: '50px 50px' }}></div>

                <div className="relative z-20 text-center px-4">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="mb-6 inline-flex p-4 bg-white/10 rounded-[2rem] backdrop-blur-md border border-white/20 text-white"
                    >
                        <MessageSquare size={40} />
                    </motion.div>
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-blue-400 font-bold tracking-[0.3em] uppercase text-sm mb-4 block"
                    >
                        {content.hero.subtitle || "ከእኛ ጋር ይገናኙ"}
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-6xl font-black text-white"
                    >
                        {t('nav.contact')}
                    </motion.h1>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 py-24 relative">
                {/* Background decorative glows */}
                <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-blue-50 rounded-full blur-[120px] opacity-60 pointer-events-none"></div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 relative z-10">
                    {/* Contact Info Cards */}
                    <div className="lg:col-span-5 space-y-8">
                        <div>
                            <h2 className="text-3xl font-black text-blue-950 mb-4">{content.info.title}</h2>
                            <p className="text-gray-500 text-lg font-medium leading-relaxed">{content.info.description}</p>
                        </div>

                        <div className="space-y-6">
                            {content.contactCards.map((info, idx) => {
                                const Icon = contactIcons[idx];
                                return (
                                    <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: idx * 0.1 }}
                                        className="flex items-center gap-6 p-8 bg-white rounded-[2rem] border border-gray-100 shadow-[0_15px_40px_-15px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_50px_-12px_rgba(30,58,138,0.1)] transition-all group"
                                    >
                                        <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-500 shadow-sm">
                                            <Icon size={28} />
                                        </div>
                                        <div>
                                            <h3 className="font-black text-blue-950 text-lg uppercase tracking-tight mb-1">{info.title}</h3>
                                            <p className="text-gray-600 font-medium leading-tight">{info.detail}</p>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Contact Form - Premium Glassmorphic */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="lg:col-span-7 bg-white p-10 md:p-16 rounded-[3rem] border border-gray-100 shadow-[0_40px_100px_-20px_rgba(30,58,138,0.12)] relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 p-12 opacity-[0.02] pointer-events-none">
                            <Send size={150} />
                        </div>

                        <h2 className="text-3xl font-black text-blue-950 mb-10">{content.form.title}</h2>

                        <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <label className="text-sm font-black text-blue-900 uppercase tracking-widest ml-4">ሙሉ ስም</label>
                                    <input
                                        type="text"
                                        name="name"
                                        required
                                        placeholder="ስምዎትን እዚህ ያስገቡ"
                                        className="w-full bg-gray-50/50 border-2 border-gray-100 rounded-2xl px-6 py-4 focus:ring-4 focus:ring-blue-50 focus:border-blue-600 focus:bg-white transition-all outline-none font-bold text-blue-950 block"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-black text-blue-900 uppercase tracking-widest ml-4">ኢሜይል</label>
                                    <input
                                        type="email"
                                        name="email"
                                        required
                                        placeholder="example@mail.com"
                                        className="w-full bg-gray-50/50 border-2 border-gray-100 rounded-2xl px-6 py-4 focus:ring-4 focus:ring-blue-50 focus:border-blue-600 focus:bg-white transition-all outline-none font-bold text-blue-950 block"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-black text-blue-900 uppercase tracking-widest ml-4">ርዕስ</label>
                                <input
                                    type="text"
                                    name="subject"
                                    placeholder="የመልዕክቱ ርዕስ"
                                    className="w-full bg-gray-50/50 border-2 border-gray-100 rounded-2xl px-6 py-4 focus:ring-4 focus:ring-blue-50 focus:border-blue-600 focus:bg-white transition-all outline-none font-bold text-blue-950 block"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-black text-blue-900 uppercase tracking-widest ml-4">መልዕክት</label>
                                <textarea
                                    name="message"
                                    rows={5}
                                    placeholder="መልዕክትዎን እዚህ ይጻፉ..."
                                    className="w-full bg-gray-50/50 border-2 border-gray-100 rounded-2xl px-6 py-4 focus:ring-4 focus:ring-blue-50 focus:border-blue-600 focus:bg-white transition-all outline-none font-bold text-blue-950 block resize-none"
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full bg-blue-900 text-white py-5 px-10 rounded-2xl font-black text-lg hover:bg-blue-800 transition-all shadow-2xl shadow-blue-900/40 active:scale-95 flex items-center justify-center gap-3 group/btn disabled:opacity-70 disabled:cursor-not-allowed"
                            >
                                {isSubmitting ? 'እየተላከ ነው...' : 'መልዕክት ይላኩ'}
                                {!isSubmitting && <Send size={20} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />}
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>

            {/* Notification Toast */}
            <AnimatePresence>
                {notification && (
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 50 }}
                        className={`fixed bottom-8 right-8 z-50 px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 font-bold text-white ${notification.type === 'success' ? 'bg-green-500' : 'bg-red-500'}`}
                    >
                        {notification.message}
                    </motion.div>
                )}
            </AnimatePresence>
        </div >
    );
};

export default Contact;
