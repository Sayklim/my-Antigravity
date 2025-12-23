import React from 'react';
import { useTranslation } from 'react-i18next';
import { Mail, Phone, MapPin } from 'lucide-react';

const Contact = () => {
    const { t } = useTranslation();

    return (
        <div className="max-w-7xl mx-auto px-4 py-12">
            <h1 className="text-3xl font-bold mb-8">{t('nav.contact')}</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {/* Contact Info */}
                <div>
                    <h2 className="text-xl font-semibold mb-6">Get in Touch</h2>
                    <div className="space-y-6">
                        <div className="flex items-start space-x-4">
                            <MapPin className="text-blue-900 mt-1" />
                            <div>
                                <h3 className="font-medium">Headquarters</h3>
                                <p className="text-gray-600">4 Kilo, King George VI Avenue<br />Addis Ababa, Ethiopia</p>
                            </div>
                        </div>
                        <div className="flex items-center space-x-4">
                            <Phone className="text-blue-900" />
                            <div>
                                <h3 className="font-medium">Phone</h3>
                                <p className="text-gray-600">+251 11 123 4567</p>
                            </div>
                        </div>
                        <div className="flex items-center space-x-4">
                            <Mail className="text-blue-900" />
                            <div>
                                <h3 className="font-medium">Email</h3>
                                <p className="text-gray-600">info@midi.gov.et</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Contact Form */}
                <div className="bg-gray-50 p-6 rounded-lg">
                    <h2 className="text-xl font-semibold mb-6">Send Message</h2>
                    <form className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Name</label>
                            <input type="text" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Email</label>
                            <input type="email" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Message</label>
                            <textarea rows={4} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border"></textarea>
                        </div>
                        <button type="submit" className="w-full bg-blue-900 text-white py-2 px-4 rounded-md hover:bg-blue-800 transition-colors">
                            Send Message
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Contact;
