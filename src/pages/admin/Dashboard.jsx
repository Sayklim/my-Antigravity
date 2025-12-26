import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { LayoutDashboard, FileText, Settings, LogOut, Users, Plus, Edit, Trash, Layers } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useContent } from '../../context/ContentContext';
import Editor from './Editor';
import SectorEditor from './SectorEditor';

const Dashboard = () => {
    const { t } = useTranslation();
    const { user, logout } = useAuth();
    const { news, addNews, updateNews, deleteNews, sectors, addSector, updateSector, deleteSector } = useContent();
    const [activeTab, setActiveTab] = useState('overview');

    // Editor State
    const [isEditorOpen, setIsEditorOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);

    // Sector Editor State
    const [isSectorEditorOpen, setIsSectorEditorOpen] = useState(false);
    const [editingSector, setEditingSector] = useState(null);

    const handleEdit = (item) => {
        setEditingItem(item);
        setIsEditorOpen(true);
    };

    const handleAddNew = () => {
        setEditingItem(null);
        setIsEditorOpen(true);
    };

    const handleSaveContent = (data) => {
        if (editingItem) {
            updateNews(editingItem.id, data);
        } else {
            addNews(data);
        }
    };

    const handleEditSector = (sector) => {
        setEditingSector(sector);
        setIsSectorEditorOpen(true);
    };

    const handleAddNewSector = () => {
        setEditingSector(null);
        setIsSectorEditorOpen(true);
    };

    const handleSaveSector = (data) => {
        if (editingSector) {
            updateSector(editingSector.id, data);
        } else {
            addSector(data);
        }
    };

    const stats = [
        { label: 'Total Visits', value: '12,450' },
        { label: 'News Articles', value: news.length },
        { label: 'Active Sectors', value: sectors.length },
    ];

    return (
        <div className="flex h-screen bg-gray-100">
            {/* Sidebar */}
            <aside className="w-64 bg-blue-900 text-white flex flex-col">
                <div className="p-4 border-b border-blue-800">
                    <h2 className="text-2xl font-bold">MIDI Admin</h2>
                </div>
                <nav className="flex-1 p-4 space-y-2">
                    <button
                        onClick={() => setActiveTab('overview')}
                        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'overview' ? 'bg-blue-800' : 'hover:bg-blue-800'}`}
                    >
                        <LayoutDashboard size={20} />
                        <span>Overview</span>
                    </button>
                    <button
                        onClick={() => setActiveTab('content')}
                        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'content' ? 'bg-blue-800' : 'hover:bg-blue-800'}`}
                    >
                        <FileText size={20} />
                        <span>Content</span>
                    </button>
                    <button
                        onClick={() => setActiveTab('sectors')}
                        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'sectors' ? 'bg-blue-800' : 'hover:bg-blue-800'}`}
                    >
                        <Layers size={20} />
                        <span>Sectors</span>
                    </button>
                    <button
                        onClick={() => setActiveTab('users')}
                        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'users' ? 'bg-blue-800' : 'hover:bg-blue-800'}`}
                    >
                        <Users size={20} />
                        <span>Users</span>
                    </button>
                    <button
                        onClick={() => setActiveTab('settings')}
                        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'settings' ? 'bg-blue-800' : 'hover:bg-blue-800'}`}
                    >
                        <Settings size={20} />
                        <span>Settings</span>
                    </button>
                </nav>
                <div className="p-4 border-t border-blue-800">
                    <button
                        onClick={logout}
                        className="w-full flex items-center space-x-3 px-4 py-2 text-blue-200 hover:text-white transition-colors"
                    >
                        <LogOut size={20} />
                        <span>Logout</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto p-8">
                <header className="flex justify-between items-center mb-8">
                    <h1 className="text-2xl font-bold text-gray-800 capitalize">{activeTab}</h1>
                    <div className="flex items-center space-x-4">
                        <span className="text-sm text-gray-600">Welcome, {user?.username}</span>
                        <div className="w-10 h-10 bg-blue-200 rounded-full flex items-center justify-center text-blue-800 font-bold">
                            {user?.username?.charAt(0).toUpperCase()}
                        </div>
                    </div>
                </header>

                {activeTab === 'overview' && (
                    <div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                            {stats.map((stat, idx) => (
                                <div key={idx} className="bg-white p-6 rounded-lg shadow-sm">
                                    <p className="text-gray-500 text-sm">{stat.label}</p>
                                    <p className="text-3xl font-bold text-blue-900 mt-1">{stat.value}</p>
                                </div>
                            ))}
                        </div>
                        <div className="bg-white rounded-lg shadow-sm p-6">
                            <h3 className="text-lg font-bold mb-4">Recent Activity</h3>
                            <div className="space-y-4">
                                <p className="text-gray-600">User <span className="font-medium text-gray-900">Admin</span> updated homepage content.</p>
                                <p className="text-gray-600">New message received from <span className="font-medium text-gray-900">Contact Form</span>.</p>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'content' && (
                    <div className="bg-white rounded-lg shadow-sm p-6">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-lg font-bold">News Articles</h3>
                            <button
                                onClick={handleAddNew}
                                className="bg-blue-900 text-white px-4 py-2 rounded-md flex items-center space-x-2 hover:bg-blue-800"
                            >
                                <Plus size={16} />
                                <span>Add New</span>
                            </button>
                        </div>
                        <table className="w-full text-left">
                            <thead>
                                <tr className="border-b border-gray-200">
                                    <th className="pb-3 font-semibold text-gray-600">Title</th>
                                    <th className="pb-3 font-semibold text-gray-600">Status</th>
                                    <th className="pb-3 font-semibold text-gray-600">Date</th>
                                    <th className="pb-3 font-semibold text-gray-600">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {news.map((item) => (
                                    <tr key={item.id} className="hover:bg-gray-50">
                                        <td className="py-4 font-medium text-gray-800">{item.title}</td>
                                        <td className="py-4">
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${item.status === 'Published' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                                {item.status}
                                            </span>
                                        </td>
                                        <td className="py-4 text-gray-500">{item.date}</td>
                                        <td className="py-4 flex items-center space-x-3">
                                            <button onClick={() => handleEdit(item)} className="text-blue-600 hover:text-blue-800">
                                                <Edit size={18} />
                                            </button>
                                            <button onClick={() => deleteNews(item.id)} className="text-red-600 hover:text-red-800">
                                                <Trash size={18} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {/* Sectors Management */}
                {activeTab === 'sectors' && (
                    <div className="bg-white rounded-lg shadow-sm p-6">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-lg font-bold">Industrial Sectors</h3>
                            <button
                                onClick={handleAddNewSector}
                                className="bg-blue-900 text-white px-4 py-2 rounded-md flex items-center space-x-2 hover:bg-blue-800"
                            >
                                <Plus size={16} />
                                <span>Add Sector</span>
                            </button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {sectors.map((sector) => (
                                <div key={sector.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow relative group">
                                    <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button onClick={() => handleEditSector(sector)} className="p-1 text-blue-600 hover:bg-blue-50 rounded"><Edit size={18} /></button>
                                        <button onClick={() => deleteSector(sector.id)} className="p-1 text-red-600 hover:bg-red-50 rounded"><Trash size={18} /></button>
                                    </div>
                                    <h3 className="font-bold text-lg text-gray-800 mb-2">{sector.name}</h3>
                                    <p className="text-sm text-gray-500 mb-4 line-clamp-2">{sector.desc}</p>
                                    <div className="flex flex-wrap gap-2">
                                        {sector.subSectors.slice(0, 3).map((sub, i) => (
                                            <span key={i} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">{sub}</span>
                                        ))}
                                        {sector.subSectors.length > 3 && <span className="text-xs text-gray-400">+{sector.subSectors.length - 3} more</span>}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Placeholders for other tabs */}
                {(activeTab === 'users' || activeTab === 'settings') && (
                    <div className="flex items-center justify-center h-64 bg-white rounded-lg border-2 border-dashed border-gray-300">
                        <p className="text-gray-500">Module coming soon.</p>
                    </div>
                )}
            </main>

            {/* Editor Modal */}
            <Editor
                isOpen={isEditorOpen}
                onClose={() => setIsEditorOpen(false)}
                onSave={handleSaveContent}
                initialData={editingItem}
            />

            {/* Sector Editor Modal */}
            <SectorEditor
                isOpen={isSectorEditorOpen}
                onClose={() => setIsSectorEditorOpen(false)}
                onSave={handleSaveSector}
                initialData={editingSector}
            />
        </div>
    );
};

export default Dashboard;
