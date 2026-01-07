import React from 'react';
import { motion } from 'framer-motion';

export const AdminCard = ({ children, className = '', title, action }) => (
    <div className={`bg-white rounded-2xl p-8 shadow-sm border border-gray-100 ${className}`}>
        {title && (
            <div className="flex justify-between items-center border-b border-gray-100 pb-4 mb-6">
                <h3 className="text-xl font-black text-gray-800">{title}</h3>
                {action}
            </div>
        )}
        {children}
    </div>
);

export const AdminInput = ({ label, type = 'text', value, onChange, placeholder, className = '' }) => (
    <div className={className}>
        {label && <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 block">{label}</label>}
        <input
            type={type}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 font-bold text-gray-800 focus:border-blue-400 outline-none transition-all"
        />
    </div>
);

export const AdminTextArea = ({ label, value, onChange, placeholder, className = '', minHeight = '100px' }) => (
    <div className={className}>
        {label && <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 block">{label}</label>}
        <textarea
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className={`w-full bg-white border border-gray-200 rounded-xl px-4 py-3 font-medium text-gray-600 focus:border-blue-400 outline-none transition-all`}
            style={{ minHeight }}
        />
    </div>
);

export const AdminButton = ({ children, onClick, variant = 'primary', icon: Icon, className = '', disabled }) => {
    const variants = {
        primary: 'bg-blue-900 text-white hover:bg-blue-800 shadow-lg',
        secondary: 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50',
        danger: 'bg-red-50 text-red-600 hover:bg-red-100',
        ghost: 'text-gray-500 hover:text-gray-700'
    };

    return (
        <button
            onClick={onClick}
            disabled={disabled}
            className={`${variants[variant]} px-4 py-2 rounded-xl font-bold flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
        >
            {Icon && <Icon size={18} />}
            {children}
        </button>
    );
};
