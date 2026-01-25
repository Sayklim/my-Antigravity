import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Server, ShieldCheck, Wifi, Binary, Zap, Globe, Database } from 'lucide-react';
import { useContent } from '../context/ContentContext';

const DigitalReform = () => {
    const { homeContent } = useContent();

    if (!homeContent || !homeContent.digital) return null;

    const data = homeContent.digital;

    const iconMap = { Cpu, Server, ShieldCheck, Wifi, Binary, Zap, Globe, Database };
    const features = data.features || [
        { icon: 'Cpu', text: 'አይኦቲ (IoT) ትስስር', desc: 'የማሽኖች እና የመረጃ ትስስር' },
        { icon: 'Server', text: 'የክላውድ መሰረተ ልማት', desc: 'ደህንነቱ የተጠበቀ የመረጃ ማከማቻ' },
        { icon: 'ShieldCheck', text: 'የሳይበር ደህንነት', desc: 'የዲጂታል ንብረት ጥበቃ' },
        { icon: 'Wifi', text: 'ስማርት ፋብሪካ', desc: 'በኔትውርክ የተገናኘ የማኑፋክቸሪንግ ስርዓት' }
    ];

    return (
        <section className="py-16 bg-blue-950 text-white relative overflow-hidden">
            {/* Technical Grid Pattern Overlay */}
            <div className="absolute inset-0 opacity-[0.07] pointer-events-none" style={{ backgroundImage: 'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)', backgroundSize: '60px 60px' }}></div>

            {/* Dynamic Background Elements - High cost on mobile, hide or simplify */}
            <div className="absolute top-0 right-0 w-[400px] md:w-[800px] h-[400px] md:h-[800px] bg-blue-600/10 rounded-full blur-[80px] md:blur-[150px] -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-indigo-600/10 rounded-full blur-[60px] md:blur-[120px] translate-y-1/2 -translate-x-1/2"></div>

            <div className="max-w-7xl mx-auto px-4 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    <div className="lg:col-span-7">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-400 text-xs font-black tracking-[0.3em] uppercase mb-6">
                                <Binary size={14} />
                                ዲጂታል ትራንስፎርሜሽን
                            </span>
                            <h2 className="text-4xl md:text-5xl font-black mb-6 leading-[1.15]">
                                {data.title?.split(' የአምራች ዘርፉን ').map((part, i) => (
                                    <React.Fragment key={i}>
                                        {i === 1 ? <><span className="text-blue-500">የአምራች ዘርፉን</span> {part}</> : part}
                                    </React.Fragment>
                                ))}
                                {!data.title && "ዲጂታል ትራንስፎርሜሽን"}
                            </h2>
                            <p className="text-blue-100/70 text-lg leading-relaxed mb-8 font-medium">
                                {data.subtitle}
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {features.map((item, idx) => {
                                    const IconComponent = iconMap[item.icon] || Cpu;
                                    return (
                                        <motion.div
                                            key={idx}
                                            initial={{ opacity: 0, y: 10 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            transition={{ delay: idx * 0.1 }}
                                            viewport={{ once: true }}
                                            className="flex items-start gap-4 p-5 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all group"
                                        >
                                            <div className="p-3 rounded-xl bg-blue-600/20 text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-all">
                                                <IconComponent size={24} />
                                            </div>
                                            <div>
                                                <h4 className="font-black text-white">{item.text}</h4>
                                                <p className="text-sm text-blue-200/50 font-bold">{item.desc}</p>
                                            </div>
                                        </motion.div>
                                    );
                                })}
                            </div>
                        </motion.div>
                    </div>

                    <div className="lg:col-span-5 relative">
                        {/* High-Tech Dashboard Visual */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, rotate: 5 }}
                            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1 }}
                            className="relative z-10"
                        >
                            <div className="absolute -inset-4 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-[3rem] blur-xl md:blur-2xl opacity-10 md:opacity-20"></div>
                            <div className="bg-blue-900/40 backdrop-blur-xl md:backdrop-blur-3xl border border-white/20 rounded-[2.5rem] p-6 md:p-8 overflow-hidden relative shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)]">
                                {/* Decorative tech lines */}
                                <div className="absolute top-0 right-0 p-10 opacity-10">
                                    <Database size={200} />
                                </div>

                                <div className="relative z-10 text-center">
                                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/20 border border-blue-400/40 text-blue-300 text-[10px] font-black tracking-widest uppercase mb-8">
                                        <Zap size={14} className="animate-pulse" />
                                        {data.stats?.target}
                                    </div>

                                    <div className="flex justify-center mb-8">
                                        <div className="relative">
                                            <svg className="w-48 h-48 transform -rotate-90">
                                                <circle cx="96" cy="96" r="88" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-white/10" />
                                                <motion.circle
                                                    cx="96" cy="96" r="88" stroke="currentColor" strokeWidth="12" fill="transparent"
                                                    className="text-blue-500"
                                                    strokeDasharray="552.92"
                                                    initial={{ strokeDashoffset: 552.92 }}
                                                    whileInView={{ strokeDashoffset: 552.92 * (1 - (parseFloat(data.stats?.value) || 0) / 100) }}
                                                    transition={{ duration: 2, delay: 0.5 }}
                                                />
                                            </svg>
                                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                                <span className="text-6xl font-black text-white">{data.stats?.value || '0%'}</span>
                                                <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest mt-1">{data.stats?.label}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <p className="text-xl font-black text-blue-100 mb-2">{data.stats?.goalTitle || "ዲጂታላይዜሽን ግብ"}</p>
                                    <p className="text-sm text-blue-200/60 font-medium px-4">{data.stats?.goalDesc || "በ2030 ሙሉ በሙሉ ዲጂታላይዝድ የሆነ የማምረቻ ስርዓት ለመገንባት በከፍተኛ ፍጥነት እየሰራን ነው።"}</p>

                                    <div className="mt-10 pt-8 border-t border-white/10 flex justify-around">
                                        <div className="text-center">
                                            <span className="text-xs font-black text-white/40 uppercase block mb-1">ሁኔታ (Status)</span>
                                            <span className="text-green-400 font-black text-sm flex items-center gap-1">
                                                <Globe size={12} /> በስራ ላይ (Live)
                                            </span>
                                        </div>
                                        <div className="text-center">
                                            <span className="text-xs font-black text-white/40 uppercase block mb-1">የስራ ሰዓት (Uptime)</span>
                                            <span className="text-blue-400 font-black text-sm">99.9%</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Floating Tech Elements - Hide on small screens for performance */}
                        <motion.div animate={{ y: [0, -20, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} className="absolute -top-10 -right-10 z-20 hidden md:block">
                            <div className="p-4 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl">
                                <Zap size={32} className="text-blue-400" />
                            </div>
                        </motion.div>
                        <motion.div animate={{ y: [0, 20, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }} className="absolute -bottom-10 -left-10 z-20 hidden md:block">
                            <div className="p-4 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full shadow-2xl">
                                <Binary size={24} className="text-indigo-400" />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default DigitalReform;
