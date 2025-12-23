import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Award, Target, Users, Shield } from 'lucide-react';

const About = () => {
    const { t } = useTranslation();

    const values = [
        { key: 'value_1', icon: Award, color: 'text-yellow-600', bg: 'bg-yellow-100' },
        { key: 'value_2', icon: Target, color: 'text-red-600', bg: 'bg-red-100' },
        { key: 'value_3', icon: Shield, color: 'text-blue-600', bg: 'bg-blue-100' },
        { key: 'value_4', icon: Users, color: 'text-green-600', bg: 'bg-green-100' },
    ];

    return (
        <div className="flex flex-col">
            {/* Header */}
            <div className="bg-blue-900 text-white py-20 px-4 text-center">
                <motion.h1
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-4xl md:text-5xl font-bold mb-4"
                >
                    {t('about.title')}
                </motion.h1>
                <div className="w-24 h-1 bg-blue-500 mx-auto rounded-full"></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 py-16">
                {/* Introduction */}
                <div className="prose prose-lg mx-auto text-gray-700 text-center mb-20 max-w-4xl">
                    <p className="text-2xl leading-relaxed font-light text-gray-600">
                        "{t('about.mission_desc')}"
                    </p>
                </div>

                {/* Values Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
                    {values.map((v, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 text-center hover:scale-105 transition-transform"
                        >
                            <div className={`w-16 h-16 ${v.bg} ${v.color} rounded-2xl mx-auto flex items-center justify-center mb-6`}>
                                <v.icon size={32} />
                            </div>
                            <h3 className="text-xl font-bold text-gray-800">{t(`about.${v.key}`)}</h3>
                        </motion.div>
                    ))}
                </div>

                {/* Director Message (Mock) */}
                <div className="bg-gray-50 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-12">
                    <div className="w-full md:w-1/3">
                        <div className="aspect-[3/4] bg-gray-300 rounded-2xl overflow-hidden relative shadow-lg">
                            {/* Placeholder for Director Image */}
                            <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-60"></div>
                            <span className="absolute bottom-4 left-4 text-white font-bold text-lg">Director General</span>
                        </div>
                    </div>
                    <div className="w-full md:w-2/3">
                        <h3 className="text-3xl font-bold mb-6 text-blue-900">Message from the Director</h3>
                        <p className="text-gray-600 mb-6 leading-relaxed">
                            "As we stride towards industrialization, MIDI remains committed to fostering an environment where innovation thrives. Our focus on key sectors like textile, leather, and engineering is not just about economic growth, but about creating sustainable livelihoods for millions of Ethiopians. We invite investors and partners to join us in this transformative journey."
                        </p>
                        <div className="font-handwriting text-2xl text-blue-800 font-bold">
                            Dr. Melaku Alebel
                        </div>
                        <p className="text-sm text-gray-500 mt-1">Minister of Industry</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
