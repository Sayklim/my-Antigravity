import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useContent } from '../../context/ContentContext';

const Footer = () => {
    const { t, i18n } = useTranslation();
    const { footerContent } = useContent();
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-gray-900 text-white py-4 md:py-6">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <img src="/logo.png" alt="MIDI Logo" className="w-10 h-10 object-contain" />
                            <h3 className="text-lg font-bold">የአምራች ኢንዱስትሪ ልማት ኢንስቲትዩት</h3>
                        </div>
                        <p className="text-gray-400 text-xs leading-relaxed">
                            {footerContent?.description || t('hero.subtitle')}
                        </p>
                    </div>

                    <div>
                        <h4 className="text-base font-semibold mb-2">
                            {i18n.language === 'am' ? 'የወረቀት አልባ ስርዓት ሊንኮች' : 'Paperless System Links'}
                        </h4>
                        <ul className="space-y-1 text-gray-400 text-xs">
                            {footerContent?.paperlessLinks && footerContent.paperlessLinks.length > 0 ? (
                                footerContent.paperlessLinks.map((link, idx) => (
                                    <li key={idx}>
                                        <a
                                            href={link.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="hover:text-white transition-colors underline text-blue-400"
                                        >
                                            {link.label}
                                        </a>
                                    </li>
                                ))
                            ) : (
                                <li>
                                    <a href="https://visit.gdop.gov.et/midi" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors underline text-blue-400">
                                        የMIDI የወረቀት አልባ ስርዓት መተግበሪያ
                                    </a>
                                </li>
                            )}
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-base font-semibold mb-2">{t('nav.contact')}</h4>
                        <p className="text-gray-400 text-xs">{footerContent?.address || "አዲስ አበባ፣ ኢትዮጵያ"}</p>
                        <p className="text-gray-400 text-xs">{footerContent?.email || "info@midi.gov.et"}</p>
                        <p className="text-gray-400 text-xs">{footerContent?.phone || "+251 11 123 4567"}</p>
                    </div>
                </div>
                <div className="border-t border-gray-800 mt-6 pt-4 text-center text-gray-500 text-xs">
                    &copy; {currentYear} {footerContent?.copyright || "የአምራች ኢንዱስትሪ ልማት ኢንስቲትዩት። መብቱ በህግ የተጠበቀ ነው።"}
                </div>
            </div>
        </footer>
    );
};

export default Footer;
