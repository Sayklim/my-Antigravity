import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, List, LayoutGrid, RefreshCw, AlertCircle, FileText, Settings, ChevronDown, Eye, EyeOff, Download } from 'lucide-react';
import * as XLSX from 'xlsx';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

const KoboDataGrid = ({ assetUid }) => {
    const navigate = useNavigate();
    const [data, setData] = useState([]);
    const [metadata, setMetadata] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [viewMode, setViewMode] = useState('table');

    // Smart Column State
    const [visibleColumns, setVisibleColumns] = useState([]);
    const [showColumnPicker, setShowColumnPicker] = useState(false);
    const [showExportMenu, setShowExportMenu] = useState(false);

    // Export Logic
    const exportToExcel = () => {
        const exportData = filteredData.map(item => {
            const row = { 'ID': item._id };
            visibleColumns.forEach(col => {
                row[getLabel(col)] = getValueLabel(col, item[col]);
            });
            return row;
        });

        const ws = XLSX.utils.json_to_sheet(exportData);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Survey Data");
        XLSX.writeFile(wb, `${metadata?.form_title || 'Survey_Data'}.xlsx`);
        setShowExportMenu(false);
    };

    const exportToPDF = () => {
        const doc = new jsPDF('l', 'mm', 'a4');
        const title = metadata?.form_title || 'Survey Data Report';

        doc.setFontSize(18);
        doc.text(title, 14, 22);
        doc.setFontSize(10);
        doc.text(`Generated on: ${new Date().toLocaleString()}`, 14, 30);

        const head = [['# ID', ...visibleColumns.map(col => getLabel(col))]];
        const body = filteredData.map(item => [
            String(item._id).slice(-6),
            ...visibleColumns.map(col => getValueLabel(col, item[col]))
        ]);

        autoTable(doc, {
            head,
            body,
            startY: 35,
            theme: 'grid',
            headStyles: { fillStyle: [15, 23, 42], textColor: 255 },
            styles: { fontSize: 8 }
        });

        doc.save(`${title.replace(/\s+/g, '_')}.pdf`);
        setShowExportMenu(false);
    };

    const exportToWord = () => {
        const title = metadata?.form_title || 'Survey Data Report';
        let html = `
            <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
            <head><meta charset='utf-8'><title>${title}</title>
            <style>
                table { border-collapse: collapse; width: 100%; }
                th, td { border: 1px solid black; padding: 8px; text-align: left; }
                h1 { font-family: sans-serif; }
            </style>
            </head>
            <body>
                <h1>${title}</h1>
                <p>Generated on: ${new Date().toLocaleString()}</p>
                <table>
                    <thead>
                        <tr>
                            <th># ID</th>
                            ${visibleColumns.map(col => `<th>${getLabel(col)}</th>`).join('')}
                        </tr>
                    </thead>
                    <tbody>
                        ${filteredData.map(item => `
                            <tr>
                                <td>${item._id}</td>
                                ${visibleColumns.map(col => `<td>${getValueLabel(col, item[col])}</td>`).join('')}
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </body>
            </html>
        `;

        const blob = new Blob(['\ufeff', html], { type: 'application/msword' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `${title.replace(/\s+/g, '_')}.doc`;
        link.click();
        URL.revokeObjectURL(url);
        setShowExportMenu(false);
    };

    const fetchData = async () => {
        setLoading(true);
        setError(null);
        try {
            const baseUrl = window.location.origin.includes('localhost') ? 'http://localhost:5000' : '';
            const queryParam = assetUid ? `?assetUid=${assetUid}` : '';
            const response = await fetch(`${baseUrl}/api/kobo/data${queryParam}`);
            if (!response.ok) {
                const errData = await response.json();
                throw new Error(errData.error || 'Failed to fetch data');
            }
            const json = await response.json();
            setData(json.results || []);
            setMetadata(json.metadata || {});

            // Initialize/Reset visible columns when asset changes
            const allKeys = Object.keys(json.results[0] || {}).filter(k =>
                !k.startsWith('_') && k !== 'meta' && typeof (json.results[0] || {})[k] !== 'object' &&
                k !== 'start' && k !== 'end' && k !== 'formhub/uuid' && k !== 'deviceid'
            );
            setVisibleColumns(allKeys.slice(0, 8));
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, [assetUid]);

    // Helper to get labels from metadata
    const getLabel = (xmlName, type = 'question') => {
        if (!metadata || !metadata.survey) return xmlName;

        let item = metadata.survey.find(s => s.name === xmlName || s.$autoname === xmlName);

        if (!item && xmlName.includes('/')) {
            const leafName = xmlName.split('/').pop();
            item = metadata.survey.find(s => s.name === leafName);
        }

        if (item) {
            const label = Array.isArray(item.label) ? item.label[0] : item.label;

            if (type === 'modal' && item.$group$) {
                const group = metadata.survey.find(s => s.name === item.$group$);
                if (group) {
                    const groupLabel = Array.isArray(group.label) ? group.label[0] : group.label;
                    return `${groupLabel} > ${label || xmlName}`;
                }
            }
            return label || xmlName;
        }
        return xmlName;
    };

    // Helper to get choice label for values
    const getValueLabel = (xmlName, value) => {
        if (value === null || value === undefined) return '';

        if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}/.test(value)) {
            const date = new Date(value);
            if (!isNaN(date.getTime())) {
                return date.toLocaleDateString();
            }
        }

        if (!metadata || !metadata.survey || !metadata.choices) return String(value);

        let question = metadata.survey.find(s => s.name === xmlName || s.$autoname === xmlName);
        if (!question && xmlName.includes('/')) {
            const leafName = xmlName.split('/').pop();
            question = metadata.survey.find(s => s.name === leafName);
        }

        if (question && (question.type === 'select_one' || question.type === 'select_multiple')) {
            const listName = question.select_from_list_name;
            const choices = metadata.choices.filter(c => c.list_name === listName);

            if (question.type === 'select_one') {
                const choice = choices.find(c => c.name === String(value));
                return choice ? (Array.isArray(choice.label) ? choice.label[0] : choice.label) : String(value);
            } else {
                return String(value).split(' ').map(val => {
                    const choice = choices.find(c => c.name === val);
                    return choice ? (Array.isArray(choice.label) ? choice.label[0] : choice.label) : val;
                }).join(', ');
            }
        }
        return String(value);
    };

    const toggleColumn = (col) => {
        setVisibleColumns(prev =>
            prev.includes(col) ? prev.filter(c => c !== col) : [...prev, col]
        );
    };

    const filteredData = data.filter(item =>
        Object.values(item).some(val =>
            String(val).toLowerCase().includes(searchTerm.toLowerCase())
        )
    );

    const allAvailableColumns = data.length > 0 ? Object.keys(data[0]).filter(k =>
        !k.startsWith('_') && k !== 'meta' && typeof data[0][k] !== 'object' &&
        k !== 'start' && k !== 'end' && k !== 'formhub/uuid' && k !== 'deviceid'
    ) : [];

    if (loading) {
        return (
            <div className="py-20 flex flex-col items-center justify-center space-y-4">
                <div className="w-12 h-12 border-4 border-blue-900 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Syncing with KoboToolbox...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="py-20 max-w-xl mx-auto text-center">
                <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6">
                    <AlertCircle size={40} className="text-red-500" />
                </div>
                <h3 className="text-2xl font-black text-blue-950 mb-4 tracking-tight">Technical Error</h3>
                <p className="text-slate-500 mb-8 font-medium leading-relaxed">
                    {error.includes('credentials')
                        ? "The LIVE survey feed is currently being configured by the administrator. Please check back soon."
                        : `We couldn't retrieve the latest survey records: ${error}`}
                </p>
                <button
                    onClick={fetchData}
                    className="px-8 py-3 bg-blue-900 text-white rounded-xl font-black text-xs uppercase tracking-widest hover:bg-blue-800 transition-all shadow-lg"
                >
                    Retry Connection
                </button>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
                <div className="relative w-full md:max-w-md">
                    <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search survey records..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-14 pr-6 py-3.5 bg-white rounded-2xl border border-slate-100 focus:border-blue-300 outline-none font-bold text-blue-950 transition-all shadow-sm"
                    />
                </div>

                <div className="flex items-center gap-3">
                    {/* Column Picker */}
                    <div className="relative">
                        <button
                            onClick={() => setShowColumnPicker(!showColumnPicker)}
                            className={`flex items-center gap-2 px-5 py-3 rounded-2xl border transition-all font-bold text-xs uppercase tracking-widest ${showColumnPicker ? 'bg-blue-950 text-white border-blue-950 shadow-lg' : 'bg-white text-slate-600 border-slate-100 hover:bg-slate-50'}`}
                        >
                            <Settings size={18} />
                            Columns
                            <ChevronDown size={14} className={`transition-transform ${showColumnPicker ? 'rotate-180' : ''}`} />
                        </button>

                        <AnimatePresence>
                            {showColumnPicker && (
                                <>
                                    <div className="fixed inset-0 z-40" onClick={() => setShowColumnPicker(false)}></div>
                                    <motion.div
                                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                        className="fixed inset-x-4 top-24 md:absolute md:inset-auto md:right-0 md:top-full md:mt-3 md:w-72 bg-white rounded-3xl shadow-2xl border border-slate-100 z-50 overflow-hidden mx-auto max-w-sm md:max-w-none"
                                    >
                                        <div className="p-4 border-b border-slate-50 bg-slate-50/50 flex items-center justify-between">
                                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Select Visible Columns</span>
                                            <div className="flex bg-slate-200 p-0.5 rounded-lg">
                                                <button
                                                    onClick={() => setVisibleColumns(allAvailableColumns.slice(0, 4))}
                                                    className={`px-3 py-1 text-[9px] font-black uppercase rounded-md transition-all ${visibleColumns.length <= 4 ? 'bg-white text-blue-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                                                >
                                                    Compact (4)
                                                </button>
                                                <button
                                                    onClick={() => setVisibleColumns(allAvailableColumns)}
                                                    className={`px-3 py-1 text-[9px] font-black uppercase rounded-md transition-all ${visibleColumns.length === allAvailableColumns.length ? 'bg-white text-blue-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                                                >
                                                    Show All
                                                </button>
                                            </div>
                                        </div>
                                        <div className="max-h-80 overflow-y-auto p-2 custom-scrollbar">
                                            {allAvailableColumns.map(col => (
                                                <button
                                                    key={col}
                                                    onClick={() => toggleColumn(col)}
                                                    className="w-full flex items-center justify-between px-4 py-3 rounded-xl hover:bg-slate-50 transition-colors group"
                                                >
                                                    <span className={`text-xs font-bold transition-colors ${visibleColumns.includes(col) ? 'text-blue-600' : 'text-slate-500'}`}>
                                                        {getLabel(col)}
                                                    </span>
                                                    {visibleColumns.includes(col) ? (
                                                        <Eye size={16} className="text-blue-500" />
                                                    ) : (
                                                        <EyeOff size={16} className="text-slate-300" />
                                                    )}
                                                </button>
                                            ))}
                                        </div>
                                        <div className="p-3 bg-slate-50 border-t border-slate-100">
                                            <button
                                                onClick={() => setVisibleColumns(allAvailableColumns.slice(0, 8))}
                                                className="w-full py-2 text-[10px] font-black text-blue-700 uppercase tracking-widest hover:text-blue-950 transition-colors"
                                            >
                                                Reset to Default
                                            </button>
                                        </div>
                                    </motion.div>
                                </>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Export Dropdown */}
                    <div className="relative">
                        <button
                            onClick={() => setShowExportMenu(!showExportMenu)}
                            className={`flex items-center gap-2 px-5 py-3 rounded-2xl border transition-all font-bold text-xs uppercase tracking-widest ${showExportMenu ? 'bg-blue-900 text-white border-blue-900 shadow-lg' : 'bg-white text-slate-600 border-slate-100 hover:bg-slate-50'}`}
                        >
                            <Download size={18} />
                            Export
                            <ChevronDown size={14} className={`transition-transform ${showExportMenu ? 'rotate-180' : ''}`} />
                        </button>

                        <AnimatePresence>
                            {showExportMenu && (
                                <>
                                    <div className="fixed inset-0 z-40" onClick={() => setShowExportMenu(false)}></div>
                                    <motion.div
                                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                        className="fixed inset-x-4 top-24 md:absolute md:inset-auto md:right-0 md:top-full md:mt-3 md:w-56 bg-white rounded-[2rem] shadow-2xl border border-slate-100 z-50 overflow-hidden mx-auto max-w-sm md:max-w-none"
                                    >
                                        <div className="p-2">
                                            <button
                                                onClick={exportToExcel}
                                                className="w-full flex items-center gap-3 px-4 py-3.5 rounded-xl hover:bg-green-50 text-slate-700 hover:text-green-700 transition-colors group"
                                            >
                                                <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center text-green-600 group-hover:bg-green-100">
                                                    <FileText size={16} />
                                                </div>
                                                <span className="text-xs font-bold">Export to Excel</span>
                                            </button>

                                            <button
                                                onClick={exportToPDF}
                                                className="w-full flex items-center gap-3 px-4 py-3.5 rounded-xl hover:bg-red-50 text-slate-700 hover:text-red-700 transition-colors group"
                                            >
                                                <div className="w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center text-red-600 group-hover:bg-red-100">
                                                    <FileText size={16} />
                                                </div>
                                                <span className="text-xs font-bold">Export to PDF</span>
                                            </button>

                                            <button
                                                onClick={exportToWord}
                                                className="w-full flex items-center gap-3 px-4 py-3.5 rounded-xl hover:bg-blue-50 text-slate-700 hover:text-blue-700 transition-colors group"
                                            >
                                                <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 group-hover:bg-blue-100">
                                                    <FileText size={16} />
                                                </div>
                                                <span className="text-xs font-bold">Export to Word</span>
                                            </button>
                                        </div>
                                    </motion.div>
                                </>
                            )}
                        </AnimatePresence>
                    </div>

                    <div className="flex items-center gap-2 bg-white p-1.5 rounded-2xl shadow-sm border border-slate-100">
                        <button
                            onClick={() => setViewMode('grid')}
                            className={`p-2.5 rounded-xl transition-all ${viewMode === 'grid' ? 'bg-blue-900 text-white shadow-md' : 'text-slate-400 hover:bg-slate-50'}`}
                        >
                            <LayoutGrid size={20} />
                        </button>
                        <button
                            onClick={() => setViewMode('table')}
                            className={`p-2.5 rounded-xl transition-all ${viewMode === 'table' ? 'bg-blue-900 text-white shadow-md' : 'text-slate-400 hover:bg-slate-50'}`}
                        >
                            <List size={20} />
                        </button>
                        <div className="w-[1px] h-6 bg-slate-100 mx-1"></div>
                        <button
                            onClick={fetchData}
                            className="p-2.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all"
                            title="Refresh Data"
                        >
                            <RefreshCw size={20} />
                        </button>
                    </div>
                </div>
            </div>

            {filteredData.length === 0 ? (
                <div className="py-20 text-center bg-white rounded-[3rem] border border-slate-100 shadow-sm">
                    <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">No records found matching your search</p>
                </div>
            ) : viewMode === 'grid' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <AnimatePresence>
                        {filteredData.map((item, idx) => (
                            <motion.div
                                key={item._id || idx}
                                layout
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: idx * 0.05 }}
                                onClick={() => navigate(`/survey-record/${item._id}${assetUid ? `?assetUid=${assetUid}` : ''}`)}
                                className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100 hover:shadow-xl hover:border-blue-200 transition-all group cursor-pointer"
                            >
                                <div className="space-y-4">
                                    {Object.entries(item)
                                        .filter(([key]) => visibleColumns.includes(key))
                                        .slice(0, 6)
                                        .map(([key, value]) => (
                                            <div key={key}>
                                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">
                                                    {getLabel(key)}
                                                </label>
                                                <p className="font-bold text-blue-950 text-sm line-clamp-2">
                                                    {getValueLabel(key, value)}
                                                </p>
                                            </div>
                                        ))
                                    }
                                </div>
                                <div className="mt-6 pt-4 border-t border-slate-50 flex justify-end">
                                    <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all">View Full Record →</span>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            ) : (
                <div className="bg-white rounded-[2rem] shadow-sm border border-slate-200 overflow-hidden">
                    <div className="overflow-x-auto custom-scrollbar">
                        <table className="w-full text-left border-collapse min-w-[1000px]">
                            <thead>
                                <tr className="bg-slate-100 border-b border-slate-200">
                                    <th className="px-6 py-4 text-[10px] font-black text-slate-600 uppercase tracking-widest bg-slate-100 sticky left-0 z-10 w-20"># ID</th>
                                    {visibleColumns.map(key => (
                                        <th key={key} className="px-6 py-4 text-[10px] font-black text-slate-600 uppercase tracking-widest border-l border-slate-200 min-w-[150px]">
                                            {getLabel(key)}
                                        </th>
                                    ))}
                                    <th className="px-6 py-4 text-[10px] font-black text-slate-600 uppercase tracking-widest text-right border-l border-slate-200 sticky right-0 bg-slate-100">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredData.map((item, idx) => (
                                    <tr
                                        key={item._id || idx}
                                        className="border-t border-slate-100 hover:bg-blue-50/30 transition-colors cursor-pointer group"
                                        onClick={() => navigate(`/survey-record/${item._id}${assetUid ? `?assetUid=${assetUid}` : ''}`)}
                                    >
                                        <td className="px-6 py-4 font-mono font-bold text-slate-400 text-[9px] bg-white sticky left-0 group-hover:bg-blue-50/50 transition-colors">
                                            {String(item._id).slice(-6)}
                                        </td>
                                        {visibleColumns.map(key => (
                                            <td key={key} className="px-6 py-4 font-bold text-blue-950 text-xs border-l border-slate-50 max-w-[250px] truncate">
                                                {getValueLabel(key, item[key])}
                                            </td>
                                        ))}
                                        <td className="px-6 py-4 text-right sticky right-0 bg-white group-hover:bg-blue-50/50 transition-colors border-l border-slate-50 shadow-[-10px_0_15px_-10px_rgba(0,0,0,0.05)]">
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    navigate(`/survey-record/${item._id}`);
                                                }}
                                                className="px-4 py-1.5 bg-blue-50 text-blue-700 text-[9px] font-black uppercase tracking-widest rounded-lg hover:bg-blue-600 hover:text-white transition-all shadow-sm"
                                            >
                                                View
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
};

export default KoboDataGrid;

