import React, { createContext, useState, useContext } from 'react';

const ContentContext = createContext(null);

export const ContentProvider = ({ children }) => {
    // Mock initial data
    const [news, setNews] = useState([
        {
            id: 1,
            title: 'Annual Industry Conference Announced',
            date: '2025-10-24',
            status: 'Published',
            summary: 'MIDI to host the 5th annual manufacturing conference in Addis Ababa.',
            image: null
        },
        {
            id: 2,
            title: 'New Policy for Import Substitution',
            date: '2025-09-15',
            status: 'Draft',
            summary: 'Government releases new guidelines to support local manufacturers.',
            image: null
        },
        {
            id: 3,
            title: 'Training on Kaizen Philosophy',
            date: '2025-08-05',
            status: 'Published',
            summary: 'Over 500 engineers trained on continuous improvement methodologies.',
            image: null
        },
    ]);

    // Mock Sectors Data
    const [sectors, setSectors] = useState([
        { id: 'textile', name: 'Textile & Apparel', desc: 'From cotton cultivation to fashion, promoting integrated value chains.', subSectors: ['Ginning', 'Spinning', 'Weaving', 'Garment'] },
        { id: 'leather', name: 'Leather & Leather Products', desc: "Enhancing value addition in one of Ethiopia's oldest export sectors.", subSectors: ['Tanning', 'Footwear', 'Leather Goods'] },
        { id: 'metal', name: 'Metal & Engineering', desc: 'Building the foundation for heavy industry and automotive assembly.', subSectors: ['Basic Metal', 'Automotive', 'Machinery'] },
        { id: 'chemical', name: 'Chemical & Construction Inputs', desc: 'Supporting cement, ceramics, and chemical processing industries.', subSectors: ['Cement', 'Paints', 'Fertilizer'] },
        { id: 'food', name: 'Food & Beverage', desc: 'Agro-processing for value addition and export quality assurance.', subSectors: ['Beverage', 'Meat Processing', 'Dairy'] },
        { id: 'pharma', name: 'Pharmaceuticals', desc: 'Ensuring health security through local production of essential medicines.', subSectors: ['Medical Supplies', 'Vaccines'] }
    ]);

    const addNews = (item) => {
        const newItem = { ...item, id: Date.now() };
        setNews([newItem, ...news]);
    };

    const updateNews = (id, updatedItem) => {
        setNews(news.map((item) => (item.id === id ? { ...item, ...updatedItem } : item)));
    };

    const deleteNews = (id) => {
        setNews(news.filter((item) => item.id !== id));
    };

    // Sector Actions
    const addSector = (item) => {
        const newItem = { ...item, id: item.name.toLowerCase().replace(/\s+/g, '-') };
        setSectors([...sectors, newItem]);
    };

    const updateSector = (id, updatedItem) => {
        setSectors(sectors.map((item) => (item.id === id ? { ...item, ...updatedItem } : item)));
    };

    const deleteSector = (id) => {
        setSectors(sectors.filter((item) => item.id !== id));
    };

    return (
        <ContentContext.Provider value={{ news, addNews, updateNews, deleteNews, sectors, addSector, updateSector, deleteSector }}>
            {children}
        </ContentContext.Provider>
    );
};

export const useContent = () => useContext(ContentContext);
