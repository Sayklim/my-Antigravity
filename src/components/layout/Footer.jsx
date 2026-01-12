import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useContent } from '../../context/ContentContext';

const Footer = () => {
    const { t } = useTranslation();
    const { footerContent } = useContent();
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-gray-900 text-white py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div>
                        <div className="flex items-center gap-3 mb-4">
                            <img src="/Logo.png" alt="MIDI Logo" className="w-12 h-12 object-contain" />
                            <h3 className="text-xl font-bold">የአምራች ኢንዱስትሪ ልማት ኢንስቲትዩት</h3>
                        </div>
                        <p className="text-gray-400 text-sm">
                            {footerContent?.description || t('hero.subtitle')}
                        </p>
                    </div>

                    <div>
                        <h4 className="text-lg font-semibold mb-4">የወረቀት አልባ ስርዓት መተግበሪያዎች</h4>
                        <ul className="space-y-2 text-gray-400 text-sm">
                            <li><a href="https://visit.gdop.gov.et/midi" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors underline text-blue-400">የMIDI የወረቀት አልባ ስርዓት መተግበሪያ</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-lg font-semibold mb-4">{t('nav.contact')}</h4>
                        <p className="text-gray-400 text-sm">{footerContent?.address || "አዲስ አበባ፣ ኢትዮጵያ"}</p>
                        <p className="text-gray-400 text-sm">{footerContent?.email || "info@midi.gov.et"}</p>
                        <p className="text-gray-400 text-sm">{footerContent?.phone || "+251 11 123 4567"}</p>
                    </div>
                </div>
                <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500 text-sm">
                    &copy; {currentYear} {footerContent?.copyright || "የአምራች ኢንዱስትሪ ልማት ኢንስቲትዩት። መብቱ በህግ የተጠበቀ ነው።"}
                </div>
            </div>
        </footer>
    );
};

export default Footer;
