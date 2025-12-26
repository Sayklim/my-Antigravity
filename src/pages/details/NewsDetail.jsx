import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, User, Share2, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useContent } from '../../context/ContentContext';

const NewsDetail = () => {
    const { id } = useParams();
    const { news } = useContent();
    const [article, setArticle] = useState(null);

    useEffect(() => {
        window.scrollTo(0, 0);
        const found = news.find(n => n.id === parseInt(id));
        setArticle(found);
    }, [id, news]);

    if (!article) return <div className="p-10 text-center">Loading...</div>;

    const relatedNews = news.filter(n => n.id !== article.id).slice(0, 4);

    return (
        <div className="max-w-7xl mx-auto px-4 py-12">
            <Link to="/news" className="inline-flex items-center text-gray-500 hover:text-blue-900 mb-8 transition-colors">
                <ArrowLeft size={20} className="mr-2" />
                Back to News
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                {/* Main Content */}
                <motion.article
                    className="lg:col-span-8"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">News Update</span>
                    <h1 className="text-3xl md:text-5xl font-bold mt-4 mb-6 text-gray-900 leading-tight">
                        {article.title}
                    </h1>

                    <div className="flex items-center space-x-6 text-gray-500 mb-8 border-b border-gray-100 pb-8">
                        <div className="flex items-center">
                            <Calendar size={18} className="mr-2" />
                            {article.date}
                        </div>
                        <div className="flex items-center">
                            <User size={18} className="mr-2" />
                            Admin
                        </div>
                        <button className="ml-auto flex items-center text-blue-600 hover:text-blue-800">
                            <Share2 size={18} className="mr-2" />
                            Share
                        </button>
                    </div>

                    {article.image && (
                        <img src={article.image} alt={article.title} className="w-full h-96 object-cover rounded-2xl mb-10 shadow-lg" />
                    )}

                    <div className="prose prose-lg text-gray-700 max-w-none">
                        <p className="lead text-xl text-gray-600 mb-6 font-medium">{article.summary}</p>
                        <p>
                            የኢትዮጵያ የማኑፋክቸሪንግ ኢንዱስትሪ ዘርፍ እያደገ መምጣቱን ተከትሎ፣ መንግስት ለዘርፉ ልዩ ትኩረት በመስጠት የተለያዩ የፖሊሲ ማሻሻያዎችን እያደረገ ይገኛል። ይህም የውጭ ምንዛሪ ክምችትን ከማሳደግ ባሻገር ለዜጎች የስራ እድል በመፍጠር ረገድ ትልቅ አስተዋፅኦ አለው።
                        </p>
                        <p>
                            በቅርቡ የተደረጉ ጥናቶች እንደሚያመለክቱት፣ የሀገር ውስጥ ምርቶች ጥራት እየተሻሻለ መምጣቱ በዓለም አቀፍ ገበያ ተወዳዳሪ እንዲሆኑ አስችሏቸዋል። በተለይም በጨርቃጨርቅ እና በቆዳ ውጤቶች ላይ የሚታየው እድገት አበረታች ነው።
                        </p>
                        <h3>ቀጣይ አቅጣጫዎች</h3>
                        <ul className="list-disc pl-5 space-y-2">
                            <li>የምርት ጥራትን ማረጋገጥ</li>
                            <li>የቴክኖሎጂ ሽግግርን ማፋጠን</li>
                            <li>የሰው ኃይል አቅምን መገንባት</li>
                            <li>የገበያ ትስስርን መፍጠር</li>
                        </ul>
                    </div>
                </motion.article>

                {/* Sidebar - Related News */}
                <div className="lg:col-span-4 space-y-8">
                    <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 sticky top-24">
                        <h3 className="text-xl font-bold text-gray-900 mb-6">Related News</h3>
                        <div className="space-y-6">
                            {relatedNews.map((item) => (
                                <Link key={item.id} to={`/news/${item.id}`} className="group block">
                                    <div className="flex gap-4">
                                        {item.image && (
                                            <img src={item.image} alt={item.title} className="w-20 h-20 object-cover rounded-lg flex-shrink-0" />
                                        )}
                                        <div>
                                            <h4 className="font-semibold text-gray-900 group-hover:text-blue-600 line-clamp-2 leading-snug transition-colors">
                                                {item.title}
                                            </h4>
                                            <span className="text-xs text-gray-500 mt-2 block">{item.date}</span>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                        <Link to="/news" className="mt-8 inline-flex items-center text-blue-600 font-medium hover:underline">
                            View All News <ArrowRight size={16} className="ml-1" />
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NewsDetail;
