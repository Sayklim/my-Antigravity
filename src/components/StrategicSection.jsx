import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Target, Eye, ShieldCheck, BarChart3, Rocket, Users, ChevronRight } from 'lucide-react';
import { useContent } from '../context/ContentContext';

const StrategicSection = () => {
    const { aboutContent } = useContent();
    const [activeTab, setActiveTab] = useState('mission');

    // Default structure
    const defaultContent = {
        mission: {
            id: 'mission',
            title: 'ተልዕኮ (Mission)',
            desc: 'በቴክኖሎጂ ሽግግር፣ በኢንቨስትመንት ማስፋፊያ እና በአቅም ግንባታ ዘርፈ ብዙ ድጋፍ በመስጠት የአምራች ኢንዱስትሪው በአለም አቀፍ ደረጃ ተወዳዳሪ እንዲሆን ማስቻል።',
            icon: Target,
            color: 'blue',
            points: [
                'የዘመናዊ ቴክኖሎጂ ሽግግርን ማፋጠን',
                'የአምራች ዘርፉን የመፈጸም አቅም ማሳደግ',
                'ስትራቴጂካዊ የኢንቨስትመንት ድጋፎችን መስጠት'
            ]
        },
        vision: {
            id: 'vision',
            title: 'ራዕይ (Vision)',
            desc: 'በ2022 የአምራች ኢንዱስትሪው ለሀገሪቱ ኢኮኖሚ መሪ ሚና ሲጫወት እና በአለም አቀፍ ደረጃ ተወዳዳሪ ሆኖ ማየት።',
            icon: Eye,
            color: 'indigo',
            points: [
                'አፍሪካዊ ተወዳዳሪነትን ማረጋገጥ',
                'ለኢኮኖሚ መዋቅራዊ ሽግግር መሪ መሆን',
                'የማኑፋክቸሪንግ የላቀ ማዕከል መሆን'
            ]
        },
        values: {
            id: 'values',
            title: 'መሰረታዊ እሴቶች (Core Values)',
            desc: 'የተቋሙን ግቦች ለማሳካት እና ለተገልጋዮቻችን ጥራት ያለው አገልግሎት ለመስጠት የምንመራባቸው መርሆዎች።',
            icon: ShieldCheck,
            color: 'cyan',
            points: [
                'ልህቀት (Excellence)',
                'ፈጠራ (Innovation)',
                'ታማኝነት (Integrity)',
                'ትብብር (Collaboration)'
            ]
        }
    };

    // Merge with aboutContent if available
    const content = aboutContent ? {
        mission: { ...defaultContent.mission, ...aboutContent.mission, id: 'mission', icon: Target, color: 'blue' },
        vision: { ...defaultContent.vision, ...aboutContent.vision, id: 'vision', icon: Eye, color: 'indigo' },
        values: { ...defaultContent.values, ...aboutContent.values, id: 'values', icon: ShieldCheck, color: 'cyan' }
    } : defaultContent;

    const pillars = aboutContent?.pillars || [
        { title: 'የኢንዱስትሪ ልማት', desc: 'የአምራች ዘርፉን አቅም በመገንባት የምርት ጥራትን እና ምርታማነትን ማሳደግ።' },
        { title: 'የቴክኖሎጂ ሽግግር', desc: 'አዳዲስ እና ዘመናዊ ቴክኖሎጂዎችን ወደ ሀገር ውስጥ በማስገባት እና በማላመድ ዘርፉን ማዘመን።' },
        { title: 'የሰው ኃይል ልማት', desc: 'በዘርፉ የተሰማሩ ባለሙያዎችን እውቀት እና ክህሎት በስልጠና ማሳደግ።' },
    ];

    // Add icons to pillars
    const pillarsWithIcons = pillars.map((pillar, idx) => ({
        ...pillar,
        icon: [BarChart3, Rocket, Users][idx] || BarChart3
    }));

    return (
        <section className="py-12 bg-white relative overflow-hidden">
            {/* Technical Grid Pattern - Consistent with site theme */}
            <div className="absolute inset-0 opacity-[0.4] pointer-events-none" style={{ backgroundImage: 'linear-gradient(#f1f5f9 1.5px, transparent 1.5px), linear-gradient(90deg, #f1f5f9 1.5px, transparent 1.5px)', backgroundSize: '60px 60px' }}></div>

            {/* Background decorative elements */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-100 to-transparent opacity-50"></div>
            <div className="absolute -right-20 top-20 w-[600px] h-[600px] bg-blue-50/50 rounded-full blur-[150px] opacity-60"></div>
            <div className="absolute -left-20 bottom-20 w-[500px] h-[500px] bg-indigo-50/50 rounded-full blur-[120px] opacity-40"></div>

            <div className="max-w-7xl mx-auto px-4 relative z-10">
                <div className="text-center mb-16">
                    <motion.span
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        className="inline-block px-6 py-2 rounded-full bg-blue-50 text-blue-600 font-bold tracking-widest uppercase text-xs mb-4 border border-blue-100 shadow-sm"
                    >
                        {aboutContent?.strategicTitle || "ስትራቴጂካዊ አቅጣጫ"}
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-6xl font-black text-blue-950 tracking-tight"
                    >
                        {aboutContent?.strategicSubtitle || "ስለ ተቋሙ (About MIDI)"}
                    </motion.h2>
                    <div className="w-32 h-1.5 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto mt-4 rounded-full shadow-[0_4px_12px_rgba(37,99,235,0.2)]"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {Object.values(content).map((item, idx) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="bg-white border border-gray-100 rounded-[2.5rem] p-8 shadow-[0_20px_60px_-15px_rgba(30,58,138,0.08)] hover:shadow-[0_40px_80px_-20px_rgba(30,58,138,0.15)] transition-all duration-500 group relative overflow-hidden"
                        >
                            <div className={`w-16 h-16 rounded-2xl mb-8 flex items-center justify-center transition-all duration-500 bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white group-hover:rotate-6 group-hover:scale-110 shadow-lg`}>
                                <item.icon size={32} strokeWidth={2.5} />
                            </div>

                            <h3 className="text-2xl font-black text-blue-950 mb-4">{item.title}</h3>
                            <p className="text-gray-600 leading-relaxed mb-8 font-medium italic min-h-[80px]">
                                "{item.desc}"
                            </p>

                            <div className="space-y-3 pt-6 border-t border-gray-50">
                                {item.points.map((point, pIdx) => (
                                    <div key={pIdx} className="flex items-start gap-3">
                                        <div className="w-5 h-5 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 mt-0.5">
                                            <ChevronRight size={12} strokeWidth={3} />
                                        </div>
                                        <span className="text-blue-900 font-bold text-xs">{point}</span>
                                    </div>
                                ))}
                            </div>

                            {/* Decorative background icon */}
                            <div className="absolute -bottom-10 -right-10 opacity-[0.02] pointer-events-none transition-transform duration-1000 group-hover:scale-125">
                                <item.icon size={200} />
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Bottom: Strategic Pillars */}
                <div className="mt-16">
                    <div className="text-center mb-10">
                        <h3 className="text-3xl font-black text-blue-950">ስትራቴጂካዊ ምሰሶዎች</h3>
                        <div className="w-16 h-1 bg-blue-100 mx-auto mt-4 rounded-full"></div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {pillarsWithIcons.map((pillar, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-[0_15px_40px_-10px_rgba(0,0,0,0.05)] hover:shadow-[0_25px_60px_-12px_rgba(30,58,138,0.1)] transition-all duration-500 group"
                            >
                                <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-[1.2rem] flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg">
                                    <pillar.icon size={32} strokeWidth={1.5} />
                                </div>
                                <h4 className="text-xl font-black text-blue-950 mb-3">{pillar.title}</h4>
                                <p className="text-gray-600 leading-relaxed font-medium text-sm">{pillar.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default StrategicSection;
