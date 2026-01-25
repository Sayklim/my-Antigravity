import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Star, MessageSquare, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { api } from '../utils/api';

import { useContent } from '../context/ContentContext';

export default function Newsletter() {
    const { t } = useTranslation();
    const { homeContent } = useContent();
    const [rating, setRating] = useState(0);
    const [hover, setHover] = useState(0);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [showTextFeedback, setShowTextFeedback] = useState(false);
    const [feedbackText, setFeedbackText] = useState("");
    const [email, setEmail] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [feedbackMsg, setFeedbackMsg] = useState("");

    const handleRating = (value) => {
        setRating(value);
    };

    const handleSubmit = async () => {
        if (rating === 0 && feedbackText.trim() === "") return;
        setIsSubmitting(true);
        try {
            await api.post('/interactions/feedback', { rating, comment: feedbackText });
            setIsSubmitted(true);
            setFeedbackMsg("አስተያየትዎ ተልኳል!");
        } catch (error) {
            console.error(error);
            setFeedbackMsg("አስተያየትዎን ለመላክ አልተሳካም።");
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleSubscribe = async (e) => {
        e.preventDefault();
        if (!email) return;
        try {
            await api.post('/interactions/subscribe', { email });
            alert("ተመዝግበዋል!");
            setEmail("");
        } catch (error) {
            alert("ምዝገባ አልተሳካም። እንደገና ይሞክሩ።");
        }
    };

    return (
        <div className="relative isolate overflow-hidden bg-gray-900 py-12 sm:py-16 lg:py-20">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-2">
                    <div className="max-w-xl lg:max-w-lg">
                        <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">{homeContent?.newsletter?.title || "ለዜና መጽሔታችን ይመዝገቡ"}</h2>
                        <p className="mt-4 text-base sm:text-lg text-gray-300">
                            {homeContent?.newsletter?.description || "ወቅታዊ መረጃዎችን፣ የኢንዱስትሪ ዘገባዎችን እና አዳዲስ ማስታወቂያዎችን በቀጥታ በኢሜይልዎ ያግኙ።"}
                        </p>
                        <form onSubmit={handleSubscribe} className="mt-6 flex max-w-md gap-x-4">
                            <label htmlFor="email-address" className="sr-only">
                                የኢሜይል አድራሻ
                            </label>
                            <input
                                id="email-address"
                                name="email"
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="ኢሜይልዎን ያስገቡ"
                                autoComplete="email"
                                className="min-w-0 flex-auto rounded-md bg-white/5 px-3.5 py-2 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
                            />
                            <button
                                type="submit"
                                className="flex-none rounded-md bg-indigo-500 px-3.5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
                            >
                                ይመዝገቡ
                            </button>
                        </form>
                    </div>

                    <div className="bg-white/5 p-6 rounded-3xl border border-white/10 ring-1 ring-white/10">
                        <h4 className="text-lg font-bold text-white mb-4">{homeContent?.feedback?.title || "የድረ-ገጽ ግብረ-መልስ"}</h4>
                        {!isSubmitted ? (
                            <div className="space-y-4">
                                <div className="flex items-center gap-2">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <button
                                            key={star}
                                            onMouseEnter={() => setHover(star)}
                                            onMouseLeave={() => setHover(0)}
                                            onClick={() => handleRating(star)}
                                            className="transition-all hover:scale-125 focus:outline-none"
                                        >
                                            <Star
                                                size={24}
                                                className={`transition-colors duration-200 ${star <= (hover || rating)
                                                    ? "text-yellow-400 fill-yellow-400"
                                                    : "text-gray-600"
                                                    }`}
                                            />
                                        </button>
                                    ))}
                                    <span className="text-gray-400 text-lg ml-4 font-bold">
                                        {rating > 0 ? `${rating}/5` : "(4.8/5)"}
                                    </span>
                                </div>

                                <AnimatePresence>
                                    {(showTextFeedback || rating > 0) && (
                                        <motion.div
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: 'auto' }}
                                            exit={{ opacity: 0, height: 0 }}
                                            className="overflow-hidden space-y-4"
                                        >
                                            <textarea
                                                value={feedbackText}
                                                onChange={(e) => setFeedbackText(e.target.value)}
                                                placeholder="ተጨማሪ አስተያየት ካለዎት እዚህ ይጻፉ..."
                                                className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all resize-none text-sm"
                                                rows="3"
                                            />
                                            <button
                                                onClick={handleSubmit}
                                                disabled={isSubmitting}
                                                className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-3 transition-all active:scale-95 shadow-xl shadow-indigo-500/20 disabled:opacity-50 text-sm"
                                            >
                                                {isSubmitting ? 'እየተላከ ነው...' : 'ላክ'} <Send size={16} />
                                            </button>
                                        </motion.div>
                                    )}
                                </AnimatePresence>

                                {!showTextFeedback && rating === 0 && (
                                    <div className="space-y-4">
                                        <p className="text-gray-400 leading-relaxed text-sm">
                                            የእርስዎ አስተያየት ድረ-ገጻችንን ይበልጥ ለማሻሻል ይረዳናል። ለማምረት ኮከብ ይምረጡ።
                                        </p>
                                        <button
                                            onClick={() => setShowTextFeedback(true)}
                                            className="flex items-center gap-2 text-indigo-400 hover:text-indigo-300 font-bold transition-colors text-sm"
                                        >
                                            አስተያየት ይስጡ <MessageSquare size={16} />
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="bg-indigo-500/10 p-6 rounded-2xl border border-indigo-500/20 text-center"
                            >
                                <div className="inline-flex items-center justify-center w-12 h-12 bg-indigo-600/30 rounded-full mb-4">
                                    <Star size={24} className="fill-indigo-400 text-indigo-400" />
                                </div>
                                <h5 className="text-indigo-400 text-xl font-bold mb-2">{feedbackMsg || 'እናመሰግናለን!'}</h5>
                                <p className="text-gray-400 leading-relaxed text-sm">ግብረ-መልስዎ በተሳካ ሁኔታ ደርሶናል።</p>
                                <button
                                    onClick={() => {
                                        setIsSubmitted(false);
                                        setRating(0);
                                        setFeedbackText("");
                                        setShowTextFeedback(false);
                                    }}
                                    className="mt-4 text-sm text-indigo-400 hover:underline"
                                >
                                    እንደገና አስተያየት ይስጡ
                                </button>
                            </motion.div>
                        )}
                    </div>
                </div>
            </div>
            <div aria-hidden="true" className="absolute top-0 left-1/2 -z-10 -translate-x-1/2 blur-3xl xl:-top-6">
                <div
                    style={{
                        clipPath:
                            'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
                    }}
                    className="aspect-1155/678 w-288.75 bg-linear-to-tr from-[#ff80b5] to-[#9089fc] opacity-15"
                />
            </div>
        </div>
    );
}
