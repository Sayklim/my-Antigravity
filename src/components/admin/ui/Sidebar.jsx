import React from 'react';
import { LayoutDashboard, FileText, Settings, LogOut, Users, Layers, Home, Mail, Inbox } from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';

const Sidebar = ({ activeTab, setActiveTab }) => {
    const { logout } = useAuth();

    const menuItems = [
        { id: 'overview', label: 'Overview', icon: LayoutDashboard },
        { id: 'inbox', label: 'Inbox', icon: Inbox },
        { id: 'content', label: 'News', icon: FileText },
        { id: 'sectors', label: 'Sectors', icon: Layers },
        { id: 'home', label: 'Home Page', icon: Home },
        { id: 'about', label: 'About', icon: Users },
        { id: 'contact', label: 'Contact', icon: Mail },
        { id: 'settings', label: 'Settings', icon: Settings },
    ];

    return (
        <aside className="w-64 bg-slate-900 text-white flex flex-col h-screen fixed left-0 top-0 z-50 overflow-y-auto">
            <div className="p-6 border-b border-slate-800 mb-2">
                <div className="flex items-center gap-3">
                    <img src="/logo.png" alt="Logo" className="w-10 h-10 object-contain" />
                    <h2 className="text-xl font-black tracking-tight">MIDI Admin</h2>
                </div>
            </div>

            <nav className="flex-1 px-4 space-y-1">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-widest px-4 py-2 mt-4 mb-1">Menu</div>
                {menuItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => setActiveTab(item.id)}
                        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all font-medium text-sm ${activeTab === item.id
                            ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50'
                            : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                            }`}
                    >
                        <item.icon size={18} />
                        <span>{item.label}</span>
                    </button>
                ))}
            </nav>

            <div className="p-4 border-t border-slate-800">
                <button
                    onClick={logout}
                    className="w-full flex items-center space-x-3 px-4 py-3 text-red-400 hover:bg-slate-800 rounded-xl transition-colors text-sm font-bold"
                >
                    <LogOut size={18} />
                    <span>Logout</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
