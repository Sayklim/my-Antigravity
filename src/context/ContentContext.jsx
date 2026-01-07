import React, { createContext, useState, useContext, useEffect } from 'react';
import { api } from '../utils/api';

const ContentContext = createContext(null);

export const ContentProvider = ({ children }) => {
    const [news, setNews] = useState([]);
    const [sectors, setSectors] = useState([]);
    const [homeContent, setHomeContent] = useState(null);
    const [aboutContent, setAboutContent] = useState(null);
    const [contactContent, setContactContent] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchData = async () => {
        try {
            const [newsData, sectorsData, homeData, aboutData, contactData] = await Promise.all([
                api.get('/news'),
                api.get('/sectors'),
                api.get('/content/home'),
                api.get('/content/about'),
                api.get('/content/contact')
            ]);

            setNews(newsData);
            setSectors(sectorsData);
            setHomeContent(homeData);
            setAboutContent(aboutData);
            setContactContent(contactData);
        } catch (error) {
            console.error("Failed to fetch initial content:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    // News Actions
    const addNews = async (item) => {
        try {
            const newItem = await api.post('/news', item);
            setNews(prev => [newItem, ...prev]);
        } catch (error) {
            console.error("Failed to add news:", error);
        }
    };

    const updateNews = async (id, updatedItem) => {
        try {
            const newItem = await api.put(`/news/${id}`, updatedItem);
            setNews(prev => prev.map(item => item.id === id ? newItem : item));
        } catch (error) {
            console.error("Failed to update news:", error);
        }
    };

    const deleteNews = async (id) => {
        try {
            await api.delete(`/news/${id}`);
            setNews(prev => prev.filter(item => item.id !== id));
        } catch (error) {
            console.error("Failed to delete news:", error);
        }
    };

    // Sector Actions
    const addSector = async (item) => {
        try {
            const newSector = await api.post('/sectors', item);
            setSectors(prev => [...prev, newSector]);
        } catch (error) {
            console.error("Failed to add sector:", error);
        }
    };

    const updateSector = async (id, updatedItem) => {
        try {
            const newSector = await api.put(`/sectors/${id}`, updatedItem);
            setSectors(prev => prev.map(item => item.id === id ? newSector : item));
        } catch (error) {
            console.error("Failed to update sector:", error);
        }
    };

    const deleteSector = async (id) => {
        try {
            await api.delete(`/sectors/${id}`);
            setSectors(prev => prev.filter(item => item.id !== id));
        } catch (error) {
            console.error("Failed to delete sector:", error);
        }
    };

    // Content Actions
    const updateHomeContent = async (section, data) => { // NOTE: 'section' is unused in backend logic if we send whole object.
        // But the previous frontend logic updated parts of the state. 
        // The backend expects the whole JSON for 'home'.
        // So we need to merge it here first or update the API to patch.
        // For simplicity, we merge locally and send full object.

        const newContent = { ...homeContent, [section]: data };
        try {
            await api.post('/content/home', newContent);
            setHomeContent(newContent);
        } catch (error) {
            console.error("Failed to update home content:", error);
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

    return (
        <ContentContext.Provider value={{
            news, addNews, updateNews, deleteNews,
            sectors, addSector, updateSector, deleteSector,
            homeContent, updateHomeContent,
            aboutContent, updateAboutContent,
            contactContent, updateContactContent,
            loading
        }}>
            {!loading && children}
        </ContentContext.Provider>
    );
};

export const useContent = () => useContext(ContentContext);
