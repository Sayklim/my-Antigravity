import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Plus, Edit, Trash, Bell } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useContent } from '../../context/ContentContext';
import HomeEditor from './HomeEditor';
import NewsEditor from './NewsEditor';
import AboutEditor from './AboutEditor';
import ContactEditor from './ContactEditor';
import Inbox from './Inbox';
import Sidebar from '../../components/admin/ui/Sidebar';
import { AdminCard, AdminButton } from '../../components/admin/ui/AdminComponents';

const Dashboard = () => {
    const { user } = useAuth();
    const { news, sectors, deleteSector } = useContent();
    const [activeTab, setActiveTab] = useState('overview');

    const stats = [
        { label: 'Total Visits', value: '12,450', change: '+12%' },
        { label: 'News Articles', value: news.length, change: '+2' },
        { label: 'Active Sectors', value: sectors.length, change: '0' },
    ];

    const renderContent = () => {
        switch (activeTab) {
            case 'overview':
                return (
                    <div className="space-y-8">
                        {/* Stats Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {stats.map((stat, idx) => (
                                <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                                    <div className="flex justify-between items-start mb-2">
                                        <p className="text-gray-500 text-xs font-bold uppercase tracking-wider">{stat.label}</p>
                                        <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded-full">{stat.change}</span>
                                    </div>
                                    <p className="text-4xl font-black text-slate-800">{stat.value}</p>
                                </div>
                            ))}
                        </div>

                        {/* Recent Activity */}
                        <AdminCard title="Recent Activity">
                            <div className="space-y-4">
                                <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                                    <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">A</div>
                                    <div>
                                        <p className="text-sm text-gray-800 font-medium"><span className="font-bold">Admin</span> updated homepage content.</p>
                                        <p className="text-xs text-gray-500">2 hours ago</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                                    <div className="w-10 h-10 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center font-bold">M</div>
                                    <div>
                                        <p className="text-sm text-gray-800 font-medium">New message from <span className="font-bold">Contact Form</span>.</p>
                                        <p className="text-xs text-gray-500">5 hours ago</p>
                                    </div>
                                </div>
                            </div>
                        </AdminCard>
                    </div>
                );
            case 'content': return <NewsEditor />;
            case 'home': return <HomeEditor />;
            case 'about': return <AboutEditor />;
            case 'contact': return <ContactEditor />;
            case 'inbox': return <Inbox />;
            case 'sectors':
                return (
                    <AdminCard
                        title="Industrial Sectors"
                        action={
                            <Link to="/sectors/new">
                                <AdminButton icon={Plus}>Add Sector</AdminButton>
                            </Link>
                        }
                    >
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {sectors.map((sector) => (
                                <div key={sector.id} className="border border-gray-200 rounded-2xl p-6 hover:shadow-lg hover:border-blue-200 transition-all relative group bg-white">
                                    <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity bg-white/90 p-1 rounded-lg backdrop-blur-sm">
                                        <Link to={`/sectors/${sector.id}`} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"><Edit size={18} /></Link>
                                        <button onClick={() => deleteSector(sector.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg"><Trash size={18} /></button>
                                    </div>
                                    <h3 className="font-black text-lg text-slate-800 mb-2">{sector.name}</h3>
                                    <p className="text-sm text-gray-500 mb-4 line-clamp-2 font-medium">{sector.desc}</p>
                                    <div className="flex flex-wrap gap-2">
                                        {sector.subSectors && Array.isArray(sector.subSectors) && sector.subSectors.map((sub, i) => (
                                            <span key={i} className="text-[10px] uppercase font-bold bg-slate-100 text-slate-600 px-2 py-1 rounded-lg">{sub.name || sub}</span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </AdminCard>
                );
            case 'users':
            case 'settings':
                return (
                    <div className="flex flex-col items-center justify-center h-96 bg-white rounded-2xl border-2 border-dashed border-gray-200">
                        <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                            <Bell size={24} className="text-gray-400" />
                        </div>
                        <h3 className="text-lg font-bold text-gray-800">Coming Soon</h3>
                        <p className="text-gray-500">This module is under development.</p>
                    </div>
                );
            default: return null;
        }
    };

    return (
        <div className="flex h-screen bg-slate-50">
            <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

            {/* Main Content Area */}
            <main className="flex-1 ml-64 p-8 overflow-y-auto">
                {/* Header */}
                <header className="flex justify-between items-center mb-10">
                    <div>
                        <h1 className="text-3xl font-black text-slate-800 capitalize tracking-tight">{activeTab}</h1>
                        <p className="text-slate-500 font-medium">Manage your {activeTab === 'overview' ? 'dashboard' : activeTab} settings</p>
                    </div>

                    <div className="flex items-center space-x-6">
                        <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-full shadow-sm border border-gray-100 cursor-pointer hover:border-blue-200 transition-colors">
                            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center text-white font-bold text-xs shadow-md">
                                {user?.username?.charAt(0).toUpperCase()}
                            </div>
                            <span className="text-sm font-bold text-slate-700">{user?.username}</span>
                        </div>
                    </div>
                </header>

                {renderContent()}
            </main>
        </div>
    );
};

export default Dashboard;
