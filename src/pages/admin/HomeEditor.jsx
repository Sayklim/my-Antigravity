import React, { useState } from 'react';
import { useContent } from '../../context/ContentContext';
import { Save, Plus, Trash2, Image, Type, Hash, Globe, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const HomeEditor = () => {
    const { homeContent, updateHomeContent } = useContent();
    const [activeSection, setActiveSection] = useState('hero');
    const [tempData, setTempData] = useState(homeContent || {
        hero: [],
        impact: [],
        digital: { stats: {} },
        partners: []
    });
    const [isDirty, setIsDirty] = useState(false);

    // Sync tempData when homeContent loads
    React.useEffect(() => {
        if (homeContent && homeContent.hero) {
            setTempData(homeContent);
        }
    }, [homeContent]);

    // Safety check: if homeContent is not loaded yet
    if (!homeContent || !homeContent.hero) {
        return (
            <div className="bg-white rounded-lg shadow-sm p-12 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-900 mx-auto mb-4"></div>
                    <p className="text-gray-500 font-medium">Loading home page content...</p>
                </div>
            </div>
        );
    }

    const handleSave = () => {
        updateHomeContent(activeSection, tempData[activeSection]);
        setIsDirty(false);
    };

    const handleUpdate = (section, field, value) => {
        setTempData({
            ...tempData,
            [section]: { ...tempData[section], [field]: value }
        });
        setIsDirty(true);
    };

    const handleArrayUpdate = (section, index, field, value) => {
        const newArray = [...tempData[section]];
        newArray[index] = { ...newArray[index], [field]: value };
        setTempData({ ...tempData, [section]: newArray });
        setIsDirty(true);
    };

    const handleAddArrayItem = (section, defaultItem) => {
        setTempData({
            ...tempData,
            [section]: [...tempData[section], defaultItem]
        });
        setIsDirty(true);
    };

    const handleRemoveArrayItem = (section, index) => {
        setTempData({
            ...tempData,
            [section]: tempData[section].filter((_, i) => i !== index)
        });
        setIsDirty(true);
    };

    const handleImageUpload = (section, index, field) => (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                if (index !== undefined) {
                    handleArrayUpdate(section, index, field, reader.result);
                } else {
                    handleUpdate(section, field, reader.result);
                }
            };
            reader.readAsDataURL(file);
        }
    };

    const sections = [
        { id: 'hero', icon: Image, label: 'Hero Slides' },
        { id: 'impact', icon: Activity, label: 'Impact Scenarios' },
        { id: 'digital', icon: Globe, label: 'Digital Reform' },
        { id: 'partners', icon: Users, label: 'Partners' },
    ];

    return (
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
            <div className="flex border-b border-gray-100">
                {sections.map(s => (
                    <button
                        key={s.id}
                        onClick={() => setActiveSection(s.id)}
                        className={`flex items-center gap-2 px-6 py-4 border-b-2 transition-all font-bold text-sm ${activeSection === s.id ? 'border-blue-900 text-blue-900 bg-blue-50/30' : 'border-transparent text-gray-400 hover:text-gray-600'}`}
                    >
                        <s.icon size={18} />
                        {s.label}
                    </button>
                ))}
            </div>

            <div className="p-8">
                {activeSection === 'hero' && (
                    <div className="space-y-8">
                        <div className="flex justify-between items-center">
                            <h4 className="font-black text-gray-800 uppercase tracking-widest text-xs">Hero Carousel Components</h4>
                            <button
                                onClick={() => handleAddArrayItem('hero', { id: Date.now(), title: 'New Slide', subtitle: '', image: '', cta: 'Read More', link: '/' })}
                                className="flex items-center gap-2 text-blue-600 font-bold text-sm hover:underline"
                            >
                                <Plus size={16} /> Add Slide
                            </button>
                        </div>
                        <div className="grid grid-cols-1 gap-6">
                            {tempData.hero.map((slide, idx) => (
                                <div key={slide.id} className="p-6 bg-gray-50 rounded-2xl border border-gray-100 relative group">
                                    <button
                                        onClick={() => handleRemoveArrayItem('hero', idx)}
                                        className="absolute top-4 right-4 text-red-300 hover:text-red-500 transition-colors"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-4">
                                            <div>
                                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1 block">Slide Title</label>
                                                <input
                                                    type="text"
                                                    value={slide.title}
                                                    onChange={(e) => handleArrayUpdate('hero', idx, 'title', e.target.value)}
                                                    className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 font-bold text-gray-800 focus:border-blue-400 outline-none transition-all"
                                                />
                                            </div>
                                            <div>
                                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1 block">Description</label>
                                                <textarea
                                                    value={slide.subtitle}
                                                    onChange={(e) => handleArrayUpdate('hero', idx, 'subtitle', e.target.value)}
                                                    className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 font-medium text-gray-600 focus:border-blue-400 outline-none transition-all min-h-[100px]"
                                                />
                                            </div>
                                        </div>
                                        <div className="space-y-4">
                                            <div>
                                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1 block">Hero Image</label>
                                                <div className="space-y-2">
                                                    {slide.image && (
                                                        <div className="relative w-full h-32 bg-gray-100 rounded-xl overflow-hidden">
                                                            <img src={slide.image} alt="Preview" className="w-full h-full object-cover" />
                                                        </div>
                                                    )}
                                                    <input
                                                        type="file"
                                                        accept="image/*"
                                                        onChange={handleImageUpload('hero', idx, 'image')}
                                                        className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-bold file:bg-blue-50 file:text-blue-600 hover:file:bg-blue-100 cursor-pointer"
                                                    />
                                                </div>
                                            </div>
                                            <div className="grid grid-cols-2 gap-4">
                                                <div>
                                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1 block">CTA Label</label>
                                                    <input
                                                        type="text"
                                                        value={slide.cta}
                                                        onChange={(e) => handleArrayUpdate('hero', idx, 'cta', e.target.value)}
                                                        className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 font-bold text-gray-800 focus:border-blue-400 outline-none transition-all"
                                                    />
                                                </div>
                                                <div>
                                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1 block">Link</label>
                                                    <input
                                                        type="text"
                                                        value={slide.link}
                                                        onChange={(e) => handleArrayUpdate('hero', idx, 'link', e.target.value)}
                                                        className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 font-medium text-gray-600 focus:border-blue-400 outline-none transition-all"
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {activeSection === 'impact' && (
                    <div className="space-y-8">
                        <div className="flex justify-between items-center">
                            <h4 className="font-black text-gray-800 uppercase tracking-widest text-xs">Strategic Impact Scenarios</h4>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {tempData.impact.map((scenario, idx) => (
                                <div key={idx} className="p-6 bg-gray-50 rounded-2xl border border-gray-100 space-y-4">
                                    <div>
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1 block">Scenario Title</label>
                                        <input
                                            type="text"
                                            value={scenario.title}
                                            onChange={(e) => handleArrayUpdate('impact', idx, 'title', e.target.value)}
                                            className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 font-bold text-gray-800 focus:border-blue-400 outline-none transition-all"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1 block">Impact Highlight (Blue Text)</label>
                                        <input
                                            type="text"
                                            value={scenario.impact}
                                            onChange={(e) => handleArrayUpdate('impact', idx, 'impact', e.target.value)}
                                            className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 font-black text-blue-600 focus:border-blue-400 outline-none transition-all"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1 block">Description</label>
                                        <textarea
                                            value={scenario.description}
                                            onChange={(e) => handleArrayUpdate('impact', idx, 'description', e.target.value)}
                                            className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 font-medium text-gray-600 focus:border-blue-400 outline-none transition-all"
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {activeSection === 'digital' && (
                    <div className="max-w-2xl space-y-6">
                        <h4 className="font-black text-gray-800 uppercase tracking-widest text-xs mb-8">Digital Transformation Meta</h4>
                        <div className="space-y-4">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1 block">Section Headline</label>
                            <input
                                type="text"
                                value={tempData.digital.title}
                                onChange={(e) => handleUpdate('digital', 'title', e.target.value)}
                                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 font-bold text-gray-800 focus:border-blue-400 outline-none transition-all text-xl"
                            />
                        </div>
                        <div className="space-y-4">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1 block">Strategic Narrative</label>
                            <textarea
                                value={tempData.digital.subtitle}
                                onChange={(e) => handleUpdate('digital', 'subtitle', e.target.value)}
                                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 font-medium text-gray-600 focus:border-blue-400 outline-none transition-all min-h-[150px]"
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-6 pt-4 border-t border-gray-100">
                            <div className="space-y-4">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1 block">Target Metric Label</label>
                                <input
                                    type="text"
                                    value={tempData.digital.stats.target}
                                    onChange={(e) => handleUpdate('digital', 'stats', { ...tempData.digital.stats, target: e.target.value })}
                                    className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 font-bold text-gray-800 focus:border-blue-400 outline-none transition-all"
                                />
                            </div>
                            <div className="space-y-4">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1 block">Success Percentage</label>
                                <input
                                    type="text"
                                    value={tempData.digital.stats.value}
                                    onChange={(e) => handleUpdate('digital', 'stats', { ...tempData.digital.stats, value: e.target.value })}
                                    className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 font-black text-blue-600 focus:border-blue-400 outline-none transition-all"
                                />
                            </div>
                        </div>
                    </div>
                )}

                {activeSection === 'partners' && (
                    <div className="space-y-8">
                        <div className="flex justify-between items-center">
                            <h4 className="font-black text-gray-800 uppercase tracking-widest text-xs">Partner Ecosystem</h4>
                            <button
                                onClick={() => handleAddArrayItem('partners', { name: 'New Partner', logo: '' })}
                                className="flex items-center gap-2 text-blue-600 font-bold text-sm hover:underline"
                            >
                                <Plus size={16} /> Add Partner
                            </button>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {tempData.partners.map((partner, idx) => (
                                <div key={idx} className="p-6 bg-gray-50 rounded-2xl border border-gray-100 relative group flex flex-col items-center gap-4">
                                    <button
                                        onClick={() => handleRemoveArrayItem('partners', idx)}
                                        className="absolute top-2 right-2 p-2 text-red-300 hover:text-red-500 transition-colors"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                    <div className="w-20 h-20 bg-white rounded-xl flex items-center justify-center p-2 shadow-sm">
                                        {partner.logo ? <img src={partner.logo} alt={partner.name} className="max-h-full max-w-full" /> : <Image className="text-gray-200" size={32} />}
                                    </div>
                                    <input
                                        type="text"
                                        placeholder="Partner Name"
                                        value={partner.name}
                                        onChange={(e) => handleArrayUpdate('partners', idx, 'name', e.target.value)}
                                        className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs font-bold text-center text-gray-800 focus:border-blue-400 outline-none transition-all"
                                    />
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleImageUpload('partners', idx, 'logo')}
                                        className="w-full text-[10px] file:mr-2 file:py-1 file:px-3 file:rounded file:border-0 file:text-[10px] file:font-bold file:bg-blue-50 file:text-blue-600 hover:file:bg-blue-100 cursor-pointer"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Bottom Save Bar */}
            <AnimatePresence>
                {isDirty && (
                    <motion.div
                        initial={{ y: 100 }}
                        animate={{ y: 0 }}
                        exit={{ y: 100 }}
                        className="bg-blue-900 p-6 flex justify-between items-center text-white"
                    >
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-blue-800 rounded-xl flex items-center justify-center">
                                <Activity className="animate-pulse" size={20} />
                            </div>
                            <div>
                                <p className="text-xs font-black uppercase tracking-widest text-blue-300">Unsaved Modifications</p>
                                <p className="font-bold">Home page configuration in draft mode</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <button
                                onClick={() => { setTempData(homeContent); setIsDirty(false); }}
                                className="px-6 py-3 text-blue-200 font-bold hover:text-white transition-all"
                            >
                                Discard Changes
                            </button>
                            <button
                                onClick={handleSave}
                                className="bg-white text-blue-900 px-8 py-3 rounded-xl font-black flex items-center gap-2 hover:bg-blue-50 transition-all shadow-xl"
                            >
                                <Save size={18} /> Sync Home Page Now
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

// Generic Users icon fallback if Lucide import fails or for clarity
const Users = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
);

export default HomeEditor;
