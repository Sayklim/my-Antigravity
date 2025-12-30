import React, { useState, useEffect } from 'react';
import { useContent } from '../../context/ContentContext';
import { Save, CheckCircle, Plus, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const AboutEditor = () => {
    const { aboutContent, updateAboutContent } = useContent();
    const [notification, setNotification] = useState(null);
    const [initialized, setInitialized] = useState(false);

    // Initialize formData with aboutContent or defaults
    const [formData, setFormData] = useState({
        mission: {
            title: 'ተልዕኮ (Mission)',
            desc: '',
            points: ['', '', '']
        },
        vision: {
            title: 'ራዕይ (Vision)',
            desc: '',
            points: ['', '', '']
        },
        values: {
            title: 'መሰረታዊ እሴቶች (Core Values)',
            desc: '',
            points: ['', '', '', '']
        },
        pillars: [
            { title: '', desc: '' },
            { title: '', desc: '' },
            { title: '', desc: '' }
        ],
        leaders: {
            director: { name: '', title: '', quote: '', image: '' },
            deputyDirector: { name: '', title: '', quote: '', image: '' },
            sectorDirector: { name: '', title: '', quote: '', image: '' }
        }
    });

    // Load aboutContent only once when component mounts
    useEffect(() => {
        if (aboutContent && !initialized) {
            setFormData(aboutContent);
            setInitialized(true);
        }
    }, [aboutContent, initialized]);

    const showNotification = (message) => {
        setNotification(message);
        setTimeout(() => setNotification(null), 3000);
    };

    const handleSave = async () => {
        const success = await updateAboutContent(formData);
        if (success) {
            showNotification('About page updated successfully!');
        } else {
            showNotification('Failed to update settings. Please try again.'); // Or a different error UI
        }
    };

    const updateMVV = (section, field, value) => {
        setFormData({
            ...formData,
            [section]: { ...formData[section], [field]: value }
        });
    };

    const updateMVVPoint = (section, index, value) => {
        const newPoints = [...formData[section].points];
        newPoints[index] = value;
        setFormData({
            ...formData,
            [section]: { ...formData[section], points: newPoints }
        });
    };

    const addMVVPoint = (section) => {
        setFormData({
            ...formData,
            [section]: { ...formData[section], points: [...formData[section].points, ''] }
        });
    };

    const removeMVVPoint = (section, index) => {
        const newPoints = formData[section].points.filter((_, i) => i !== index);
        setFormData({
            ...formData,
            [section]: { ...formData[section], points: newPoints }
        });
    };

    const updatePillar = (index, field, value) => {
        const newPillars = [...formData.pillars];
        newPillars[index] = { ...newPillars[index], [field]: value };
        setFormData({ ...formData, pillars: newPillars });
    };

    const addPillar = () => {
        setFormData({
            ...formData,
            pillars: [...formData.pillars, { title: '', desc: '' }]
        });
    };

    const removePillar = (index) => {
        setFormData({
            ...formData,
            pillars: formData.pillars.filter((_, i) => i !== index)
        });
    };

    const updateLeader = (position, field, value) => {
        setFormData({
            ...formData,
            leaders: { ...formData.leaders, [position]: { ...formData.leaders[position], [field]: value } }
        });
    };

    const handleImageUpload = (position) => (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                updateLeader(position, 'image', reader.result);
            };
            reader.readAsDataURL(file);
        }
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
                    <h2 className="text-2xl font-black text-gray-800">About Page Editor</h2>
                    <p className="text-sm text-gray-500 mt-1">Manage mission, vision, values, and director's message</p>
                </div>
                <button
                    onClick={handleSave}
                    className="bg-blue-900 text-white px-8 py-3 rounded-xl font-black flex items-center gap-2 hover:bg-blue-800 transition-all shadow-lg"
                >
                    <Save size={18} /> Save Changes
                </button>
            </div>

            {/* Mission, Vision, Values */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 space-y-8">
                <h3 className="text-xl font-black text-gray-800 border-b border-gray-100 pb-4">Mission, Vision & Values</h3>

                {['mission', 'vision', 'values'].map((section) => (
                    <div key={section} className="space-y-4 p-6 bg-gray-50 rounded-xl">
                        <h4 className="text-lg font-bold text-blue-900 capitalize">{section}</h4>

                        <div>
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 block">
                                Title
                            </label>
                            <input
                                type="text"
                                value={formData[section].title}
                                onChange={(e) => updateMVV(section, 'title', e.target.value)}
                                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 font-bold text-gray-800 focus:border-blue-400 outline-none transition-all"
                            />
                        </div>

                        <div>
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 block">
                                Description
                            </label>
                            <textarea
                                value={formData[section].desc}
                                onChange={(e) => updateMVV(section, 'desc', e.target.value)}
                                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 font-medium text-gray-600 focus:border-blue-400 outline-none transition-all min-h-[100px]"
                            />
                        </div>

                        <div>
                            <div className="flex justify-between items-center mb-2">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                                    Key Points
                                </label>
                                <button
                                    onClick={() => addMVVPoint(section)}
                                    className="text-blue-600 hover:text-blue-800 font-bold text-xs flex items-center gap-1"
                                >
                                    <Plus size={14} /> Add Point
                                </button>
                            </div>
                            <div className="space-y-2">
                                {formData[section].points.map((point, idx) => (
                                    <div key={idx} className="flex gap-2">
                                        <input
                                            type="text"
                                            value={point}
                                            onChange={(e) => updateMVVPoint(section, idx, e.target.value)}
                                            placeholder={`Point ${idx + 1}`}
                                            className="flex-1 bg-white border border-gray-200 rounded-lg px-4 py-2 font-medium text-gray-600 focus:border-blue-400 outline-none transition-all"
                                        />
                                        {formData[section].points.length > 1 && (
                                            <button
                                                onClick={() => removeMVVPoint(section, idx)}
                                                className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-all"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Strategic Pillars */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 space-y-6">
                <div className="flex justify-between items-center border-b border-gray-100 pb-4">
                    <h3 className="text-xl font-black text-gray-800">Strategic Pillars</h3>
                    <button
                        onClick={addPillar}
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-2 hover:bg-blue-700 transition-all"
                    >
                        <Plus size={16} /> Add Pillar
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {formData.pillars.map((pillar, idx) => (
                        <div key={idx} className="space-y-4 p-6 bg-gray-50 rounded-xl relative">
                            <div className="flex justify-between items-center">
                                <h4 className="text-sm font-bold text-blue-900">Pillar {idx + 1}</h4>
                                {formData.pillars.length > 1 && (
                                    <button
                                        onClick={() => removePillar(idx)}
                                        className="text-red-500 hover:bg-red-50 p-1 rounded transition-all"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                )}
                            </div>

                            <div>
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 block">
                                    Title
                                </label>
                                <input
                                    type="text"
                                    value={pillar.title}
                                    onChange={(e) => updatePillar(idx, 'title', e.target.value)}
                                    className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 font-bold text-gray-800 focus:border-blue-400 outline-none transition-all"
                                />
                            </div>

                            <div>
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 block">
                                    Description
                                </label>
                                <textarea
                                    value={pillar.desc}
                                    onChange={(e) => updatePillar(idx, 'desc', e.target.value)}
                                    className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 font-medium text-gray-600 focus:border-blue-400 outline-none transition-all min-h-[100px]"
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Leadership Team */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 space-y-6">
                <h3 className="text-xl font-black text-gray-800 border-b border-gray-100 pb-4">Leadership Team</h3>

                {['director', 'deputyDirector', 'sectorDirector'].map((position) => {
                    const titles = {
                        director: 'Director General',
                        deputyDirector: 'Deputy Director',
                        sectorDirector: 'Sector Director'
                    };

                    return (
                        <div key={position} className="p-6 bg-gray-50 rounded-xl space-y-4">
                            <h4 className="text-lg font-bold text-blue-900 border-b border-gray-200 pb-2">{titles[position]}</h4>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {/* Image Upload */}
                                <div className="md:col-span-1">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 block">
                                        Photo
                                    </label>
                                    <div className="space-y-2">
                                        {formData.leaders?.[position]?.image && (
                                            <div className="relative w-full h-48 bg-gray-100 rounded-xl overflow-hidden">
                                                <img src={formData.leaders[position].image} alt="Preview" className="w-full h-full object-cover" />
                                            </div>
                                        )}
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={handleImageUpload(position)}
                                            className="w-full text-xs file:mr-2 file:py-2 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-blue-50 file:text-blue-600 hover:file:bg-blue-100 cursor-pointer"
                                        />
                                    </div>
                                </div>

                                {/* Name and Title */}
                                <div className="md:col-span-2 space-y-4">
                                    <div>
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 block">
                                            Name
                                        </label>
                                        <input
                                            type="text"
                                            value={formData.leaders?.[position]?.name || ''}
                                            onChange={(e) => updateLeader(position, 'name', e.target.value)}
                                            placeholder="ዶ/ር መላኩ አለበል"
                                            className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 font-bold text-gray-800 focus:border-blue-400 outline-none transition-all"
                                        />
                                    </div>

                                    <div>
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 block">
                                            Title/Position
                                        </label>
                                        <input
                                            type="text"
                                            value={formData.leaders?.[position]?.title || ''}
                                            onChange={(e) => updateLeader(position, 'title', e.target.value)}
                                            placeholder="የኢንዱስትሪ ሚኒስትር"
                                            className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 font-bold text-gray-800 focus:border-blue-400 outline-none transition-all"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div>
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 block">
                                    Quote/Message
                                </label>
                                <textarea
                                    value={formData.leaders?.[position]?.quote || ''}
                                    onChange={(e) => updateLeader(position, 'quote', e.target.value)}
                                    placeholder="Enter leadership message..."
                                    className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 font-medium text-gray-600 focus:border-blue-400 outline-none transition-all min-h-[120px]"
                                />
                            </div>
                        </div>
                    );
                })}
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

export default AboutEditor;
