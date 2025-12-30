import React, { useState, useEffect } from 'react';
import { X, Plus, Trash2 } from 'lucide-react';

const SectorEditor = ({ isOpen, onClose, onSave, initialData }) => {
    const [formData, setFormData] = useState({
        name: '',
        desc: '',
        subSectors: []
    });
    const [newSubSector, setNewSubSector] = useState('');

    useEffect(() => {
        if (initialData) {
            setFormData(initialData);
        } else {
            setFormData({
                name: '',
                desc: '',
                subSectors: []
            });
        }
    }, [initialData, isOpen]);

    const handleAddSubSector = () => {
        if (newSubSector.trim()) {
            setFormData({ ...formData, subSectors: [...formData.subSectors, newSubSector.trim()] });
            setNewSubSector('');
        }
    };

    const handleRemoveSubSector = (index) => {
        setFormData({ ...formData, subSectors: formData.subSectors.filter((_, i) => i !== index) });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(formData);
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
                <div className="flex justify-between items-center p-6 border-b">
                    <h2 className="text-xl font-bold text-gray-800">{initialData ? 'Edit Sector' : 'Add Sector'}</h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
                        <X size={24} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Sector Name</label>
                        <input
                            type="text"
                            required
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                        <textarea
                            rows="3"
                            required
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                            value={formData.desc}
                            onChange={(e) => setFormData({ ...formData, desc: e.target.value })}
                        ></textarea>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Sub-Sectors / Focus Areas</label>
                        <div className="flex space-x-2 mb-3">
                            <input
                                type="text"
                                className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                                placeholder="e.g. Ginning"
                                value={newSubSector}
                                onChange={(e) => setNewSubSector(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddSubSector())}
                            />
                            <button
                                type="button"
                                onClick={handleAddSubSector}
                                className="bg-gray-100 hover:bg-gray-200 text-gray-800 p-2 rounded-md"
                            >
                                <Plus size={20} />
                            </button>
                        </div>

                        <div className="space-y-2 max-h-40 overflow-y-auto bg-gray-50 p-3 rounded-md border border-gray-200">
                            {formData.subSectors.length === 0 && <span className="text-gray-400 text-sm italic">No sub-sectors added yet.</span>}
                            {formData.subSectors.map((sub, index) => (
                                <div key={index} className="flex justify-between items-center bg-white p-2 rounded shadow-sm">
                                    <span className="text-sm text-gray-700">{sub}</span>
                                    <button type="button" onClick={() => handleRemoveSubSector(index)} className="text-red-500 hover:text-red-700">
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="flex justify-end space-x-3 pt-6 border-t">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 bg-blue-900 text-white rounded-md hover:bg-blue-800"
                        >
                            {initialData ? 'Update Sector' : 'Add Sector'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default SectorEditor;
