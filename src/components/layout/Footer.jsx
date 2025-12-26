import React from 'react';
import { useTranslation } from 'react-i18next';

const Footer = () => {
    const { t } = useTranslation();
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-gray-900 text-white py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div>
                        <div className="flex items-center gap-3 mb-4">
                            <img src="/logo.png" alt="MIDI Logo" className="w-10 h-10 object-contain brightness-0 invert" />
                            <h3 className="text-xl font-bold">የአምራች ኢንዱስትሪ ልማት ኢንስቲትዩት</h3>
                        </div>
                        <p className="text-gray-400 text-sm">
                            {t('hero.subtitle')}
                        </p>
                    </div>
                    <div>
                        <h4 className="text-lg font-semibold mb-4">{t('nav.sectors')}</h4>
                        <ul className="space-y-2 text-gray-400 text-sm">
                            <li>{t('sectors.list.textile.name')}</li>
                            <li>{t('sectors.list.leather.name')}</li>
                            <li>{t('sectors.list.chemical.name')}</li>
                            <li>{t('sectors.list.metal.name')}</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-lg font-semibold mb-4">{t('nav.contact')}</h4>
                        <p className="text-gray-400 text-sm">Addis Ababa, Ethiopia</p>
                        <p className="text-gray-400 text-sm">info@midi.gov.et</p>
                        <p className="text-gray-400 text-sm">+251 11 123 4567</p>
                    </div>
                </div>
                <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500 text-sm">
                    &copy; {currentYear} Manufacturing Industry Development Institute. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
