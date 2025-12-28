import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const scenarios = [
    {
        title: "የቴክኒክ የማማከር አገልግሎት",
        description: "የአምራች ኢንዱስትሪዎችን የማምረት አቅም ለማሳደግ እና የቴክኖሎጂ ሽግግርን ለማቀላጠፍ የምንሰጠው የባለሙያ ድጋፍ።",
        impact: "20% የምርት ብክነት ቅናሽ",
        image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=2070&auto=format&fit=crop"
    },
    {
        title: "የላቦራቶሪ ምርመራ እና ለይቶ ማወቅ",
        description: "የምርቶችን ጥራት በአለም አቀፍ ደረጃ በመፈተሽ እና ደረጃውን የጠበቀ መሆኑን በማረጋገጥ የኤክስፖርት ብቃትን እናሳድጋለን።",
        impact: "ዓለም አቀፍ የጥራት ዕውቅና",
        image: "https://images.unsplash.com/photo-1581093196277-9f608109ca46?q=80&w=2070&auto=format&fit=crop"
    },
    {
        title: "የኢንዱስትሪ ክህሎት እና አቅም ግንባታ",
        description: "በዘርፉ ያለውን የክህሎት ክፍተት ለመሙላት ተግባር ተኮር ስልጠናዎችን በመስጠት ብቁ የሰው ኃይል እናመርታለን።",
        impact: "5,000+ የሰለጠኑ ባለሙያዎች",
        image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=2069&auto=format&fit=crop"
    },
    {
        title: "የኢንቨስትመንት ድጋፍ እና ማቆያ",
        description: "አዳዲስ ኢንቨስተሮች ወደ ተግባር እንዲገቡ እና የነባር አምራቾች ተግዳሮቶች እንዲፈቱ አስፈላጊውን የመረጃ እና የቴክኒክ ድጋፍ መስጠት።",
        impact: "ፈጣን የኢንቨስትመንት ሽግግር",
        image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=2070&auto=format&fit=crop"
    }
];

const ImpactScenarios = () => {
    return (
        <section className="bg-white py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl lg:mx-0">
                    <motion.p
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                        className="text-base font-semibold leading-7 text-blue-900"
                    >
                        ተጨባጭ ውጤቶች
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="mt-2 text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl"
                    >
                        አገልግሎቶቻችን በተግባር
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="mt-6 text-lg leading-8 text-gray-600"
                    >
                        የአምራች ኢንዱስትሪ ልማት ኢንስቲትዩት (የአምራች ኢንዱስትሪ ልማት ኢንስቲትዩት) በዘርፉ የሚያከናውናቸው ተግባራት በሀገር ኢኮኖሚ ላይ ተጨባጭ ለውጥ እያመጡ ይገኛሉ።
                    </motion.p>
                </div>

                <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-12 gap-y-16 lg:mx-0 lg:max-w-none lg:grid-cols-2 lg:items-start lg:gap-y-24">
                    {scenarios.map((item, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7, delay: idx * 0.1 }}
                            className="flex flex-col gap-8 lg:flex-row lg:items-center"
                        >
                            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-gray-100 lg:max-w-xs xl:max-w-sm shrink-0 shadow-xl group">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-3xl" />
                            </div>
                            <div className="flex flex-col">
                                <div className="flex items-center gap-x-2 text-sm text-blue-900 font-bold mb-3 uppercase tracking-wider">
                                    <span className="w-8 h-px bg-blue-900" />
                                    {item.impact}
                                </div>
                                <h3 className="text-2xl font-bold leading-8 tracking-tight text-gray-900 group-hover:text-blue-900 transition-colors">
                                    {item.title}
                                </h3>
                                <p className="mt-4 text-base leading-7 text-gray-600">
                                    {item.description}
                                </p>
                                <div className="mt-6">
                                    <Link
                                        to="/sectors"
                                        className="inline-flex items-center gap-2 text-sm font-semibold text-blue-900 hover:text-blue-700 transition-colors cursor-pointer"
                                    >
                                        ዝርዝር መረጃ <ArrowUpRight size={16} />
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Final Call to Action */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="mt-32 rounded-[3.5rem] bg-blue-950 py-16 px-6 sm:py-24 lg:px-24 relative overflow-hidden group shadow-2xl"
                >
                    <div className="absolute inset-0 opacity-30 pointer-events-none">
                        <img
                            src="https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&q=60&w=1200"
                            alt="Industrial Texture"
                            className="w-full h-full object-cover grayscale transition-transform duration-1000 group-hover:scale-105"
                            loading="lazy"
                        />
                    </div>
                    <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-12">
                        <div className="max-w-2xl">
                            <h3 className="text-3xl font-bold tracking-tight text-white sm:text-5xl leading-tight">
                                የሀገራችንን ኢንዱስትሪ አብረን እናዘምን
                            </h3>
                            <p className="mt-6 text-xl leading-relaxed text-blue-100 font-medium">
                                ለአምራች ድርጅቶች የምንሰጠው ድጋፍ ለሀገር ኢኮኖሚ የጀርባ አጥንት ነው። አሁኑኑ ተባባሪ በመሆን የኢንዱስትሪ ሽግግሩን ይቀላቀሉ።
                            </p>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-6 shrink-0">
                            <Link
                                to="/contact"
                                className="rounded-2xl bg-white px-10 py-5 text-base font-bold text-blue-900 shadow-xl hover:bg-blue-50 transition-all active:scale-95 text-center"
                            >
                                አገልግሎታችንን ይጠይቁ
                            </Link>
                            <Link
                                to="/contact"
                                className="rounded-2xl border-2 border-white/40 px-10 py-5 text-base font-bold text-white hover:bg-white/10 transition-all backdrop-blur-sm active:scale-95 text-center"
                            >
                                ያግኙን
                            </Link>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default ImpactScenarios;
