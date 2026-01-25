import { motion } from 'framer-motion';
import { Cpu } from 'lucide-react';

const DigitalReformPage = () => {
    return (
        <div className="bg-white min-h-screen">
            {/* Digital Reform Hero Section */}
            <div className="relative h-[400px] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop"
                        alt="Digital Reform"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-blue-950/85 backdrop-blur-sm"></div>
                </div>

                {/* Technical Grid Pattern Overlay */}
                <div className="absolute inset-0 opacity-[0.1] z-10" style={{ backgroundImage: 'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)', backgroundSize: '50px 50px' }}></div>

                <div className="relative z-20 text-center px-4">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="mb-6 inline-flex p-4 bg-white/10 rounded-[2rem] backdrop-blur-md border border-white/20 text-white"
                    >
                        <Cpu size={40} />
                    </motion.div>
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-blue-400 font-bold tracking-[0.3em] uppercase text-sm mb-4 block"
                    >
                        ኢንዱስትሪ 4.0 እና ዲጂታል ትራንስፎርሜሽን
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-6xl font-black text-white"
                    >
                        ዲጂታል ሪፎርም
                    </motion.h1>
                </div>
            </div>

            <DigitalReform />
            <div className="bg-gray-50 py-20 px-4">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h3 className="text-3xl font-bold text-gray-900 mb-6">የወደፊት ዕቅዳችን</h3>
                            <p className="text-gray-600 leading-relaxed mb-6">
                                የኢንዱስትሪ 4.0 ቴክኖሎጂዎችን በመተግበር እና አርቲፊሻል ኢንተለጀንስን (AI) በማቀናጀት
                                አምራች ድርጅቶችን ይበልጥ ውጤታማ ለማድረግ እንሰራለን። ይህ ሽግግር በሀገራችን ያለውን
                                የአምራች ዘርፍ በአለም አቀፍ ደረጃ ተወዳዳሪ ያደርገዋል።
                            </p>
                            <ul className="space-y-4">
                                <li className="flex items-start gap-3">
                                    <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 mt-1 flex-shrink-0">✓</div>
                                    <span className="text-gray-700 font-medium">አውቶሜሽን እና ሮቦቲክስ ትግበራ</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 mt-1 flex-shrink-0">✓</div>
                                    <span className="text-gray-700 font-medium">የዳታ ማዕከል ግንባታ</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 mt-1 flex-shrink-0">✓</div>
                                    <span className="text-gray-700 font-medium">የዲጂታል ክህሎት ስልጠናዎች</span>
                                </li>
                            </ul>
                        </div>
                        <div className="rounded-2xl overflow-hidden shadow-2xl">
                            <img
                                src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop"
                                alt="Digital Transformation"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DigitalReformPage;
