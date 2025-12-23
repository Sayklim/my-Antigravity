import React, { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { useContent } from '../../context/ContentContext';

const SectorDetail = () => {
    const { id } = useParams();
    const { sectors } = useContent();

    const sector = useMemo(() => sectors.find(s => s.id === id), [sectors, id]);

    if (!sector) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Sector Not Found</h2>
                <Link to="/sectors" className="text-blue-600 hover:underline">Back to Sectors</Link>
            </div>
        )
    }

    return (
        <div className="max-w-7xl mx-auto px-4 py-12">
            <Link to="/sectors" className="inline-flex items-center text-blue-600 hover:underline mb-6">
                <ArrowLeft size={16} className="mr-2" />
                Back to Sectors
            </Link>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100"
            >
                <span className="text-blue-600 font-bold uppercase tracking-wider text-sm">Sector Profile</span>
                <h1 className="text-4xl font-bold mt-2 mb-6 capitalize text-blue-900">{sector.name}</h1>
                <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                    {sector.desc}
                    {' '}
                    Detailed information about this sector's contribution to the national economy, strategic importance, and current development status.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
                    <div className="bg-blue-50 p-6 rounded-xl">
                        <h3 className="text-xl font-bold mb-4 text-blue-900">Sub-Sectors & Focus Areas</h3>
                        <ul className="space-y-3">
                            {sector.subSectors && sector.subSectors.length > 0 ? (
                                sector.subSectors.map((item, idx) => (
                                    <li key={idx} className="flex items-center text-gray-700">
                                        <CheckCircle size={20} className="text-green-500 mr-3" />
                                        {item}
                                    </li>
                                ))
                            ) : (
                                <p className="text-gray-500 italic">No specific sub-sectors listed.</p>
                            )}
                        </ul>
                    </div>
                    <div className="bg-gray-50 p-6 rounded-xl">
                        <h3 className="text-xl font-bold mb-4 text-gray-900">Key Statistics</h3>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 bg-white rounded-lg shadow-sm">
                                <p className="text-gray-500 text-sm">Growth Rate</p>
                                <p className="text-2xl font-bold text-blue-600">8.5%</p>
                            </div>
                            <div className="p-4 bg-white rounded-lg shadow-sm">
                                <p className="text-gray-500 text-sm">Export Value</p>
                                <p className="text-2xl font-bold text-blue-600">$120M</p>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default SectorDetail;
