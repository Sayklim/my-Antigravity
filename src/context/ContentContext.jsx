import React, { createContext, useState, useContext } from 'react';

const ContentContext = createContext(null);

export const ContentProvider = ({ children }) => {
    // Initial mock data as fallback
    const initialNews = [
        {
            id: 1,
            title: 'የኢትዮጵያ ታምርት ንቅናቄ በድምቀት ተከበረ',
            date: '2025-10-24',
            status: 'Published',
            summary: 'በዘንድሮው የኢትዮጵያ ታምርት ንቅናቄ ላይ በርካታ አዳዲስ አምራች ኢንዱስትሪዎች ምርቶቻቸውን አስተዋውቀዋል።',
            image: '/images/news/conference.png'
        },
        {
            id: 2,
            title: 'አዲስ የኢንዱስትሪ ፓርክ በድሬዳዋ ተመረቀ',
            date: '2025-09-15',
            status: 'Published',
            summary: 'ለጨርቃጨርቅ እና አልባሳት ምርት ትኩረት የሚሰጠው አዲሱ የድሬዳዋ ኢንዱስትሪ ፓርክ በይፋ ተመረቀ።',
            image: '/images/news/park.png'
        },
        {
            id: 3,
            title: 'የውጭ ምንዛሪ ገቢ በ20% አደገ',
            date: '2025-08-05',
            status: 'Published',
            summary: 'ከማኑፋክቸሪንግ ዘርፍ የሚገኘው የውጭ ምንዛሪ ገቢ ካለፈው ዓመት ጋር ሲነፃፀር በ20 በመቶ ጭማሪ አሳይቷል።',
            image: '/images/news/logistics.png'
        }
    ];

    const initialSectors = [
        {
            id: 'textile',
            name: 'Textile & Apparel',
            desc: 'From cotton cultivation to fashion, promoting integrated value chains.',
            image: "https://images.unsplash.com/photo-1558227691-41ea78d1f631?q=80&w=2000&auto=format&fit=crop",
            subSectors: ['Ginning', 'Spinning', 'Weaving', 'Garment'],
            stats: { growth: '8.5%', export: '$120M', jobs: '50K+', projects: '12+' }
        },
        {
            id: 'leather',
            name: 'Leather & Leather Products',
            desc: "Enhancing value addition in one of Ethiopia's oldest export sectors.",
            image: "https://images.unsplash.com/photo-1524383532884-33f01b5acf4c?q=80&w=2000&auto=format&fit=crop",
            subSectors: ['Tanning', 'Footwear', 'Leather Goods'],
            stats: { growth: '6.2%', export: '$85M', jobs: '35K+', projects: '8+' }
        },
        {
            id: 'metal',
            name: 'Metal & Engineering',
            desc: 'Building the foundation for heavy industry and automotive assembly.',
            image: "https://images.unsplash.com/photo-1504917595217-d4dc5f64d041?q=80&w=2000&auto=format&fit=crop",
            subSectors: ['Basic Metal', 'Automotive', 'Machinery'],
            stats: { growth: '12.4%', export: '$45M', jobs: '25K+', projects: '15+' }
        },
        {
            id: 'chemical',
            name: 'Chemical & Construction Inputs',
            desc: 'Supporting cement, ceramics, and chemical processing industries.',
            image: "https://images.unsplash.com/photo-1518152006812-edab29b069ac?q=80&w=2000&auto=format&fit=crop",
            subSectors: ['Cement', 'Paints', 'Fertilizer'],
            stats: { growth: '10.1%', export: '$30M', jobs: '15K+', projects: '10+' }
        },
        {
            id: 'food',
            name: 'Food & Beverage',
            desc: 'Agro-processing for value addition and export quality assurance.',
            image: "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=2000&auto=format&fit=crop",
            subSectors: ['Beverage', 'Meat Processing', 'Dairy'],
            stats: { growth: '15.8%', export: '$210M', jobs: '120K+', projects: '45+' }
        },
        {
            id: 'pharma',
            name: 'Pharmaceuticals',
            desc: 'Ensuring health security through local production of essential medicines.',
            image: "https://images.unsplash.com/photo-1587854692152-cbe660dbbb88?q=80&w=2000&auto=format&fit=crop",
            subSectors: ['Medical Supplies', 'Vaccines'],
            stats: { growth: '18.2%', export: '$15M', jobs: '5K+', projects: '4+' }
        }
    ];

    // Load from localStorage or use defaults
    const [news, setNews] = useState(() => {
        const saved = localStorage.getItem('midi_news');
        return saved ? JSON.parse(saved) : initialNews;
    });

    const [sectors, setSectors] = useState(() => {
        const saved = localStorage.getItem('midi_sectors');
        return saved ? JSON.parse(saved) : initialSectors;
    });

    // Helper to sync with localStorage
    const syncNews = (data) => {
        setNews(data);
        localStorage.setItem('midi_news', JSON.stringify(data));
    };

    const syncSectors = (data) => {
        setSectors(data);
        localStorage.setItem('midi_sectors', JSON.stringify(data));
    };

    const addNews = (item) => {
        const newItem = { ...item, id: Date.now() };
        syncNews([newItem, ...news]);
    };

    const updateNews = (id, updatedItem) => {
        syncNews(news.map((item) => (item.id === id ? { ...item, ...updatedItem } : item)));
    };

    const deleteNews = (id) => {
        syncNews(news.filter((item) => item.id !== id));
    };

    // Sector Actions
    const addSector = (item) => {
        const newItem = {
            ...item,
            id: item.name.toLowerCase().replace(/\s+/g, '-'),
            subSectors: item.subSectors || [],
            stats: item.stats || { growth: '0%', export: '$0', jobs: '0', projects: '0' }
        };
        syncSectors([...sectors, newItem]);
    };

    const updateSector = (id, updatedItem) => {
        syncSectors(sectors.map((item) => (item.id === id ? { ...item, ...updatedItem } : item)));
    };

    const deleteSector = (id) => {
        syncSectors(sectors.filter((item) => item.id !== id));
    };

    return (
        <ContentContext.Provider value={{ news, addNews, updateNews, deleteNews, sectors, addSector, updateSector, deleteSector }}>
            {children}
        </ContentContext.Provider>
    );
};

export const useContent = () => useContext(ContentContext);
