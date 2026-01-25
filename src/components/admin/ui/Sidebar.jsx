import React from 'react';
import { useAuth } from '../../../context/AuthContext';
import { LayoutDashboard, FileText, Settings, LogOut, Users, Layers, Home, Mail, Inbox, BookOpen, CloudDownload, UserCircle, X, ExternalLink, Activity, Database } from 'lucide-react';

const Sidebar = ({ activeTab, setActiveTab, isOpen, setIsOpen }) => {
    const { logout } = useAuth();

    const menuItems = [
        { id: 'overview', label: 'አጠቃላይ እይታ (Overview)', icon: LayoutDashboard },
        { id: 'inbox', label: 'መልዕክት (Inbox)', icon: Inbox },
        { id: 'content', label: 'ዜና (News)', icon: FileText },
        { id: 'sectors', label: 'ዘርፎች (Sectors)', icon: Layers },
        { id: 'information', label: 'የመረጃ ቋት (Info)', icon: BookOpen },
        { id: 'downloads', label: 'ዶክመንቶች (Downloads)', icon: CloudDownload },
        { id: 'impact-scenarios', label: 'ተጨባጭ ውጤቶች (Impact)', icon: Activity },
        { id: 'kobo-forms', label: 'ቅጾች (Surveys)', icon: Database },
        { id: 'home', label: 'መነሻ ገጽ (Home Page)', icon: Home },
        { id: 'about', label: 'ስለ ተቋሙ (About)', icon: Users },
        { id: 'contact', label: 'ያግኙን (Contact)', icon: Mail },
        { id: 'users', label: 'ተጠቃሚዎች (Users)', icon: UserCircle },
        { id: 'settings', label: 'ቅንጅቶች (Settings)', icon: Settings },
    ];

    return (
        <>
            {/* Mobile Overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[60] lg:hidden"
                    onClick={() => setIsOpen(false)}
                />
            )}

            <aside className={`fixed top-0 left-0 bottom-0 w-72 bg-slate-900 text-white flex flex-col z-[70] transition-transform duration-500 ease-in-out lg:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="p-8 border-b border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center p-2">
                            <img src="/logo.png" alt="Logo" className="w-full h-full object-contain" />
                        </div>
                        <div>
                            <h2 className="text-xl font-black tracking-tight leading-none">MIDI</h2>
                            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1">የአስተዳደር ፓነል (Admin)</p>
                        </div>
                    </div>
                    <button onClick={() => setIsOpen(false)} className="lg:hidden p-2 text-slate-400 hover:text-white transition-colors">
                        <X size={24} />
                    </button>
                </div>

                <div className="px-4 py-4">
                    <a
                        href="/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full flex items-center justify-between px-5 py-4 rounded-2xl bg-white/5 text-blue-400 hover:bg-white/10 transition-all group border border-white/5 shadow-inner"
                    >
                        <div className="flex items-center gap-4">
                            <ExternalLink size={18} />
                            <span className="font-black text-[10px] uppercase tracking-widest">ድህረ ገጹን ይጎብኙ (Website)</span>
                        </div>
                        <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>
                    </a>
                </div>

                <nav className="flex-1 px-4 py-8 space-y-1 overflow-y-auto no-scrollbar">
                    <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-4 mb-4">ዋና አስተዳደር (Management)</div>
                    {menuItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => {
                                setActiveTab(item.id);
                                if (window.innerWidth < 1024) setIsOpen(false);
                            }}
                            className={`w-full flex items-center space-x-4 px-5 py-4 rounded-2xl transition-all group ${activeTab === item.id
                                ? 'bg-blue-600 text-white shadow-xl shadow-blue-600/20'
                                : 'text-slate-400 hover:bg-white/5 hover:text-white'
                                }`}
                        >
                            <item.icon size={20} className={activeTab === item.id ? 'text-white' : 'text-slate-500 group-hover:text-blue-400 transition-colors'} />
                            <span className="font-bold text-sm tracking-wide">{item.label}</span>
                        </button>
                    ))}
                </nav>

                <div className="p-6 border-t border-white/5">
                    <button
                        onClick={logout}
                        className="w-full flex items-center space-x-4 px-5 py-4 text-red-400 hover:bg-red-500/10 rounded-2xl transition-all font-black text-xs uppercase tracking-widest"
                    >
                        <LogOut size={20} />
                        <span>ውጣ (Sign Out)</span>
                    </button>

                    <div className="mt-6 px-4 py-4 bg-white/5 rounded-2xl border border-white/5">
                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">የስርዓት ሁኔታ (Status)</p>
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                            <span className="text-[10px] font-bold text-slate-300">v2.4.0 ዝግጁ ነው (Online)</span>
                        </div>
                    </div>
                </div>
            </aside>
        </>
    );
};

export default Sidebar;
