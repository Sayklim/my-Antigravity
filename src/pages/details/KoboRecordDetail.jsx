import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, FileText, RefreshCw, AlertCircle, Calendar, ShieldCheck, Download, ExternalLink, Layers } from 'lucide-react';

const KoboRecordDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [record, setRecord] = useState(null);
    const [metadata, setMetadata] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Get assetUid from query string
    const queryParams = new URLSearchParams(window.location.search);
    const assetUid = queryParams.get('assetUid');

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
            const foundRecord = json.results?.find(r => String(r._id) === String(id));

            if (!foundRecord) {
                throw new Error('Record not found');
            }

            setRecord(foundRecord);
            setMetadata(json.metadata || {});
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, [id, assetUid]);

    // Helper to get labels from metadata (duplicated for now, consider refactoring)
    const getLabel = (xmlName, type = 'modal') => {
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

    const getValueLabel = (xmlName, value) => {
        if (value === null || value === undefined) return '';
        if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}/.test(value)) {
            const date = new Date(value);
            if (!isNaN(date.getTime())) return date.toLocaleDateString();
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

    if (loading) {
        return (
            <div className="min-h-screen pt-32 pb-20 flex flex-col items-center justify-center space-y-4 bg-slate-50">
                <div className="w-12 h-12 border-4 border-blue-900 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Loading Survey Record...</p>
            </div>
        );
    }

    if (error || !record) {
        return (
            <div className="min-h-screen pt-32 pb-20 max-w-xl mx-auto text-center bg-slate-50 px-4">
                <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6">
                    <AlertCircle size={40} className="text-red-500" />
                </div>
                <h3 className="text-2xl font-black text-blue-950 mb-4 tracking-tight">Record Error</h3>
                <p className="text-slate-500 mb-8 font-medium leading-relaxed">
                    {error === 'Record not found' ? "We couldn't find the requested survey record. It may have been deleted." : `Error: ${error}`}
                </p>
                <button onClick={() => navigate('/info')} className="px-8 py-3 bg-blue-900 text-white rounded-xl font-black text-xs uppercase tracking-widest hover:bg-blue-800 transition-all shadow-lg">
                    Back to Information Center
                </button>
            </div>
        );
    }

    // Filter and grouping logic
    const EXCLUDED_FIELDS = [
        '_id', '_uuid', '_submission_time', '_validation_status', '_notes', '_status', '_submitted_by', '_tags', '_index',
        'meta/instanceID', 'formhub/uuid', 'start', 'end', 'deviceid', '__version__', '_attachments', '_geolocation', '_xform_id_string'
    ];

    const groupedFields = {};
    const ungroupedFields = [];
    const attachments = record._attachments || [];

    Object.entries(record).forEach(([key, value]) => {
        // Skip excluded technical metadata
        if (EXCLUDED_FIELDS.includes(key) || key.startsWith('_')) return;

        const item = metadata?.survey?.find(s => s.name === key || s.$autoname === key);
        if (item && item.$group$) {
            const group = metadata.survey.find(s => s.name === item.$group$);
            const groupLabel = group ? (Array.isArray(group.label) ? group.label[0] : group.label) : item.$group$;
            if (!groupedFields[groupLabel]) groupedFields[groupLabel] = [];
            groupedFields[groupLabel].push({ key, value });
        } else {
            ungroupedFields.push({ key, value });
        }
    });

    const isImage = (filename) => {
        if (!filename || typeof filename !== 'string') return false;
        return /\.(jpg|jpeg|png|gif|webp)$/i.test(filename);
    };

    const getAttachmentUrl = (filename) => {
        const attachment = attachments.find(a => a.filename.includes(filename));
        return attachment ? attachment.download_url : null;
    };

    return (
        <div className="bg-[#F8FAFC] min-h-screen pt-32 pb-20">
            <div className="max-w-7xl mx-auto px-4">
                {/* Navigation Header */}
                <div className="flex items-center justify-between mb-8">
                    <button
                        onClick={() => navigate(`/info${assetUid ? '?active=Survey Data' : ''}`)}
                        className="group flex items-center gap-3 text-slate-500 hover:text-blue-900 transition-all font-black text-[10px] uppercase tracking-widest"
                    >
                        <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center group-hover:shadow-md group-hover:bg-blue-50 transition-all">
                            <ArrowLeft size={18} />
                        </div>
                        Back to Information
                    </button>

                    <button
                        onClick={() => window.print()}
                        className="px-6 py-3 bg-white border border-slate-200 text-slate-600 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-50 transition-all flex items-center gap-3 shadow-sm"
                    >
                        <Download size={16} />
                        Save PDF
                    </button>
                </div>

                {/* Main Content Card */}
                <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-blue-900/5 border border-slate-100 overflow-hidden">
                    {/* Header Banner - More Compact */}
                    <div className="p-8 md:p-10 bg-slate-900 relative overflow-hidden text-white border-b-4 border-blue-600">
                        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
                            <div>
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="px-3 py-1 bg-blue-600 rounded-lg text-[9px] font-black uppercase tracking-widest">
                                        Data Record
                                    </div>
                                    <div className="text-[10px] font-bold text-slate-400 font-mono">
                                        UUID: {record._uuid?.slice(0, 8)}...
                                    </div>
                                </div>
                                <h1 className="text-3xl md:text-4xl font-black tracking-tight">
                                    {metadata?.form_title ? `${metadata.form_title} - ` : ''}Survey Submission Details
                                </h1>
                            </div>

                            <div className="flex items-center gap-8 py-2 px-6 bg-white/5 rounded-2xl backdrop-blur-sm border border-white/10">
                                <div className="text-left">
                                    <p className="text-[9px] font-black text-blue-400 uppercase tracking-widest mb-1">Submission Date</p>
                                    <p className="font-bold text-sm">{new Date(record._submission_time).toLocaleDateString(undefined, { dateStyle: 'long' })}</p>
                                </div>
                                <div className="w-[1px] h-8 bg-white/10"></div>
                                <div className="text-left">
                                    <p className="text-[9px] font-black text-blue-400 uppercase tracking-widest mb-1">Status</p>
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                                        <p className="font-bold text-sm uppercase tracking-tighter">Verified</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* Subtle patterns */}
                        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-blue-600/10 to-transparent"></div>
                    </div>

                    <div className="flex flex-col lg:flex-row divide-y lg:divide-y-0 lg:divide-x divide-slate-100">
                        {/* Main Submission Data */}
                        <div className="flex-1 p-8 md:p-10 space-y-12">
                            {/* Ungrouped Fields - Compact Grid */}
                            {ungroupedFields.length > 0 && (
                                <section>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                                        {ungroupedFields.map(({ key, value }) => {
                                            const url = getAttachmentUrl(value);
                                            return (
                                                <div key={key} className="space-y-1.5 p-4 rounded-2xl bg-slate-50/50 border border-slate-100/50 hover:bg-white hover:border-blue-100 transition-all">
                                                    <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest block">
                                                        {getLabel(key)}
                                                    </label>
                                                    <div className="font-bold text-blue-950 text-sm leading-snug">
                                                        {url ? (
                                                            isImage(value) ? (
                                                                <div className="mt-2 group relative">
                                                                    <img src={url} alt={key} className="w-full h-32 object-cover rounded-xl shadow-sm cursor-pointer border border-slate-200" onClick={() => window.open(url, '_blank')} />
                                                                    <div className="absolute inset-0 bg-blue-900/60 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl flex items-center justify-center pointer-events-none">
                                                                        <ExternalLink size={16} className="text-white" />
                                                                    </div>
                                                                </div>
                                                            ) : (
                                                                <a href={url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 underline decoration-2 underline-offset-4">
                                                                    <Download size={14} /> {value}
                                                                </a>
                                                            )
                                                        ) : (
                                                            getValueLabel(key, value) || <span className="text-slate-300 italic font-medium">None</span>
                                                        )}
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </section>
                            )}

                            {/* Grouped Sections - Denser Layout */}
                            {Object.entries(groupedFields).map(([groupLabel, fields]) => (
                                <section key={groupLabel}>
                                    <div className="flex items-center gap-4 mb-6">
                                        <h3 className="text-xs font-black text-blue-900 uppercase tracking-[0.2em]">{groupLabel}</h3>
                                        <div className="h-[1px] flex-1 bg-slate-100"></div>
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                                        {fields.map(({ key, value }) => (
                                            <div key={key} className="p-4 rounded-xl border border-slate-50 hover:bg-slate-50 transition-colors">
                                                <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest block mb-1">
                                                    {getLabel(key).split(' > ').pop()}
                                                </label>
                                                <div className="font-bold text-blue-950 text-xs">
                                                    {getValueLabel(key, value) || <span className="text-slate-300 italic">None</span>}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            ))}
                        </div>

                        {/* Sidebar/Attachments Panel (Only if attachments exist) */}
                        {attachments.length > 0 && (
                            <div className="w-full lg:w-80 bg-[#FAFBFC] p-8 md:p-10 space-y-8">
                                <h3 className="text-xs font-black text-blue-950 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                                    <Layers size={14} /> Media & Files
                                </h3>

                                <div className="space-y-4">
                                    {attachments.map((attach, idx) => (
                                        <div key={idx} className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all group">
                                            {isImage(attach.filename) ? (
                                                <div className="aspect-square mb-3 rounded-lg overflow-hidden border border-slate-100">
                                                    <img src={attach.download_url} alt={attach.filename} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                                </div>
                                            ) : (
                                                <div className="w-full h-12 bg-slate-50 rounded-lg flex items-center justify-center text-slate-400 mb-3">
                                                    <FileText size={24} />
                                                </div>
                                            )}
                                            <p className="text-[10px] font-black text-blue-950 truncate mb-1">{attach.filename}</p>
                                            <p className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter mb-4">{(attach.size / 1024 / 1024).toFixed(2)} MB</p>
                                            <a
                                                href={attach.download_url}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="w-full py-2 bg-blue-50 text-blue-600 rounded-lg text-[9px] font-black uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-blue-600 hover:text-white transition-all shadow-sm shadow-blue-900/5"
                                            >
                                                <Download size={12} /> View File
                                            </a>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Footer Info */}
                <div className="mt-12 text-center pointer-events-none opacity-40">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">MIDI Industrial Intelligence • Digital Record System</p>
                </div>
            </div>
        </div>
    );
};

export default KoboRecordDetail;
