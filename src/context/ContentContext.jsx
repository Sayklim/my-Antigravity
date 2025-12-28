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

    const initialHomeContent = {
        hero: [
            {
                id: 1,
                title: "የኢትዮጵያን የአምራች ዘርፍ እናዘምናለን",
                subtitle: "በቴክኖሎጂ ሽግግር እና በፈጠራ የሀገራችንን የኢንዱስትሪ አቅም ወደ ላቀ ደረጃ እናሸጋግራለን።",
                image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop",
                cta: "ተጨማሪ ያንብቡ",
                secondaryCta: "አገልግሎቶቻችን",
                link: "/about",
                secondaryLink: "/sectors"
            },
            {
                id: 2,
                title: "ለትውልድ የሚተርፍ የኢንዱስትሪ መሰረት",
                subtitle: "ዘላቂነት ያለው እና ለአከባቢ ጥበቃ ትኩረት የሚሰጥ የአመራረት ስርዓትን በመዘርጋት ተወዳዳሪነታችንን እናረጋግጣለን።",
                image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop",
                cta: "ዘርፎችን ይጎብኙ",
                secondaryCta: "ያግኙን",
                link: "/sectors",
                secondaryLink: "/contact"
            },
            {
                id: 3,
                title: "ዲጂታል ትራንስፎርሜሽን በኢንዱስትሪው",
                subtitle: "ስማርት ኢንዱስትሪዎችን በመገንባት እና ዲጂታል አሰራርን በማስፈን ቅልጥፍናን እናሳድጋለን።",
                image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop",
                cta: "ተነሳሽነታችን",
                secondaryCta: "ዜናዎች",
                link: "/digital-reform",
                secondaryLink: "/news"
            }
        ],
        impact: [
            {
                title: "የቴክኒክ የማማከር አገልግሎት",
                description: "የአምራች ኢንዱስትሪዎችን የማምረት አቅም ለማሳደግ እና የቴክኖሎጂ ሽግግርን ለማቀላጠፍ የምንሰጠው የባለሙያ ድጋፍ።",
                impact: "20% የምርት ብክነት ቅናሽ",
                image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=2070&auto=format&fit=crop"
            },
            {
                title: "የላቦራቶሪ ምርመራ እና ለይቶ ማወቅ",
                description: "የምርቶችን ጥራት በአለም አቀፍ ደረጃ በመፈተሽ እና ደረጃውን የጠበቀ መሆኑን በማረጋገጥ የኤክስፖርት ብቃትን እናሳድጋለን።",
                impact: "ዓለም አቀፍ የጥራት ዕውቅና",
                image: "https://images.unsplash.com/photo-1581093196277-9f608109ca46?q=80&w=2070&auto=format&fit=crop"
            },
            {
                title: "የኢንዱስትሪ ክህሎት እና አቅም ግንባታ",
                description: "በዘርፉ ያለውን የክህሎት ክፍተት ለመሙላት ተግባር ተኮር ስልጠናዎችን በመስጠት ብቁ የሰው ኃይል እናመርታለን።",
                impact: "5,000+ የሰለጠኑ ባለሙያዎች",
                image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=2069&auto=format&fit=crop"
            },
            {
                title: "የኢንቨስትመንት ድጋፍ እና ማቆያ",
                description: "አዳዲስ ኢንቨስተሮች ወደ ተግባር እንዲገቡ እና የነባር አምራቾች ተግዳሮቶች እንዲፈቱ አስፈላጊውን የመረጃ እና የቴክኒክ ድጋፍ መስጠት።",
                impact: "ፈጣን የኢንቨስትመንት ሽግግር",
                image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=2070&auto=format&fit=crop"
            }
        ],
        digital: {
            title: "በዲጂታል ሽግግር የአምራች ዘርፉን ማዘመን",
            subtitle: "የኢንዱስትሪ 4.0 አብዮትን በመቀላቀል፣ የአይኦቲ (IoT) እና የቢግ ዳታ ቴክኖሎጂዎችን በመጠቀም ምርታማነትን ወደ አዲስ ምዕራፍ እናሸጋግራለን።",
            stats: { target: "Performance Target 2030", value: "90%", label: "Efficiency" }
        },
        partners: [
            { name: "Ministry of Finance", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Seal_of_the_Ministry_of_Finance_of_Ethiopia.svg/512px-Seal_of_the_Ministry_of_Finance_of_Ethiopia.svg.png" },
            { name: "Civil Service Commission", logo: "https://www.csc.gov.et/image/logo.png" },
            { name: "Industrial Parks Development Corporation", logo: "https://ipdc.gov.et/images/logo.png" }
        ]
    };

    // Load from localStorage or use defaults
    const [news, setNews] = useState(() => {
        const saved = localStorage.getItem('midi_news');
        return saved ? JSON.parse(saved) : initialNews;
    });

    const [sectors, setSectors] = useState(() => {
        const saved = localStorage.getItem('midi_sectors');
        return saved ? JSON.parse(saved) : initialSectors;
    });

    const [homeContent, setHomeContent] = useState(() => {
        const saved = localStorage.getItem('midi_home');
        return saved ? JSON.parse(saved) : initialHomeContent;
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

    const syncHomeContent = (data) => {
        setHomeContent(data);
        localStorage.setItem('midi_home', JSON.stringify(data));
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

    // Home Content Actions
    const updateHomeContent = (section, data) => {
        syncHomeContent({ ...homeContent, [section]: data });
    };

    // About Content State
    const initialAboutContent = {
        mission: {
            title: 'ተልዕኮ (Mission)',
            desc: 'በቴክኖሎጂ ሽግግር፣ በኢንቨስትመንት ማስፋፊያ እና በአቅም ግንባታ ዘርፈ ብዙ ድጋፍ በመስጠት የአምራች ኢንዱስትሪው በአለም አቀፍ ደረጃ ተወዳዳሪ እንዲሆን ማስቻል።',
            points: [
                'የዘመናዊ ቴክኖሎጂ ሽግግርን ማፋጠን',
                'የአምራች ዘርፉን የመፈጸም አቅም ማሳደግ',
                'ስትራቴጂካዊ የኢንቨስትመንት ድጋፎችን መስጠት'
            ]
        },
        vision: {
            title: 'ራዕይ (Vision)',
            desc: 'በ2022 የአምራች ኢንዱስትሪው ለሀገሪቱ ኢኮኖሚ መሪ ሚና ሲጫወት እና በአለም አቀፍ ደረጃ ተወዳዳሪ ሆኖ ማየት።',
            points: [
                'አፍሪካዊ ተወዳዳሪነትን ማረጋገጥ',
                'ለኢኮኖሚ መዋቅራዊ ሽግግር መሪ መሆን',
                'የማኑፋክቸሪንግ የላቀ ማዕከል መሆን'
            ]
        },
        values: {
            title: 'መሰረታዊ እሴቶች (Core Values)',
            desc: 'የተቋሙን ግቦች ለማሳካት እና ለተገልጋዮቻችን ጥራት ያለው አገልግሎት ለመስጠት የምንመራባቸው መርሆዎች።',
            points: [
                'ልህቀት (Excellence)',
                'ፈጠራ (Innovation)',
                'ታማኝነት (Integrity)',
                'ትብብር (Collaboration)'
            ]
        },
        pillars: [
            { title: 'የኢንዱስትሪ ልማት', desc: 'የአምራች ዘርፉን አቅም በመገንባት የምርት ጥራትን እና ምርታማነትን ማሳደግ።' },
            { title: 'የቴክኖሎጂ ሽግግር', desc: 'አዳዲስ እና ዘመናዊ ቴክኖሎጂዎችን ወደ ሀገር ውስጥ በማስገባት እና በማላመድ ዘርፉን ማዘመን።' },
            { title: 'የሰው ኃይል ልማት', desc: 'በዘርፉ የተሰማሩ ባለሙያዎችን እውቀት እና ክህሎት በስልጠና ማሳደግ።' }
        ],
        leaders: {
            director: {
                name: 'ዶ/ር መላኩ አለበል',
                title: 'የኢንዱስትሪ ሚኒስትር',
                quote: 'ወደ ኢንዱስትሪ ለውጥ በምናደርገው ጉዞ፣ MIDI ፈጠራ የሚበቅልበትን አካባቢ ለመፍጠር ቁርጠኛ ነው። እንደ ጨርቃጨርቅ፣ ቆዳ እና ኢንጂነሪንግ ባሉ ቁልፍ ዘርፎች ላይ የምናደርገው ትኩረት ለኢኮኖሚ ዕድገት ብቻ ሳይሆን ለሚሊዮን ኢትዮጵያውያን ዘላቂ የኑሮ ዋስትናን ለመፍጠር ጭምር ነው።',
                image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1974&auto=format&fit=crop'
            },
            deputyDirector: {
                name: '',
                title: '',
                quote: '',
                image: ''
            },
            sectorDirector: {
                name: '',
                title: '',
                quote: '',
                image: ''
            }
        }
    };

    const [aboutContent, setAboutContent] = useState(() => {
        const saved = localStorage.getItem('midi_about');
        return saved ? JSON.parse(saved) : initialAboutContent;
    });

    const syncAboutContent = (data) => {
        setAboutContent(data);
        localStorage.setItem('midi_about', JSON.stringify(data));
    };

    const updateAboutContent = (data) => {
        syncAboutContent(data);
    };

    // Contact Content State
    const initialContactContent = {
        hero: {
            subtitle: 'አብረን እንስራ - ያግኙን'
        },
        info: {
            title: 'ከእኛ ጋር ይገናኙ',
            description: 'ተቋማችን ለማንኛውም ጥያቄ፣ አስተያየት ወይም የትብብር ጥያቄ ዝግጁ ነው። በነዚህ አድራሻዎች ሊያገኙን ይችላሉ።'
        },
        contactCards: [
            { title: 'ዋና መሥሪያ ቤት', detail: '4 ኪሎ፣ ቀዳማዊ ኃይለ ሥላሴ ጎዳና፣ አዲስ አበባ፣ ኢትዮጵያ' },
            { title: 'ስልክ ቁጥር', detail: '+251 11 123 4567 / +251 11 123 4568' },
            { title: 'ኢሜይል አድራሻ', detail: 'info@midi.gov.et / support@midi.gov.et' }
        ],
        form: {
            title: 'መልዕክት ይላኩልን'
        }
    };

    const [contactContent, setContactContent] = useState(() => {
        const saved = localStorage.getItem('midi_contact');
        return saved ? JSON.parse(saved) : initialContactContent;
    });

    const syncContactContent = (data) => {
        setContactContent(data);
        localStorage.setItem('midi_contact', JSON.stringify(data));
    };

    const updateContactContent = (data) => {
        syncContactContent(data);
    };

    return (
        <ContentContext.Provider value={{
            news, addNews, updateNews, deleteNews,
            sectors, addSector, updateSector, deleteSector,
            homeContent, updateHomeContent,
            aboutContent, updateAboutContent,
            contactContent, updateContactContent
        }}>
            {children}
        </ContentContext.Provider>
    );
};

export const useContent = () => useContext(ContentContext);
