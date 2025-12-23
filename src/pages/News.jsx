import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight } from 'lucide-react';

const News = () => {
    const { t } = useTranslation();

    const newsItems = [
        { id: 1, title: 'Annual Industry Conference Announced', date: 'Oct 24, 2025', summary: 'MIDI to host the 5th annual manufacturing conference in Addis Ababa, gathering key stakeholders.' },
        { id: 2, title: 'New Policy for Import Substitution', date: 'Sep 15, 2025', summary: 'Government releases new guidelines to support local manufacturers and reduce foreign exchange dependency.' },
        { id: 3, title: 'Training on Kaizen Philosophy', date: 'Aug 05, 2025', summary: 'Over 500 engineers trained on continuous improvement methodologies across 3 industrial parks.' },
        { id: 4, title: 'Leather Export Revenue Grows by 15%', date: 'Jul 20, 2025', summary: 'The leather sub-sector reports significant growth in the last fiscal quarter due to quality improvements.' }
    ];

    return (
        <div className="max-w-7xl mx-auto px-4 py-12">
            <div className="flex justify-between items-end mb-12">
                <div>
                    <h1 className="text-4xl font-bold text-gray-900">{t('nav.news')}</h1>
                    <p className="text-gray-500 mt-2">Latest updates from the manufacturing sector.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {newsItems.map((news, idx) => (
                    <motion.div
                        key={news.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: idx * 0.1 }}
                        className="group bg-white border border-gray-100 rounded-2xl p-8 hover:shadow-xl transition-all cursor-pointer relative overflow-hidden"
                    >
                        <div className="absolute top-0 left-0 w-1 h-full bg-blue-600 transform scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-top"></div>

                        <div className="flex items-center text-sm text-gray-400 mb-4">
                            <Calendar size={14} className="mr-2" />
                            {news.date}
                        </div>

                        <h3 className="text-2xl font-bold mb-4 text-gray-800 group-hover:text-blue-900 transition-colors">
                            {news.title}
                        </h3>
                        <p className="text-gray-600 mb-6 line-clamp-2">{news.summary}</p>

                        <Link to={`/news/${news.id}`} className="inline-flex items-center text-blue-600 font-bold group-hover:underline">
                            {t('common.readMore') || 'Read More'}
                            <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default News;
