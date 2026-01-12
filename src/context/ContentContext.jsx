import React, { createContext, useState, useContext, useEffect } from 'react';
import { api } from '../utils/api';

const ContentContext = createContext(null);

export const ContentProvider = ({ children }) => {
    const [news, setNews] = useState([]);
    const [sectors, setSectors] = useState([]);
    const [infoItems, setInfoItems] = useState([]);
    const [downloads, setDownloads] = useState([]);
    const [homeContent, setHomeContent] = useState(null);
    const [aboutContent, setAboutContent] = useState(null);
    const [contactContent, setContactContent] = useState(null);
    const [footerContent, setFooterContent] = useState(null);
    const [sectorsContent, setSectorsContent] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchData = async () => {
        try {
            const [newsData, sectorsData, homeData, aboutData, contactData, footerData, infoData, downloadsData, sectorsContentData] = await Promise.all([
                api.get('/news'),
                api.get('/sectors'),
                api.get('/content/home'),
                api.get('/content/about'),
                api.get('/content/contact'),
                api.get('/content/footer'),
                api.get('/information'),
                api.get('/downloads'),
                api.get('/content/sectors')
            ]);

            setNews(newsData);
            setSectors(sectorsData);
            setHomeContent(homeData);
            setAboutContent(aboutData);
            setContactContent(contactData);
            setFooterContent(footerData);
            setSectorsContent(sectorsContentData);
            setInfoItems(infoData);
            setDownloads(downloadsData);
        } catch (error) {
            console.error("Failed to fetch initial content:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    // Content Actions
    const updateHomeContent = async (section, data) => {
        const newContent = { ...homeContent, [section]: data };
        try {
            await api.post('/content/home', newContent);
            setHomeContent(newContent);
            return true;
        } catch (error) {
            console.error("Failed to update home content:", error);
            return false;
        }
    };

    const saveHomeContent = async (data) => {
        try {
            await api.post('/content/home', data);
            setHomeContent(data);
            return true;
        } catch (error) {
            console.error("Failed to save home content:", error);
            return false;
        }
    };

    const updateAboutContent = async (data) => {
        try {
            await api.post('/content/about', data);
            setAboutContent(data);
            return true;
        } catch (error) {
            console.error("Failed to update about content:", error);
            return false;
        }
    };

    const updateContactContent = async (data) => {
        try {
            await api.post('/content/contact', data);
            setContactContent(data);
            return true;
        } catch (error) {
            console.error("Failed to update contact content:", error);
            return false;
        }
    };

    const updateFooterContent = async (data) => {
        try {
            await api.post('/content/footer', data);
            setFooterContent(data);
            return true;
        } catch (error) {
            console.error("Failed to update footer content:", error);
            return false;
        }
    };

    // News Actions
    const addNews = async (data) => {
        try {
            const formData = new FormData();
            Object.keys(data).forEach(key => {
                if (key === 'image' && data[key] instanceof File) {
                    formData.append('image', data[key]);
                } else {
                    formData.append(key, data[key]);
                }
            });
            const newItem = await api.post('/news', formData);
            setNews(prev => [newItem, ...prev]);
            return true;
        } catch (error) {
            console.error("Failed to add news:", error);
            return false;
        }
    };

    const updateNews = async (id, data) => {
        try {
            const formData = new FormData();
            Object.keys(data).forEach(key => {
                if (key === 'image' && data[key] instanceof File) {
                    formData.append('image', data[key]);
                } else {
                    formData.append(key, data[key]);
                }
            });
            const updatedItem = await api.put(`/news/${id}`, formData);
            setNews(prev => prev.map(item => item.id === id ? updatedItem : item));
            return true;
        } catch (error) {
            console.error("Failed to update news:", error);
            return false;
        }
    };

    const deleteNews = async (id) => {
        try {
            await api.delete(`/news/${id}`);
            setNews(prev => prev.filter(item => item.id !== id));
            return true;
        } catch (error) {
            console.error("Failed to delete news:", error);
            return false;
        }
    };

    // Sector Actions
    const addSector = async (data) => {
        try {
            const formData = new FormData();
            Object.keys(data).forEach(key => {
                if (key === 'stats' || key === 'subSectors') {
                    formData.append(key, JSON.stringify(data[key]));
                } else if (key === 'image' && data[key] instanceof File) {
                    formData.append('image', data[key]);
                } else {
                    formData.append(key, data[key]);
                }
            });

            const newItem = await api.post('/sectors', formData);
            setSectors(prev => [...prev, newItem]);
            return true;
        } catch (error) {
            console.error("Failed to add sector:", error);
            return false;
        }
    };

    const updateSector = async (id, data) => {
        try {
            const formData = new FormData();
            Object.keys(data).forEach(key => {
                if (key === 'stats' || key === 'subSectors') {
                    formData.append(key, JSON.stringify(data[key]));
                } else if (key === 'image' && data[key] instanceof File) {
                    formData.append('image', data[key]);
                } else {
                    formData.append(key, data[key]);
                }
            });

            const updatedItem = await api.put(`/sectors/${id}`, formData);
            setSectors(prev => prev.map(item => item.id === id ? updatedItem : item));
            return true;
        } catch (error) {
            console.error("Failed to update sector:", error);
            return false;
        }
    };

    const deleteSector = async (id) => {
        try {
            await api.delete(`/sectors/${id}`);
            setSectors(prev => prev.filter(item => item.id !== id));
            return true;
        } catch (error) {
            console.error("Failed to delete sector:", error);
            return false;
        }
    };

    // Information Center Actions
    const addInfoItem = async (data) => {
        try {
            const newItem = await api.post('/information', data);
            setInfoItems(prev => [newItem, ...prev]);
            return true;
        } catch (error) {
            console.error("Failed to add info item:", error);
            return false;
        }
    };

    const updateInfoItem = async (id, data) => {
        try {
            const updatedItem = await api.put(`/information/${id}`, data);
            setInfoItems(prev => prev.map(item => item.id === id ? updatedItem : item));
            return true;
        } catch (error) {
            console.error("Failed to update info item:", error);
            return false;
        }
    };

    const deleteInfoItem = async (id) => {
        try {
            await api.delete(`/information/${id}`);
            setInfoItems(prev => prev.filter(item => item.id !== id));
            return true;
        } catch (error) {
            console.error("Failed to delete info item:", error);
            return false;
        }
    };

    // Download Actions
    const addDownload = async (data) => {
        try {
            const newItem = await api.post('/downloads', data);
            setDownloads(prev => [newItem, ...prev]);
            return true;
        } catch (error) {
            console.error("Failed to add download:", error);
            return false;
        }
    };

    const updateDownload = async (id, data) => {
        try {
            const updatedItem = await api.put(`/downloads/${id}`, data);
            setDownloads(prev => prev.map(item => item.id === id ? updatedItem : item));
            return true;
        } catch (error) {
            console.error("Failed to update download:", error);
            return false;
        }
    };

    const deleteDownload = async (id) => {
        try {
            await api.delete(`/downloads/${id}`);
            setDownloads(prev => prev.filter(item => item.id !== id));
            return true;
        } catch (error) {
            console.error("Failed to delete download:", error);
            return false;
        }
    };

    return (
        <ContentContext.Provider value={{
            news, addNews, updateNews, deleteNews,
            sectors, addSector, updateSector, deleteSector,
            infoItems, addInfoItem, updateInfoItem, deleteInfoItem,
            downloads, addDownload, updateDownload, deleteDownload,
            homeContent, updateHomeContent, saveHomeContent,
            aboutContent, updateAboutContent,
            contactContent, updateContactContent,
            footerContent, updateFooterContent,
            sectorsContent,
            loading
        }}>
            {!loading && children}
        </ContentContext.Provider>
    );
};

export const useContent = () => useContext(ContentContext);
