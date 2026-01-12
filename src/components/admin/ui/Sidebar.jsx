import React from 'react';
import { useAuth } from '../../../context/AuthContext';
import { LayoutDashboard, FileText, Settings, LogOut, Users, Layers, Home, Mail, Inbox, BookOpen, CloudDownload, UserCircle, X } from 'lucide-react';

const Sidebar = ({ activeTab, setActiveTab, isOpen, setIsOpen }) => {
    const { logout } = useAuth();

    const menuItems = [
        { id: 'overview', label: 'Overview', icon: LayoutDashboard },
        { id: 'inbox', label: 'Inbox', icon: Inbox },
        { id: 'content', label: 'News', icon: FileText },
        { id: 'sectors', label: 'Sectors', icon: Layers },
        { id: 'information', label: 'Info Center', icon: BookOpen },
        { id: 'downloads', label: 'Downloads', icon: CloudDownload },
        { id: 'home', label: 'Home Page', icon: Home },
        { id: 'about', label: 'About', icon: Users },
        { id: 'contact', label: 'Contact', icon: Mail },
        { id: 'users', label: 'User Roles', icon: UserCircle },
        { id: 'settings', label: 'Settings', icon: Settings },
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
                            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1">Admin Panel</p>
                        </div>
                    </div>
                    <button onClick={() => setIsOpen(false)} className="lg:hidden p-2 text-slate-400 hover:text-white transition-colors">
                        <X size={24} />
                    </button>
                </div>

                <nav className="flex-1 px-4 py-8 space-y-1 overflow-y-auto no-scrollbar">
                    <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-4 mb-4">Core Management</div>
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
                        <span>Sign Out</span>
                    </button>

                    <div className="mt-6 px-4 py-4 bg-white/5 rounded-2xl border border-white/5">
                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">System Status</p>
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                            <span className="text-[10px] font-bold text-slate-300">v2.4.0 Online</span>
                        </div>
                    </div>
                </div>
            </aside>
        </>
    );
};

export default Sidebar;
