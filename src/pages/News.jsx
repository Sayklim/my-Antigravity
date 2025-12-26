import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight } from 'lucide-react';
import { useContent } from '../context/ContentContext';

const News = () => {
    const { t } = useTranslation();
    const { news } = useContent();

    return (
        <div className="max-w-7xl mx-auto px-4 py-12">
            <div className="flex justify-between items-end mb-12">
                <div>
                    <h1 className="text-4xl font-bold text-gray-900">{t('nav.news')}</h1>
                    <p className="text-gray-500 mt-2">Latest updates from the manufacturing sector.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {news.map((item, idx) => (
                    <motion.div
                        key={item.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: idx * 0.1 }}
                        className="group bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-xl transition-all cursor-pointer flex flex-col h-full"
                    >
                        <div className="relative h-48 overflow-hidden">
                            {item.image ? (
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                                />
                            ) : (
                                <div className="w-full h-full bg-gradient-to-br from-blue-700 to-indigo-900 flex items-center justify-center">
                                    <span className="text-white/20 text-3xl font-bold">NEWS</span>
                                </div>
                            )}
                            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </div>

                        <div className="p-6 flex flex-col flex-grow">
                            <div className="flex items-center text-sm text-gray-400 mb-4">
                                <Calendar size={14} className="mr-2" />
                                {item.date}
                            </div>

                            <h3 className="text-xl font-bold mb-3 text-gray-800 group-hover:text-blue-900 transition-colors line-clamp-2">
                                {item.title}
                            </h3>
                            <p className="text-gray-600 mb-6 line-clamp-3 text-sm flex-grow">{item.summary}</p>

                            <Link to={`/news/${item.id}`} className="inline-flex items-center text-blue-600 font-bold group-hover:underline mt-auto">
                                {t('common.readMore') || 'Read More'}
                                <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default News;
