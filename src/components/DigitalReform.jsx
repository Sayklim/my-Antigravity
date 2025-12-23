import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Server, ShieldCheck, Wifi } from 'lucide-react';

const DigitalReform = () => {
    return (
        <section className="py-20 bg-blue-900 text-white relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-800/30 transform skew-x-12"></div>
            <div className="absolute bottom-0 left-0 w-1/4 h-full bg-indigo-900/30 transform -skew-x-12"></div>

            <div className="max-w-7xl mx-auto px-4 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <motion.span
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            className="text-blue-300 text-sm font-bold uppercase tracking-widest"
                        >
                            Digital Transformation
                        </motion.span>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            className="text-4xl font-bold mt-2 mb-6"
                        >
                            Modernizing Manufacturing through Digital Reform
                        </motion.h2>
                        <p className="text-blue-100 text-lg leading-relaxed mb-8">
                            MIDI is spearheading the digitization of the industrial sector. Our "Smart Industry" initiative aims to integrate IoT, Cloud Computing, and Big Data to optimize production processes and enhance competitiveness.
                        </p>
                        <div className="grid grid-cols-2 gap-6">
                            <div className="flex items-center space-x-3">
                                <Cpu className="text-blue-400" />
                                <span className="font-medium">IoT Integration</span>
                            </div>
                            <div className="flex items-center space-x-3">
                                <Server className="text-blue-400" />
                                <span className="font-medium">Cloud Infrastructure</span>
                            </div>
                            <div className="flex items-center space-x-3">
                                <ShieldCheck className="text-blue-400" />
                                <span className="font-medium">Cyber Security</span>
                            </div>
                            <div className="flex items-center space-x-3">
                                <Wifi className="text-blue-400" />
                                <span className="font-medium">High-speed Connectivity</span>
                            </div>
                        </div>
                    </div>

                    <div className="relative">
                        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl p-1 shadow-2xl transform rotate-3 hover:rotate-0 transition-all duration-500">
                            <div className="bg-gray-900 rounded-xl overflow-hidden h-80 flex items-center justify-center relative">
                                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')] opacity-20"></div>
                                <div className="text-center">
                                    <div className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 mb-2">90%</div>
                                    <p className="text-blue-200">Process Digitization Goal</p>
                                    <p className="text-sm text-gray-500 mt-8 font-mono">Target: 2030</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default DigitalReform;
