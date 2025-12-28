import React from 'react';
import { motion } from 'framer-motion';

const Partners = () => {
    const partners = [
        { name: "Ministry of Finance", logo: new URL('../assets/partners/mof.jpg', import.meta.url).href },
        { name: "Civil Service Commission", logo: new URL('../assets/partners/fcsc.jpg', import.meta.url).href },
        { name: "Ministry of Innovation and Technology", logo: new URL('../assets/partners/mint.png', import.meta.url).href },
        { name: "Industrial Parks Development Corporation", logo: new URL('../assets/partners/ipdc.png', import.meta.url).href },
        { name: "Ethiopian Commodity Exchange (ECX)", logo: new URL('../assets/partners/ecx.png', import.meta.url).href }
    ];

    // Double the array for seamless infinite scroll
    const scrollingPartners = [...partners, ...partners];

    return (
        <section className="py-24 bg-white relative overflow-hidden">
            {/* Background Decorations - Matching NewsSlider */}
            <div className="absolute top-0 right-0 w-full h-full pointer-events-none">
                <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] bg-blue-50 rounded-full blur-[140px] opacity-70"></div>
                <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-50 rounded-full blur-[120px] opacity-70"></div>
            </div>

            {/* Technical Grid Pattern */}
            <div className="absolute inset-0 opacity-[0.6] pointer-events-none" style={{ backgroundImage: 'linear-gradient(#f1f5f9 1.5px, transparent 1.5px), linear-gradient(90deg, #f1f5f9 1.5px, transparent 1.5px)', backgroundSize: '60px 60px' }}></div>

            <div className="max-w-7xl mx-auto px-4 relative z-10">
                <div className="text-center mb-16">
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-3 block"
                    >
                        የተቆራኙ ተቋማት
                    </motion.span>
                    <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 transition-colors">አጋር ተቋማት</h2>
                    <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
                </div>

                {/* Infinite Scroll Wrapper */}
                <div className="relative mt-12 w-full overflow-hidden flex items-center group">
                    {/* Gradient Fades for Scroll */}
                    <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
                    <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

                    <motion.div
                        className="flex gap-12 py-10"
                        animate={{
                            x: ["0%", "-50%"],
                        }}
                        transition={{
                            x: {
                                repeat: Infinity,
                                repeatType: "loop",
                                duration: 25,
                                ease: "linear",
                            },
                        }}
                        style={{ width: "max-content" }}
                    >
                        {scrollingPartners.map((p, idx) => (
                            <motion.div
                                key={idx}
                                className="flex-shrink-0 group cursor-pointer"
                                whileHover={{ scale: 1.05 }}
                            >
                                <div className="bg-white/40 backdrop-blur-sm p-8 rounded-[2rem] border border-gray-100 shadow-[0_15px_40px_-15px_rgba(0,0,0,0.08)] group-hover:shadow-[0_20px_50px_-12px_rgba(30,58,138,0.15)] group-hover:border-blue-100 transition-all duration-500 w-48 h-48 flex flex-col items-center justify-center gap-4">
                                    <div className="h-20 flex items-center justify-center grayscale group-hover:grayscale-0 transition-all duration-500 transform group-hover:scale-110">
                                        <img
                                            src={p.logo}
                                            alt={p.name}
                                            className="max-h-full max-w-full object-contain"
                                        />
                                    </div>
                                    <p className="text-[10px] md:text-center font-bold text-gray-400 group-hover:text-blue-900 transition-colors line-clamp-2 uppercase tracking-tight">
                                        {p.name}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Partners;
