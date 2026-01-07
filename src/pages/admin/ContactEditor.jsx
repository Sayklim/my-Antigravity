import React, { useState, useEffect } from 'react';
import { useContent } from '../../context/ContentContext';
import { Save, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { AdminCard, AdminInput, AdminTextArea, AdminButton } from '../../components/admin/ui/AdminComponents';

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

    const handleSave = async () => {
        const success = await updateContactContent(formData);
        if (success) {
            showNotification('Contact page updated successfully!');
        } else {
            showNotification('Failed to update settings. Please try again.');
        }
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

            {/* ActionsHeader */}
            <div className="flex justify-end">
                <AdminButton onClick={handleSave} icon={Save}>Save All Changes</AdminButton>
            </div>

            {/* Hero Section */}
            <AdminCard title="Hero Section">
                <AdminInput
                    label="Subtitle"
                    value={formData.hero.subtitle}
                    onChange={(e) => updateHero('subtitle', e.target.value)}
                />
            </AdminCard>

            {/* Contact Information */}
            <AdminCard title="Contact Information">
                <div className="space-y-4">
                    <AdminInput
                        label="Section Title"
                        value={formData.info.title}
                        onChange={(e) => updateInfo('title', e.target.value)}
                    />
                    <AdminTextArea
                        label="Description"
                        value={formData.info.description}
                        onChange={(e) => updateInfo('description', e.target.value)}
                    />
                </div>
            </AdminCard>

            {/* Contact Cards */}
            <AdminCard title="Contact Cards">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {formData.contactCards.map((card, idx) => (
                        <div key={idx} className="space-y-4 p-6 bg-gray-50 rounded-xl">
                            <h4 className="text-sm font-bold text-blue-900">
                                {idx === 0 ? 'Address' : idx === 1 ? 'Phone' : 'Email'}
                            </h4>

                            <AdminInput
                                label="Title"
                                value={card.title}
                                onChange={(e) => updateContactCard(idx, 'title', e.target.value)}
                            />

                            <AdminTextArea
                                label="Details"
                                value={card.detail}
                                onChange={(e) => updateContactCard(idx, 'detail', e.target.value)}
                                minHeight="80px"
                            />
                        </div>
                    ))}
                </div>
            </AdminCard>

            {/* Contact Form Section */}
            <AdminCard title="Contact Form">
                <AdminInput
                    label="Form Title"
                    value={formData.form.title}
                    onChange={(e) => updateForm('title', e.target.value)}
                />
            </AdminCard>

            {/* Save Button (Bottom) */}
            <div className="flex justify-end">
                <AdminButton onClick={handleSave} icon={Save}>Save All Changes</AdminButton>
            </div>
        </div>
    );
};

export default ContactEditor;
