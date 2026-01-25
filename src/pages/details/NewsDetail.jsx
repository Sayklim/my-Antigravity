import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, User, Share2, ArrowRight, MessageSquare, Star, Send, ThumbsUp, CheckCircle, Copy } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useContent } from '../../context/ContentContext';
import { api } from '../../utils/api';

const NewsDetail = () => {
    const { t, i18n } = useTranslation();
    const { id } = useParams();
    const { news } = useContent();
    const [article, setArticle] = useState(null);
    const [loading, setLoading] = useState(true);
    const [commentData, setCommentData] = useState({ name: '', content: '' });
    const [rating, setRating] = useState(0);
    const [submitting, setSubmitting] = useState(false);
    const [showShareModal, setShowShareModal] = useState(false);
    const [copySuccess, setCopySuccess] = useState(false);

    const fetchArticleDetails = async () => {
        try {
            const data = await api.get(`/news/${id}`);
            setArticle(data);
            setLoading(false);
        } catch (error) {
            console.error('Failed to fetch article details:', error);
            // Fallback to basic data from context if API fails or while loading
            const found = news.find(n => n.id === parseInt(id));
            if (found) setArticle(found);
            setLoading(false);
        }
    };

    useEffect(() => {
        window.scrollTo(0, 0);
        fetchArticleDetails();
    }, [id, news]);

    const handleCommentSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            await api.post(`/news/${id}/comments`, commentData);
            setCommentData({ name: '', content: '' });
            fetchArticleDetails(); // Refresh comments
        } catch (error) {
            alert('Failed to post comment');
        } finally {
            setSubmitting(false);
        }
    };

    const handleRatingSubmit = async (val) => {
        try {
            await api.post(`/news/${id}/ratings`, { rating: val });
            setRating(val);
            fetchArticleDetails(); // Refresh avg rating
        } catch (error) {
            alert('Failed to submit rating');
        }
    };

    const copyToClipboard = () => {
        navigator.clipboard.writeText(window.location.href);
        setCopySuccess(true);
        setTimeout(() => setCopySuccess(false), 2000);
    };

    if (loading && !article) return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="w-12 h-12 border-4 border-blue-900/20 border-t-blue-900 rounded-full animate-spin" />
        </div>
    );

    if (!article) return <div className="p-20 text-center font-black text-2xl text-blue-950">Article Not Found</div>;

    const relatedNews = news.filter(n => n.id !== article.id).slice(0, 3);

    return (
        <div className="bg-white min-h-screen">
            {/* Header / Hero Area */}
            <div className="max-w-7xl mx-auto px-4 pt-32 pb-12">
                <Link to="/news" className="inline-flex items-center gap-2 text-slate-400 hover:text-blue-900 font-bold mb-10 transition-all hover:-translate-x-1">
                    <ArrowLeft size={20} />
                    {t('news.detail.back')}
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                    {/* Main Content */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="lg:col-span-8"
                    >
                        <div className="flex items-center gap-4 mb-6">
                            <span className="bg-blue-900 text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest">
                                {article.status || 'Update'}
                            </span>
                            <div className="flex items-center gap-2 text-slate-400 text-xs font-bold">
                                <Calendar size={14} />
                                {article.date}
                            </div>
                        </div>

                        <h1 className="text-4xl md:text-6xl font-black text-blue-950 mb-10 leading-[1.1] tracking-tight">
                            {article.title}
                        </h1>

                        <div className="flex flex-wrap items-center gap-8 mb-12 py-8 border-y border-slate-100">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-400">
                                    <User size={18} />
                                </div>
                                <div>
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Author</p>
                                    <p className="text-sm font-bold text-blue-950">MIDI Editorial</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-yellow-50 text-yellow-600 rounded-full flex items-center justify-center">
                                    <Star size={18} fill="currentColor" />
                                </div>
                                <div>
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Avg. Rating</p>
                                    <p className="text-sm font-bold text-blue-950">{article.avgRating?.toFixed(1) || '0.0'} / 5.0</p>
                                </div>
                            </div>

                            <button
                                onClick={() => setShowShareModal(true)}
                                className="ml-auto w-12 h-12 bg-slate-50 text-slate-600 rounded-2xl flex items-center justify-center hover:bg-blue-900 hover:text-white transition-all shadow-sm"
                            >
                                <Share2 size={20} />
                            </button>
                        </div>

                        {article.image && (
                            <div className="relative group mb-12">
                                <img
                                    src={api.getImageUrl(article.image)}
                                    alt={article.title}
                                    className="w-full h-[30rem] object-cover rounded-[3rem] shadow-2xl shadow-blue-950/20"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-blue-950/20 to-transparent rounded-[3rem] pointer-events-none" />
                            </div>
                        )}

                        <div className="prose prose-xl prose-slate max-w-none mb-20">
                            <p className="text-2xl font-bold text-slate-600 leading-relaxed mb-8 border-l-4 border-blue-900 pl-8 italic">
                                {article.summary}
                            </p>
                            <div className="text-slate-700 leading-loose whitespace-pre-wrap font-medium">
                                {article.content}
                            </div>
                        </div>

                        {/* Feedback & Ratings */}
                        <div className="bg-slate-50 rounded-[3rem] p-10 md:p-16 mb-20">
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-12">
                                <div>
                                    <h2 className="text-3xl font-black text-blue-950 mb-2">Article Feedback</h2>
                                    <p className="font-medium text-slate-500">How would you rate this update?</p>
                                </div>
                                <div className="flex gap-2">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <button
                                            key={star}
                                            type="button"
                                            onClick={() => handleRatingSubmit(star)}
                                            onMouseEnter={() => setRating(star)}
                                            className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${(rating || article.avgRating) >= star
                                                ? 'bg-yellow-400 text-white shadow-lg shadow-yellow-400/30'
                                                : 'bg-white text-slate-300'
                                                }`}
                                        >
                                            <Star size={24} fill={(rating || article.avgRating) >= star ? "currentColor" : "none"} />
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-12">
                                <h3 className="text-xl font-black text-blue-950 flex items-center gap-3">
                                    <MessageSquare className="text-blue-900" />
                                    Discussion ({article.comments?.length || 0})
                                </h3>

                                <form onSubmit={handleCommentSubmit} className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Full Name</label>
                                            <input
                                                type="text"
                                                required
                                                placeholder="John Doe"
                                                value={commentData.name}
                                                onChange={e => setCommentData({ ...commentData, name: e.target.value })}
                                                className="w-full bg-white border-2 border-transparent focus:border-blue-100 p-5 rounded-2xl font-bold text-blue-950 outline-none transition-all shadow-sm"
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Your Thoughts</label>
                                        <textarea
                                            rows="4"
                                            required
                                            placeholder="Write your comment here..."
                                            value={commentData.content}
                                            onChange={e => setCommentData({ ...commentData, content: e.target.value })}
                                            className="w-full bg-white border-2 border-transparent focus:border-blue-100 p-5 rounded-2xl font-bold text-blue-950 outline-none transition-all shadow-sm resize-none"
                                        />
                                    </div>
                                    <button
                                        type="submit"
                                        disabled={submitting}
                                        className="inline-flex items-center gap-3 px-10 py-5 bg-blue-900 text-white rounded-[1.5rem] font-black text-sm uppercase tracking-[0.2em] shadow-xl shadow-blue-900/20 hover:bg-blue-800 disabled:opacity-50 transition-all"
                                    >
                                        <Send size={20} />
                                        {submitting ? 'Posting...' : 'Post Comment'}
                                    </button>
                                </form>

                                <div className="space-y-8 pt-10 border-t border-slate-200">
                                    {article.comments?.map((c, i) => (
                                        <motion.div
                                            key={c.id}
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: i * 0.1 }}
                                            className="flex gap-6"
                                        >
                                            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-blue-900 font-black text-xl shadow-sm border border-slate-100 shrink-0 capitalize">
                                                {c.name.charAt(0)}
                                            </div>
                                            <div className="flex-grow">
                                                <div className="flex items-center gap-4 mb-2">
                                                    <h4 className="font-black text-blue-950 text-lg">{c.name}</h4>
                                                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">
                                                        {new Date(c.createdAt).toLocaleDateString()}
                                                    </span>
                                                </div>
                                                <p className="text-slate-600 font-medium leading-relaxed bg-white/50 p-6 rounded-[2rem] rounded-tl-none border border-slate-100 shadow-sm">
                                                    {c.content}
                                                </p>
                                            </div>
                                        </motion.div>
                                    ))}

                                    {(!article.comments || article.comments.length === 0) && (
                                        <div className="text-center py-10">
                                            <p className="text-slate-400 font-bold italic">No comments yet. Be the first to share your thoughts!</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Sidebar */}
                    <aside className="lg:col-span-4">
                        <div className="sticky top-32 space-y-10">
                            <div className="bg-slate-50 p-10 rounded-[3rem] border border-slate-100">
                                <h3 className="text-2xl font-black text-blue-950 mb-8 flex items-center gap-3">
                                    <ThumbsUp size={24} className="text-blue-900" />
                                    {t('news.detail.related')}
                                </h3>
                                <div className="space-y-8">
                                    {relatedNews.map((item) => (
                                        <Link key={item.id} to={`/news/${item.id}`} className="group block">
                                            <div className="flex gap-6 items-start">
                                                {item.image && (
                                                    <img
                                                        src={api.getImageUrl(item.image)}
                                                        alt={item.title}
                                                        className="w-20 h-20 object-cover rounded-2xl flex-shrink-0 shadow-lg group-hover:scale-105 transition-all duration-300"
                                                    />
                                                )}
                                                <div>
                                                    <h4 className="font-black text-blue-950 group-hover:text-blue-700 line-clamp-2 leading-snug transition-colors text-sm">
                                                        {item.title}
                                                    </h4>
                                                    <div className="flex items-center gap-2 mt-2 text-[10px] font-black text-slate-400 uppercase tracking-tighter">
                                                        <Calendar size={12} />
                                                        {item.date}
                                                    </div>
                                                </div>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                                <Link to="/news" className="mt-10 inline-flex items-center gap-2 text-blue-900 font-black text-xs uppercase tracking-[0.2em] group">
                                    {t('news.detail.view_all')}
                                    <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
                                </Link>
                            </div>

                            {/* Info Card */}
                            <div className="bg-blue-950 text-white p-10 rounded-[3rem] shadow-2xl shadow-blue-950/20 relative overflow-hidden">
                                <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-500 rounded-full blur-[80px] opacity-20" />
                                <h4 className="text-xl font-black mb-4 relative z-10">Need Assistance?</h4>
                                <p className="text-blue-100/70 text-sm font-medium mb-8 relative z-10">
                                    Contact our PR office for official statements and media inquiries.
                                </p>
                                <Link to="/contact">
                                    <button className="w-full py-4 bg-white text-blue-950 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-blue-50 transition-all">
                                        Contact PR Team
                                    </button>
                                </Link>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>

            {/* Share Modal */}
            <AnimatePresence>
                {showShareModal && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="bg-white rounded-[2.5rem] w-full max-w-md shadow-2xl p-10 relative"
                        >
                            <button onClick={() => setShowShareModal(false)} className="absolute top-8 right-8 p-3 hover:bg-slate-100 rounded-2xl transition-colors text-slate-400"><X size={24} /></button>

                            <h2 className="text-2xl font-black text-blue-950 mb-8">Share Article</h2>

                            <div className="space-y-6">
                                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between gap-4">
                                    <p className="text-xs font-black text-slate-400 truncate flex-grow px-2">{window.location.href}</p>
                                    <button
                                        onClick={copyToClipboard}
                                        className={`flex items-center gap-2 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${copySuccess ? 'bg-green-100 text-green-700' : 'bg-white text-blue-900 border border-blue-100 shadow-sm'}`}
                                    >
                                        {copySuccess ? <CheckCircle size={14} /> : <Copy size={14} />}
                                        {copySuccess ? 'Copied' : 'Copy'}
                                    </button>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <a
                                        href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`}
                                        target="_blank" rel="noreferrer"
                                        className="flex items-center justify-center p-4 bg-[#1877F2] text-white rounded-2xl hover:opacity-90 transition-all"
                                    >
                                        <span className="font-black text-xs uppercase tracking-widest">Facebook</span>
                                    </a>
                                    <a
                                        href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(article.title)}`}
                                        target="_blank" rel="noreferrer"
                                        className="flex items-center justify-center p-4 bg-slate-900 text-white rounded-2xl hover:opacity-90 transition-all"
                                    >
                                        <span className="font-black text-xs uppercase tracking-widest">Twitter / X</span>
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

// Simple X icon for modal
const X = ({ size }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 6 6 18M6 6l12 12" />
    </svg>
);

export default NewsDetail;
