import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useContent } from '../context/ContentContext';
import { api } from '../utils/api';

const ImpactScenarios = () => {
    const { impactScenarios, homeContent } = useContent();

    if (!homeContent) return null;

    const data = impactScenarios || [];
    return (
        <section className="bg-white py-12 sm:py-16">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl lg:mx-0">
                    <motion.p
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                        className="text-base font-semibold leading-7 text-blue-900 uppercase tracking-widest"
                    >
                        ተጨባጭ ውጤቶች
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="mt-2 text-4xl font-black tracking-tight text-gray-900 sm:text-5xl uppercase"
                    >
                        {homeContent.settings?.impactTitle || "አገልግሎቶች እና ክንውኖች"}
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="mt-6 text-lg leading-8 text-gray-600 font-medium"
                    >
                        የአምራች ኢንዱስትሪ ልማት ኢንስቲትዩት (የአምራች ኢንዱስትሪ ልማት ኢንስቲትዩት) በዘርፉ የሚያከናውናቸው ተግባራት በሀገር ኢኮኖሚ ላይ ተጨባጭ ለውጥ እያመጡ ይገኛሉ።
                    </motion.p>
                </div>

                <div className="mx-auto mt-10 grid max-w-2xl grid-cols-1 gap-x-12 gap-y-10 lg:mx-0 lg:max-w-none lg:grid-cols-2 lg:items-start lg:gap-y-16">
                    {data.map((item, idx) => {
                        let images = [];
                        try {
                            images = typeof item.images === 'string' ? JSON.parse(item.images) : (item.images || []);
                        } catch (e) {
                            console.error("Failed to parse images", e);
                        }
                        const displayImage = images[0] || '';

                        return (
                            <motion.div
                                key={item.id || idx}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.7, delay: idx * 0.1 }}
                                className="flex flex-col sm:flex-row gap-6 sm:gap-8 items-start sm:items-center p-5 sm:p-6 rounded-[2.5rem] hover:bg-slate-50 transition-all border border-transparent hover:border-slate-100 shadow-sm hover:shadow-md"
                            >
                                <div className="relative w-full sm:w-60 aspect-video sm:aspect-square sm:h-60 overflow-hidden rounded-[2rem] bg-gray-100 shrink-0 shadow-lg group">
                                    <img
                                        src={api.getImageUrl(displayImage)}
                                        alt={item.title}
                                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 ring-1 ring-inset ring-black/5 rounded-[2rem]" />
                                </div>
                                <div className="flex flex-col justify-center">
                                    <h4 className="text-lg md:text-xl font-black text-blue-950 mb-3 leading-tight group-hover:text-blue-700 transition-colors uppercase tracking-tight">
                                        {item.title}
                                    </h4>
                                    <h3 className="text-sm md:text-base leading-relaxed text-gray-600 font-medium italic border-l-2 border-blue-100 pl-4 py-1">
                                        {item.summary || item.content?.substring(0, 150)}
                                    </h3>
                                    <div className="mt-5">
                                        <Link
                                            to={`/impact/${item.id}`}
                                            className="inline-flex items-center gap-2 text-[10px] font-black text-blue-900 hover:text-blue-700 transition-all cursor-pointer uppercase tracking-widest hover:gap-3"
                                        >
                                            ተጨማሪ መረጃ <ArrowUpRight size={14} />
                                        </Link>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Final Call to Action */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="mt-16 rounded-[2.5rem] bg-blue-950 py-10 px-6 sm:py-16 lg:px-16 relative overflow-hidden group shadow-2xl"
                >
                    <div className="absolute inset-0 opacity-30 pointer-events-none">
                        <img
                            src={api.getImageUrl(homeContent.settings?.finalCta?.image || "https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&q=60&w=1200")}
                            alt="Industrial Texture"
                            className="w-full h-full object-cover grayscale transition-transform duration-1000 group-hover:scale-105"
                            loading="lazy"
                        />
                    </div>
                    <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-12">
                        <div className="max-w-2xl">
                            <h3 className="text-2xl font-bold tracking-tight text-white sm:text-4xl leading-tight">
                                {homeContent.settings?.finalCta?.title || "የሀገራችንን ኢንዱስትሪ አብረን እናዘምን"}
                            </h3>
                            <p className="mt-6 text-lg leading-relaxed text-blue-100 font-medium">
                                {homeContent.settings?.finalCta?.description || "ለአምራች ድርጅቶች የምንሰጠው ድጋፍ ለሀገር ኢኮኖሚ የጀርባ አጥንት ነው። አሁኑኑ ተባባሪ በመሆን የኢንዱስትሪ ሽግግሩን ይቀላቀሉ።"}
                            </p>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-6 shrink-0">
                            <Link
                                to="/contact"
                                className="rounded-xl bg-white px-8 py-4 text-base font-bold text-blue-900 shadow-xl hover:bg-blue-50 transition-all active:scale-95 text-center"
                            >
                                {homeContent.settings?.finalCta?.primaryBtn || "አገልግሎታችንን ይጠይቁ"}
                            </Link>
                            <Link
                                to="/contact"
                                className="rounded-xl border-2 border-white/40 px-8 py-4 text-base font-bold text-white hover:bg-white/10 transition-all backdrop-blur-sm active:scale-95 text-center"
                            >
                                {homeContent.settings?.finalCta?.secondaryBtn || "ያግኙን"}
                            </Link>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default ImpactScenarios;
