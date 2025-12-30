import React, { useState, useEffect } from 'react';
import { useContent } from '../../context/ContentContext';
import { Save, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ContactEditor = () => {
    const { contactContent, updateContactContent } = useContent();
    const [notification, setNotification] = useState(null);
    const [initialized, setInitialized] = useState(false);

    const [formData, setFormData] = useState({
        hero: {
            subtitle: 'አብረን እንስራ - ያግኙን'
        },
        info: {
            title: 'ከእኛ ጋር ይገናኙ',
            description: 'ተቋማችን ለማንኛውም ጥያቄ፣ አስተያየት ወይም የትብብር ጥያቄ ዝግጁ ነው። በነዚህ አድራሻዎች ሊያገኙን ይችላሉ።'
        },
        contactCards: [
            { title: 'ዋና መሥሪያ ቤት', detail: '4 ኪሎ፣ ቀዳማዊ ኃይለ ሥላሴ ጎዳና፣ አዲስ አበባ፣ ኢትዮጵያ' },
            { title: 'ስልክ ቁጥር', detail: '+251 11 123 4567 / +251 11 123 4568' },
            { title: 'ኢሜይል አድራሻ', detail: 'info@midi.gov.et / support@midi.gov.et' }
        ],
        form: {
            title: 'መልዕክት ይላኩልን'
        }
    });

    // Load contactContent only once when component mounts
    useEffect(() => {
        if (contactContent && !initialized) {
            setFormData(contactContent);
            setInitialized(true);
        }
    }, [contactContent, initialized]);

    const showNotification = (message) => {
        setNotification(message);
        setTimeout(() => setNotification(null), 3000);
    };

    const handleSave = () => {
        updateContactContent(formData);
        showNotification('Contact page updated successfully!');
    };

    const updateHero = (field, value) => {
        setFormData({
            ...formData,
            hero: { ...formData.hero, [field]: value }
        });
    };

    const updateInfo = (field, value) => {
        setFormData({
            ...formData,
            info: { ...formData.info, [field]: value }
        });
    };

    const updateContactCard = (index, field, value) => {
        const newCards = [...formData.contactCards];
        newCards[index] = { ...newCards[index], [field]: value };
        setFormData({ ...formData, contactCards: newCards });
    };

    const updateForm = (field, value) => {
        setFormData({
            ...formData,
            form: { ...formData.form, [field]: value }
        });
    };

    return (
        <div className="space-y-8">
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
                    <h2 className="text-2xl font-black text-gray-800">Contact Page Editor</h2>
                    <p className="text-sm text-gray-500 mt-1">Manage contact information and page content</p>
                </div>
                <button
                    onClick={handleSave}
                    className="bg-blue-900 text-white px-8 py-3 rounded-xl font-black flex items-center gap-2 hover:bg-blue-800 transition-all shadow-lg"
                >
                    <Save size={18} /> Save Changes
                </button>
            </div>

            {/* Hero Section */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 space-y-6">
                <h3 className="text-xl font-black text-gray-800 border-b border-gray-100 pb-4">Hero Section</h3>

                <div>
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 block">
                        Subtitle
                    </label>
                    <input
                        type="text"
                        value={formData.hero.subtitle}
                        onChange={(e) => updateHero('subtitle', e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-bold text-gray-800 focus:border-blue-400 outline-none transition-all"
                    />
                </div>
            </div>

            {/* Contact Information */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 space-y-6">
                <h3 className="text-xl font-black text-gray-800 border-b border-gray-100 pb-4">Contact Information</h3>

                <div className="space-y-4">
                    <div>
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 block">
                            Section Title
                        </label>
                        <input
                            type="text"
                            value={formData.info.title}
                            onChange={(e) => updateInfo('title', e.target.value)}
                            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-bold text-gray-800 focus:border-blue-400 outline-none transition-all"
                        />
                    </div>

                    <div>
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 block">
                            Description
                        </label>
                        <textarea
                            value={formData.info.description}
                            onChange={(e) => updateInfo('description', e.target.value)}
                            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-medium text-gray-600 focus:border-blue-400 outline-none transition-all min-h-[100px]"
                        />
                    </div>
                </div>
            </div>

            {/* Contact Cards */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 space-y-6">
                <h3 className="text-xl font-black text-gray-800 border-b border-gray-100 pb-4">Contact Cards</h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {formData.contactCards.map((card, idx) => (
                        <div key={idx} className="space-y-4 p-6 bg-gray-50 rounded-xl">
                            <h4 className="text-sm font-bold text-blue-900">
                                {idx === 0 ? 'Address' : idx === 1 ? 'Phone' : 'Email'}
                            </h4>

                            <div>
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 block">
                                    Title
                                </label>
                                <input
                                    type="text"
                                    value={card.title}
                                    onChange={(e) => updateContactCard(idx, 'title', e.target.value)}
                                    className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 font-bold text-gray-800 focus:border-blue-400 outline-none transition-all"
                                />
                            </div>

                            <div>
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 block">
                                    Details
                                </label>
                                <textarea
                                    value={card.detail}
                                    onChange={(e) => updateContactCard(idx, 'detail', e.target.value)}
                                    className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 font-medium text-gray-600 focus:border-blue-400 outline-none transition-all min-h-[80px]"
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Contact Form Section */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 space-y-6">
                <h3 className="text-xl font-black text-gray-800 border-b border-gray-100 pb-4">Contact Form</h3>

                <div>
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 block">
                        Form Title
                    </label>
                    <input
                        type="text"
                        value={formData.form.title}
                        onChange={(e) => updateForm('title', e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-bold text-gray-800 focus:border-blue-400 outline-none transition-all"
                    />
                </div>
            </div>

            {/* Save Button (Bottom) */}
            <div className="flex justify-end">
                <button
                    onClick={handleSave}
                    className="bg-blue-900 text-white px-8 py-3 rounded-xl font-black flex items-center gap-2 hover:bg-blue-800 transition-all shadow-lg"
                >
                    <Save size={18} /> Save All Changes
                </button>
            </div>
        </div>
    );
};

export default ContactEditor;
