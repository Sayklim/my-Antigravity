import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Plus, Edit, Trash, Trash2, Bell, Menu } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { useContent } from '../../context/ContentContext';
import HomeEditor from './HomeEditor';
import NewsEditor from './NewsEditor';
import AboutEditor from './AboutEditor';
import ContactEditor from './ContactEditor';
import Inbox from './Inbox';
import SettingsEditor from './SettingsEditor';
import InformationEditor from './InformationEditor';
import DownloadsEditor from './DownloadsEditor';
import ImpactScenariosEditor from './ImpactScenariosEditor';
import UserManagement from './UserManagement';
import KoboFormManager from './KoboFormManager';
import Sidebar from '../../components/admin/ui/Sidebar';
import { AdminCard, AdminButton } from '../../components/admin/ui/AdminComponents';

const Dashboard = () => {
    const { user } = useAuth();
    const { news, sectors, deleteSector } = useContent();
    const [activeTab, setActiveTab] = useState('overview');
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const stats = [
        { label: 'ጠቅላላ ጉብኝት', value: '12,450', change: '+12%' },
        { label: 'የዜና ብዛት', value: news.length, change: '+2' },
        { label: 'ንቁ ዘርፎች', value: sectors.length, change: '0' },
    ];

    const renderContent = () => {
        switch (activeTab) {
            case 'overview':
                return (
                    <div className="space-y-8">
                        {/* Stats Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {stats.map((stat, idx) => (
                                <div key={idx} className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 group hover:shadow-xl hover:shadow-blue-900/5 transition-all">
                                    <div className="flex justify-between items-start mb-4">
                                        <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">{stat.label}</p>
                                        <span className="bg-green-50 text-green-600 text-[10px] font-black px-3 py-1 rounded-full border border-green-100">{stat.change}</span>
                                    </div>
                                    <p className="text-5xl font-black text-blue-950 group-hover:text-blue-600 transition-colors">{stat.value}</p>
                                </div>
                            ))}
                        </div>

                        {/* Recent Activity */}
                        <AdminCard title="የስርዓት እንቅስቃሴ መዝገብ (Activity Log)">
                            <div className="space-y-6">
                                <div className="flex items-center gap-6 p-6 bg-slate-50 rounded-[2rem] border border-slate-100">
                                    <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center font-black shadow-sm">A</div>
                                    <div>
                                        <p className="text-sm font-bold text-blue-950">ይዘት ተዘምኗል፡ የመነሻ ገጽ ክፍሎች ተሻሽለዋል</p>
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter mt-1">ከ2 ሰዓት በፊት • በራስ-ሰር የተረጋገጠ</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-6 p-6 bg-slate-50 rounded-[2rem] border border-slate-100">
                                    <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center font-black shadow-sm">M</div>
                                    <div>
                                        <p className="text-sm font-bold text-blue-950">አዲስ የጥያቄ መልዕክት ደርሷል</p>
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter mt-1">ከ5 ሰዓት በፊት • ከፍተኛ ቅድሚያ</p>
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
                        title="የኢንዱስትሪ ዘርፎች (Industrial Sectors)"
                        action={
                            <Link to="/sectors/new">
                                <AdminButton icon={Plus}>ዘርፍ ጨምር</AdminButton>
                            </Link>
                        }
                    >
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {(sectors || []).map((sector) => (
                                <div key={sector.id} className="group bg-white rounded-[2.5rem] p-8 shadow-sm hover:shadow-2xl hover:shadow-blue-950/10 transition-all border border-slate-100 relative overflow-hidden">
                                    <div className="absolute top-6 right-6 flex gap-2 opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
                                        <Link to={`/sectors/${sector.id}`} className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all shadow-sm">
                                            <Edit size={18} />
                                        </Link>
                                        <button
                                            onClick={async () => {
                                                if (window.confirm('እርግጠኛ ነዎት ይህን ዘርፍ መሰረዝ ይፈልጋሉ?')) {
                                                    await deleteSector(sector.id);
                                                }
                                            }}
                                            className="w-10 h-10 bg-red-50 text-red-600 rounded-xl flex items-center justify-center hover:bg-red-600 hover:text-white transition-all shadow-sm"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>

                                    <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-blue-900 font-black mb-6 group-hover:bg-blue-900 group-hover:text-white transition-all overflow-hidden">
                                        {sector?.image ? (
                                            <img src={sector.image} alt={sector.name} className="w-full h-full object-cover" />
                                        ) : (
                                            sector?.name?.charAt(0) || 'S'
                                        )}
                                    </div>

                                    <h3 className="text-xl font-black text-blue-950 mb-3 group-hover:text-blue-600 transition-colors leading-tight">
                                        {sector.name}
                                    </h3>
                                    <p className="text-slate-400 text-xs font-bold line-clamp-2 mb-6">
                                        {sector.desc}
                                    </p>

                                    <div className="flex flex-wrap gap-2 pt-6 border-t border-slate-50">
                                        {(sector.subSectors && Array.isArray(sector.subSectors)) ? sector.subSectors.map((sub, i) => (
                                            <span key={i} className="text-[9px] font-black uppercase tracking-widest bg-slate-50 text-slate-500 px-3 py-1.5 rounded-lg border border-slate-100">
                                                {sub.name || sub}
                                            </span>
                                        )) : <span className="text-[9px] font-black uppercase tracking-widest text-slate-300">ንዑስ ዘርፎች የሉም</span>}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </AdminCard>
                );
            case 'users':
                return <UserManagement />;
            case 'settings':
                return <SettingsEditor />;
            case 'information':
                return <InformationEditor />;
            case 'downloads':
                return <DownloadsEditor />;
            case 'impact-scenarios':
                return <ImpactScenariosEditor />;
            case 'kobo-forms':
                return <KoboFormManager />;
            default: return null;
        }
    };

    return (
        <div className="flex min-h-screen bg-[#F8FAFC]">
            <Sidebar
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                isOpen={isSidebarOpen}
                setIsOpen={setIsSidebarOpen}
            />

            {/* Main Content Area */}
            <main className="flex-1 lg:ml-72 min-h-screen flex flex-col">
                {/* Header */}
                <header className="sticky top-0 z-30 bg-[#F8FAFC]/80 backdrop-blur-xl border-b border-slate-200/50 px-6 py-6 lg:px-12 flex justify-between items-center">
                    <div className="flex items-center gap-6">
                        <button
                            onClick={() => setIsSidebarOpen(true)}
                            className="lg:hidden p-3 bg-white rounded-xl shadow-sm border border-slate-100 text-blue-950"
                        >
                            <Menu size={20} />
                        </button>
                        <div>
                            <h1 className="text-2xl lg:text-3xl font-black text-blue-950 capitalize tracking-tight">
                                {(() => {
                                    const labels = {
                                        'overview': 'አጠቃላይ እይታ (Overview)',
                                        'inbox': 'መልዕክት (Inbox)',
                                        'content': 'ዜና (News)',
                                        'sectors': 'ዘርፎች (Sectors)',
                                        'information': 'የመረጃ ቋት (Info)',
                                        'downloads': 'ዶክመንቶች (Downloads)',
                                        'impact-scenarios': 'ተጨባጭ ውጤቶች (Impact)',
                                        'kobo-forms': 'ቅጾች (Surveys)',
                                        'home': 'መነሻ ገጽ (Home Page)',
                                        'about': 'ስለ ተቋሙ (About)',
                                        'contact': 'ያግኙን (Contact)',
                                        'users': 'ተጠቃሚዎች (Users)',
                                        'settings': 'ቅንጅቶች (Settings)'
                                    };
                                    return labels[activeTab] || activeTab;
                                })()}
                            </h1>
                            <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] mt-1 lg:block hidden">የስርዓት ቁጥጥር ፓነል / {activeTab}</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 lg:gap-8">
                        <div className="lg:flex hidden items-center gap-4 bg-white px-6 py-3 rounded-2xl shadow-sm border border-slate-100">
                            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl flex items-center justify-center text-white font-black shadow-lg">
                                {user?.username?.charAt(0).toUpperCase()}
                            </div>
                            <div className="text-left">
                                <p className="text-sm font-black text-blue-950 leading-none">{user?.username}</p>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1.5">{user?.role || 'አስተዳዳሪ (Admin)'}</p>
                            </div>
                        </div>

                        <div className="lg:hidden w-12 h-12 bg-blue-900 rounded-2xl flex items-center justify-center text-white font-black shadow-xl">
                            {user?.username?.charAt(0).toUpperCase()}
                        </div>
                    </div>
                </header>

                <div className="flex-1 p-6 lg:p-12">
                    <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        {renderContent()}
                    </motion.div>
                </div>
            </main>
        </div>
    );
};

export default Dashboard;
