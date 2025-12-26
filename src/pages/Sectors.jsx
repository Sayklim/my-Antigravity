import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Layers } from 'lucide-react';
import { useContent } from '../context/ContentContext';

const Sectors = () => {
    const { t } = useTranslation();
    const { sectors } = useContent();

    return (
        <div className="bg-gray-50 min-h-screen py-12 px-4">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <span className="text-blue-600 font-bold uppercase tracking-wider">Our Focus</span>
                    <h1 className="text-4xl font-bold mt-2 mb-4 text-gray-900">{t('sectors.title')}</h1>
                    <p className="text-gray-600 max-w-2xl mx-auto text-lg">{t('sectors.subtitle')}</p>
                </div>

                {sectors.length === 0 ? (
                    <div className="text-center text-gray-400 py-12">No sectors found.</div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {sectors.map((sector, idx) => (
                            <motion.div
                                key={sector.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                whileHover={{ y: -5 }}
                                className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all group"
                            >
                                <div className="h-48 bg-gradient-to-br from-gray-200 to-gray-300 relative">
                                    {/* Placeholder Pattern */}
                                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
                                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md p-2 rounded-lg text-blue-900">
                                        <Layers size={24} />
                                    </div>
                                </div>
                                <div className="p-8">
                                    <h3 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-blue-900 transition-colors">
                                        {sector.name}
                                    </h3>
                                    <p className="text-gray-500 mb-6 line-clamp-3">
                                        {sector.desc}
                                    </p>
                                    <Link
                                        to={`/sectors/${sector.id}`}
                                        className="inline-flex items-center font-bold text-blue-600 hover:text-blue-800 transition-colors"
                                    >
                                        Explore Sub-sectors <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                                    </Link>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Sectors;
