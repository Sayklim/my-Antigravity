import React from 'react';

const Partners = () => {
    const partners = [
        { name: "የኢንዱስትሪ ሚኒስቴር", color: "bg-blue-600" },
        { name: "የሲቪል ሰርቪስ ኮሚሽን", color: "bg-green-600" },
        { name: "የኢኖቬሽን እና ቴክኖሎጂ ሚኒስቴር", color: "bg-indigo-600" },
        { name: "የኢንዱስትሪ ፓርኮች ልማት ኮርፖሬሽን", color: "bg-orange-500" },
        { name: "የኢትዮጵያ ምርት ገበያ (ECX)", color: "bg-yellow-600" }
    ];

    return (
        <section className="py-12 bg-gray-50 border-t border-gray-200">
            <div className="max-w-7xl mx-auto px-4">
                <p className="text-center text-gray-500 text-sm font-semibold uppercase tracking-wider mb-8">Trusted by Global Partners</p>
                <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
                    {partners.map((p, idx) => (
                        <div key={idx} className="flex items-center space-x-2">
                            <div className={`w-8 h-8 rounded-full ${p.color}`}></div>
                            <span className="font-bold text-xl text-gray-700">{p.name}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Partners;
