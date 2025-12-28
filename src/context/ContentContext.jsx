import React, { createContext, useState, useContext } from 'react';

const ContentContext = createContext(null);

export const ContentProvider = ({ children }) => {
    // Mock initial data
    const [news, setNews] = useState([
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
        },
        {
            id: 4,
            title: 'የቆዳ ውጤቶች ኤግዚቢሽን በአዲስ አበባ',
            date: '2025-07-20',
            status: 'Published',
            summary: 'ዓለም አቀፍ ደረጃቸውን የጠበቁ የቆዳ ውጤቶች የቀረበበት አውደ ርዕይ በሚሊኒየም አዳራሽ ተከፈተ።',
            image: '/images/news/leather.png'
        },
        {
            id: 5,
            title: 'የምርት ተኪ ስትራቴጂ አበረታች ውጤቶችን አስመዘገበ',
            date: '2025-06-10',
            status: 'Published',
            summary: 'ከውጭ የሚገቡ ምርቶችን በሀገር ውስጥ ምርቶች የመተካት ስራ አበረታች ውጤት እያስገኘ መሆኑ ተገለፀ።',
            image: '/images/news/textile.png'
        },
        {
            id: 6,
            title: 'ለአነስተኛ እና መካከለኛ ኢንተርፕራይዞች የብድር አገልግሎት',
            date: '2025-05-15',
            status: 'Published',
            summary: 'የኢትዮጵያ ልማት ባንክ ለአምራች ኢንዱስትሪዎች የሚሆን አዲስ የብድር መስኮት ይፋ አደረገ።',
            image: '/images/news/conference.png'
        },
        {
            id: 7,
            title: 'የሲሚንቶ ምርትን ለማሳደግ ስምምነት ተፈረመ',
            date: '2025-04-22',
            status: 'Published',
            summary: 'የሀገር ውስጥ የሲሚንቶ ፍላጎትን ለማሟላት የሚያስችል የማስፋፊያ ፕሮጀክት ስምምነት ተፈርሟል።',
            image: '/images/news/park.png'
        },
        {
            id: 8,
            title: 'የቴክኖሎጂ ሽግግር ስልጠና ተጠናቀቀ',
            date: '2025-03-30',
            status: 'Published',
            summary: 'ከኮሪያ ከመጡ ባለሙያዎች ጋር በመተባበር ለኢንጂነሮች የተሰጠው የከፍተኛ ቴክኖሎጂ ስልጠና ተጠናቀቀ።',
            image: '/images/news/conference.png'
        },
        {
            id: 9,
            title: 'አግሮ ፕሮሰሲንግ ፓርኮች ወደ ስራ ገቡ',
            date: '2025-02-14',
            status: 'Published',
            summary: 'የግብርና ምርቶችን እሴት በመጨመር ለውጭ ገበያ የሚያቀርቡ አዳዲስ ፋብሪካዎች ስራ ጀመሩ።',
            image: '/images/news/textile.png'
        }
    ]);

    // Mock Sectors Data
    const [sectors, setSectors] = useState([
        {
            id: 'textile',
            name: 'Textile & Apparel',
            desc: 'From cotton cultivation to fashion, promoting integrated value chains.',
            image: "https://images.unsplash.com/photo-1558227691-41ea78d1f631?q=80&w=2000&auto=format&fit=crop",
            subSectors: ['Ginning', 'Spinning', 'Weaving', 'Garment']
        },
        {
            id: 'leather',
            name: 'Leather & Leather Products',
            desc: "Enhancing value addition in one of Ethiopia's oldest export sectors.",
            image: "https://images.unsplash.com/photo-1524383532884-33f01b5acf4c?q=80&w=2000&auto=format&fit=crop",
            subSectors: ['Tanning', 'Footwear', 'Leather Goods']
        },
        {
            id: 'metal',
            name: 'Metal & Engineering',
            desc: 'Building the foundation for heavy industry and automotive assembly.',
            image: "https://images.unsplash.com/photo-1504917595217-d4dc5f64d041?q=80&w=2000&auto=format&fit=crop",
            subSectors: ['Basic Metal', 'Automotive', 'Machinery']
        },
        {
            id: 'chemical',
            name: 'Chemical & Construction Inputs',
            desc: 'Supporting cement, ceramics, and chemical processing industries.',
            image: "https://images.unsplash.com/photo-1518152006812-edab29b069ac?q=80&w=2000&auto=format&fit=crop",
            subSectors: ['Cement', 'Paints', 'Fertilizer']
        },
        {
            id: 'food',
            name: 'Food & Beverage',
            desc: 'Agro-processing for value addition and export quality assurance.',
            image: "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=2000&auto=format&fit=crop",
            subSectors: ['Beverage', 'Meat Processing', 'Dairy']
        },
        {
            id: 'pharma',
            name: 'Pharmaceuticals',
            desc: 'Ensuring health security through local production of essential medicines.',
            image: "https://images.unsplash.com/photo-1587854692152-cbe660dbbb88?q=80&w=2000&auto=format&fit=crop",
            subSectors: ['Medical Supplies', 'Vaccines']
        }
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
