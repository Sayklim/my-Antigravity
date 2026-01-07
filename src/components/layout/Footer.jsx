import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

const Footer = () => {
    const { t } = useTranslation();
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
                            {t('hero.subtitle')}
                        </p>
                    </div>

                    <div>
                        <h4 className="text-lg font-semibold mb-4">{t('nav.sectors')}</h4>
                        <ul className="space-y-2 text-gray-400 text-sm">
                            <li><Link to="/sectors/textile" className="hover:text-white transition-colors">{t('sectors.list.textile.name')}</Link></li>
                            <li><Link to="/sectors/leather" className="hover:text-white transition-colors">{t('sectors.list.leather.name')}</Link></li>
                            <li><Link to="/sectors/chemical" className="hover:text-white transition-colors">{t('sectors.list.chemical.name')}</Link></li>
                            <li><Link to="/sectors/metal" className="hover:text-white transition-colors">{t('sectors.list.metal.name')}</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-lg font-semibold mb-4">{t('nav.contact')}</h4>
                        <p className="text-gray-400 text-sm">አዲስ አበባ፣ ኢትዮጵያ</p>
                        <p className="text-gray-400 text-sm">info@midi.gov.et</p>
                        <p className="text-gray-400 text-sm">+251 11 123 4567</p>
                    </div>
                </div>
                <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500 text-sm">
                    &copy; {currentYear} የአምራች ኢንዱስትሪ ልማት ኢንስቲትዩት። መብቱ በህግ የተጠበቀ ነው።
                </div>
            </div>
        </footer>
    );
};

export default Footer;
