import React from 'react';
import DigitalReform from '../components/DigitalReform';

const DigitalReformPage = () => {
    return (
        <div className="pt-16">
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
