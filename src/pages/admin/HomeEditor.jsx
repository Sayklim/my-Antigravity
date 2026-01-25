import React, { useState } from 'react';
import { useContent } from '../../context/ContentContext';
import { Save, Plus, Trash2, Image, Type, Hash, Globe, Activity, Users } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { api } from '../../utils/api';

const HomeEditor = () => {
    const { homeContent, updateHomeContent, saveHomeContent, footerContent, updateFooterContent } = useContent();
    const [activeSection, setActiveSection] = useState('hero');
    const [notification, setNotification] = useState(null);
    const [tempData, setTempData] = useState({
        settings: { heroTitle: '' },
        hero: [],
        impact: [],
        digital: { stats: { goalTitle: '', goalDesc: '' } },
        partners: [],
        footer: {}
    });
    const [initialized, setInitialized] = useState(false);
    const [isDirty, setIsDirty] = useState(false);

    const showNotification = (message) => {
        setNotification(message);
        setTimeout(() => setNotification(null), 3000);
    };

    // Load home content
    React.useEffect(() => {
        if (homeContent && homeContent.hero && !initialized) {
            setTempData(prev => ({
                ...prev,
                ...homeContent,
                settings: {
                    ...homeContent.settings,
                    heroTitle: homeContent.settings?.heroTitle || "የኢትዮጵያ የማምረት ኢንዱስትሪ ልማት ኢንስቲትዩት",
                    impactTitle: homeContent.settings?.impactTitle || "አገልግሎቶቻችን በተግባር",
                    finalCta: homeContent.settings?.finalCta || {
                        title: "የሀገራችንን ኢንዱስትሪ አብረን እናዘምን",
                        description: "ለአምራች ድርጅቶች የምንሰጠው ድጋፍ ለሀገር ኢኮኖሚ የጀርባ አጥንት ነው። አሁኑኑ ተባባሪ በመሆን የኢንዱስትሪ ሽግግሩን ይቀላቀሉ።",
                        image: "https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&q=60&w=1200",
                        primaryBtn: "አገልግሎታችንን ይጠይቁ",
                        secondaryBtn: "ያግኙን"
                    }
                }
            }));
            setInitialized(true);
        }
    }, [homeContent, initialized]);

    // Load footer content separately to ensure it syncs whenever it arrives
    React.useEffect(() => {
        if (footerContent && Object.keys(footerContent).length > 0) {
            setTempData(prev => ({
                ...prev,
                footer: footerContent
            }));
        }
    }, [footerContent]);

    // Safety check: if homeContent is not loaded yet
    if (!homeContent || !homeContent.hero) {
        return (
            <div className="bg-white rounded-lg shadow-sm p-12 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-900 mx-auto mb-4"></div>
                    <p className="text-gray-500 font-medium">Loading content...</p>
                </div>
            </div>
        );
    }

    const handleSave = async () => {
        setNotification('Saving content...');

        let homeSuccess = true;
        let footerSuccess = true;

        // Save Home Content (everything except footer)
        const { footer, ...homeData } = tempData;
        if (homeData && Object.keys(homeData).length > 0) {
            const finalHomeData = {
                ...homeContent,
                ...homeData
            };
            homeSuccess = await saveHomeContent(finalHomeData);
        }

        // Save Footer Content
        if (tempData.footer && Object.keys(tempData.footer).length > 0) {
            footerSuccess = await updateFooterContent(tempData.footer);
        }

        if (homeSuccess && footerSuccess) {
            showNotification('All changes synced successfully!');
            setIsDirty(false);
        } else {
            showNotification('Some updates failed. Please try again.');
        }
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

    const handleFinalCtaUpdate = (field, value) => {
        setTempData({
            ...tempData,
            settings: {
                ...tempData.settings,
                finalCta: { ...tempData.settings.finalCta, [field]: value }
            }
        });
        setIsDirty(true);
    };

    const handleSettingsUpdate = (field, value) => {
        setTempData({
            ...tempData,
            settings: {
                ...tempData.settings,
                [field]: value
            }
        });
        setIsDirty(true);
    };

    const handleFinalCtaImage = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                handleFinalCtaUpdate('image', reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const sections = [
        { id: 'hero', icon: Image, label: 'Hero Slides' },
        { id: 'impact', icon: Activity, label: 'Impact Scenarios' },
        { id: 'digital', icon: Globe, label: 'Digital Reform' },
        { id: 'partners', icon: Users, label: 'Partners' },
        { id: 'footer', icon: Hash, label: 'Footer Content' },
    ];

    return (
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
            <AnimatePresence>
                {notification && (
                    <motion.div
                        initial={{ opacity: 0, y: -50 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -50 }}
                        className="fixed top-24 left-1/2 -translate-x-1/2 z-[100] bg-blue-900 text-white px-8 py-4 rounded-2xl shadow-2xl flex items-center gap-3 border border-blue-800"
                    >
                        <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                            <Save size={18} />
                        </div>
                        <span className="font-black text-sm uppercase tracking-wider">{notification}</span>
                    </motion.div>
                )}
            </AnimatePresence>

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
                        <div className="bg-blue-50/50 p-6 rounded-2xl border border-blue-100">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1 block">Main Institute Title</label>
                            <input
                                type="text"
                                value={tempData.settings?.heroTitle || ''}
                                onChange={(e) => handleSettingsUpdate('heroTitle', e.target.value)}
                                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 font-bold text-blue-900 text-lg focus:border-blue-400 outline-none transition-all"
                            />
                        </div>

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
                                                            <img src={api.getImageUrl(slide.image)} alt="Preview" className="w-full h-full object-cover" />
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

                        <div className="bg-blue-50/50 p-6 rounded-2xl border border-blue-100">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1 block">Section Title Setting</label>
                            <input
                                type="text"
                                value={tempData.settings?.impactTitle || ''}
                                onChange={(e) => handleSettingsUpdate('impactTitle', e.target.value)}
                                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 font-bold text-blue-900 text-lg focus:border-blue-400 outline-none transition-all"
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {tempData.impact.map((scenario, idx) => (
                                <div key={idx} className="p-6 bg-gray-50 rounded-2xl border border-gray-100 space-y-4">
                                    <div>
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1 block">Scenario Image</label>
                                        <div className="space-y-4">
                                            {scenario.image && (
                                                <div className="relative w-full h-40 bg-gray-100 rounded-xl overflow-hidden border border-gray-200 shadow-inner">
                                                    <img src={api.getImageUrl(scenario.image)} alt="Impact preview" className="w-full h-full object-cover" />
                                                </div>
                                            )}
                                            <input
                                                type="file"
                                                accept="image/*"
                                                onChange={handleImageUpload('impact', idx, 'image')}
                                                className="w-full text-xs text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-blue-50 file:text-blue-600 hover:file:bg-blue-100 cursor-pointer"
                                            />
                                        </div>
                                    </div>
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
                                            className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 font-medium text-gray-600 focus:border-blue-400 outline-none transition-all min-h-[100px]"
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="pt-8 border-t border-gray-100">
                            <h4 className="font-black text-gray-800 uppercase tracking-widest text-xs mb-6">Final Call to Action (Section Footer)</h4>
                            <div className="p-6 bg-blue-50 rounded-2xl border border-blue-100 space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-6">
                                        <div>
                                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1 block">CTA Heading</label>
                                            <input
                                                type="text"
                                                value={tempData.settings?.finalCta?.title || ''}
                                                onChange={(e) => handleFinalCtaUpdate('title', e.target.value)}
                                                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 font-bold text-blue-900 text-lg focus:border-blue-400 outline-none transition-all"
                                            />
                                        </div>
                                        <div>
                                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1 block">Description</label>
                                            <textarea
                                                value={tempData.settings?.finalCta?.description || ''}
                                                onChange={(e) => handleFinalCtaUpdate('description', e.target.value)}
                                                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 font-medium text-gray-600 focus:border-blue-400 outline-none transition-all h-[100px]"
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-4">
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1 block">Background Image</label>
                                        <div className="space-y-4">
                                            {tempData.settings?.finalCta?.image && (
                                                <div className="relative w-full h-40 bg-gray-100 rounded-xl overflow-hidden border border-gray-200 shadow-md">
                                                    <img src={api.getImageUrl(tempData.settings.finalCta.image)} alt="Cta Background" className="w-full h-full object-cover" />
                                                </div>
                                            )}
                                            <input
                                                type="file"
                                                accept="image/*"
                                                onChange={handleFinalCtaImage}
                                                className="w-full text-xs text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-blue-50 file:text-blue-600 hover:file:bg-blue-100 cursor-pointer"
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-6 pt-4 border-t border-blue-100">
                                    <div>
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1 block">Primary Button Text</label>
                                        <input
                                            type="text"
                                            value={tempData.settings?.finalCta?.primaryBtn || ''}
                                            onChange={(e) => handleFinalCtaUpdate('primaryBtn', e.target.value)}
                                            className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 font-bold text-gray-800 focus:border-blue-400 outline-none transition-all"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1 block">Secondary Button Text</label>
                                        <input
                                            type="text"
                                            value={tempData.settings?.finalCta?.secondaryBtn || ''}
                                            onChange={(e) => handleFinalCtaUpdate('secondaryBtn', e.target.value)}
                                            className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 font-bold text-gray-800 focus:border-blue-400 outline-none transition-all"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeSection === 'digital' && (
                    <div className="max-w-2xl space-y-8">
                        <div>
                            <h4 className="font-black text-gray-800 uppercase tracking-widest text-xs mb-8">Digital Transformation Meta</h4>
                            <div className="space-y-6">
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

                                <div className="grid grid-cols-1 gap-6 pt-4 border-t border-gray-100">
                                    <div className="space-y-4">
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1 block">Goal Title (e.g. ዲጂታላይዜሽን ግብ)</label>
                                        <input
                                            type="text"
                                            value={tempData.digital.stats.goalTitle || ''}
                                            onChange={(e) => handleUpdate('digital', 'stats', { ...tempData.digital.stats, goalTitle: e.target.value })}
                                            className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 font-bold text-gray-800 focus:border-blue-400 outline-none transition-all"
                                        />
                                    </div>
                                    <div className="space-y-4">
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1 block">Goal Description</label>
                                        <textarea
                                            value={tempData.digital.stats.goalDesc || ''}
                                            onChange={(e) => handleUpdate('digital', 'stats', { ...tempData.digital.stats, goalDesc: e.target.value })}
                                            className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 font-medium text-gray-600 focus:border-blue-400 outline-none transition-all h-[80px]"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-4 pt-4 border-t border-gray-100">
                                    <div className="flex justify-between items-center">
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1 block">Key Features</label>
                                        <button
                                            onClick={() => {
                                                const newFeatures = [...(tempData.digital.features || [])];
                                                newFeatures.push({ icon: 'Cpu', text: 'New Feature', desc: 'Description' });
                                                setTempData({ ...tempData, digital: { ...tempData.digital, features: newFeatures } });
                                                setIsDirty(true);
                                            }}
                                            className="flex items-center gap-2 text-blue-600 font-bold text-xs hover:underline"
                                        >
                                            <Plus size={14} /> Add Feature
                                        </button>
                                    </div>

                                    <div className="space-y-4">
                                        {(tempData.digital.features || []).map((feature, idx) => (
                                            <div key={idx} className="p-4 bg-gray-50 rounded-xl border border-gray-100 relative group">
                                                <button
                                                    onClick={() => {
                                                        const newFeatures = tempData.digital.features.filter((_, i) => i !== idx);
                                                        setTempData({ ...tempData, digital: { ...tempData.digital, features: newFeatures } });
                                                        setIsDirty(true);
                                                    }}
                                                    className="absolute top-2 right-2 text-red-300 hover:text-red-500 transition-colors"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                                <div className="grid grid-cols-1 gap-3">
                                                    <div className="grid grid-cols-2 gap-3">
                                                        <div>
                                                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1 block">Icon</label>
                                                            <select
                                                                value={feature.icon}
                                                                onChange={(e) => {
                                                                    const newFeatures = [...(tempData.digital.features || [])];
                                                                    newFeatures[idx] = { ...newFeatures[idx], icon: e.target.value };
                                                                    setTempData({ ...tempData, digital: { ...tempData.digital, features: newFeatures } });
                                                                    setIsDirty(true);
                                                                }}
                                                                className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm font-medium text-gray-700 outline-none"
                                                            >
                                                                {['Cpu', 'Server', 'ShieldCheck', 'Wifi', 'Binary', 'Zap', 'Globe', 'Database'].map(icon => (
                                                                    <option key={icon} value={icon}>{icon}</option>
                                                                ))}
                                                            </select>
                                                        </div>
                                                        <div>
                                                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1 block">Title</label>
                                                            <input
                                                                type="text"
                                                                value={feature.text}
                                                                onChange={(e) => {
                                                                    const newFeatures = [...(tempData.digital.features || [])];
                                                                    newFeatures[idx] = { ...newFeatures[idx], text: e.target.value };
                                                                    setTempData({ ...tempData, digital: { ...tempData.digital, features: newFeatures } });
                                                                    setIsDirty(true);
                                                                }}
                                                                className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 font-bold text-gray-800 outline-none"
                                                            />
                                                        </div>
                                                    </div>
                                                    <div>
                                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1 block">Description</label>
                                                        <input
                                                            type="text"
                                                            value={feature.desc}
                                                            onChange={(e) => {
                                                                const newFeatures = [...(tempData.digital.features || [])];
                                                                newFeatures[idx] = { ...newFeatures[idx], desc: e.target.value };
                                                                setTempData({ ...tempData, digital: { ...tempData.digital, features: newFeatures } });
                                                                setIsDirty(true);
                                                            }}
                                                            className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-600 outline-none"
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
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
                                        {partner.logo ? <img src={api.getImageUrl(partner.logo)} alt={partner.name} className="max-h-full max-w-full" /> : <Image className="text-gray-200" size={32} />}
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

                {activeSection === 'footer' && (
                    <div className="max-w-2xl space-y-6">
                        <h4 className="font-black text-gray-800 uppercase tracking-widest text-xs mb-8">Footer Information</h4>

                        <div className="space-y-4">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1 block">Short Description (Under Logo)</label>
                            <textarea
                                value={tempData.footer?.description || ''}
                                onChange={(e) => handleUpdate('footer', 'description', e.target.value)}
                                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 font-medium text-gray-600 focus:border-blue-400 outline-none transition-all min-h-[100px]"
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-4">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1 block">Address</label>
                                <input
                                    type="text"
                                    value={tempData.footer?.address || ''}
                                    onChange={(e) => handleUpdate('footer', 'address', e.target.value)}
                                    className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 font-bold text-gray-800 focus:border-blue-400 outline-none transition-all"
                                />
                            </div>
                            <div className="space-y-4">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1 block">Email</label>
                                <input
                                    type="text"
                                    value={tempData.footer?.email || ''}
                                    onChange={(e) => handleUpdate('footer', 'email', e.target.value)}
                                    className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 font-bold text-gray-800 focus:border-blue-400 outline-none transition-all"
                                />
                            </div>
                            <div className="space-y-4">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1 block">Phone</label>
                                <input
                                    type="text"
                                    value={tempData.footer?.phone || ''}
                                    onChange={(e) => handleUpdate('footer', 'phone', e.target.value)}
                                    className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 font-bold text-gray-800 focus:border-blue-400 outline-none transition-all"
                                />
                            </div>
                            <div className="space-y-4">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1 block">Copyright Text</label>
                                <input
                                    type="text"
                                    value={tempData.footer?.copyright || ''}
                                    onChange={(e) => handleUpdate('footer', 'copyright', e.target.value)}
                                    className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 font-bold text-gray-800 focus:border-blue-400 outline-none transition-all"
                                />
                            </div>
                        </div>

                        <div className="pt-8 border-t border-gray-100">
                            <div className="flex justify-between items-center mb-6">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block">Paperless System Links</label>
                                <button
                                    onClick={() => {
                                        const newLinks = [...(tempData.footer?.paperlessLinks || [])];
                                        newLinks.push({ label: 'New Link', url: '#' });
                                        handleUpdate('footer', 'paperlessLinks', newLinks);
                                    }}
                                    className="flex items-center gap-2 text-blue-600 font-bold text-xs hover:underline"
                                >
                                    <Plus size={14} /> Add Link
                                </button>
                            </div>

                            <div className="space-y-4">
                                {(tempData.footer?.paperlessLinks || []).map((link, idx) => (
                                    <div key={idx} className="flex items-center gap-4 bg-gray-50 p-4 rounded-xl border border-gray-100">
                                        <div className="flex-grow grid grid-cols-2 gap-4">
                                            <input
                                                type="text"
                                                placeholder="Link Label"
                                                value={link.label}
                                                onChange={(e) => {
                                                    const newLinks = [...tempData.footer.paperlessLinks];
                                                    newLinks[idx].label = e.target.value;
                                                    handleUpdate('footer', 'paperlessLinks', newLinks);
                                                }}
                                                className="bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs font-bold"
                                            />
                                            <input
                                                type="text"
                                                placeholder="URL"
                                                value={link.url}
                                                onChange={(e) => {
                                                    const newLinks = [...tempData.footer.paperlessLinks];
                                                    newLinks[idx].url = e.target.value;
                                                    handleUpdate('footer', 'paperlessLinks', newLinks);
                                                }}
                                                className="bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs"
                                            />
                                        </div>
                                        <button
                                            onClick={() => {
                                                const newLinks = tempData.footer.paperlessLinks.filter((_, i) => i !== idx);
                                                handleUpdate('footer', 'paperlessLinks', newLinks);
                                            }}
                                            className="text-red-300 hover:text-red-500 transition-colors"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                ))}
                            </div>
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

export default HomeEditor;
