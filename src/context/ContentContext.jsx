import React, { createContext, useState, useContext, useEffect } from 'react';
import { api } from '../utils/api';

const ContentContext = createContext(null);

// Helper to build FormData while removing "junk" properties
const buildFormData = (data) => {
    const formData = new FormData();
    console.group('📦 Building Form Data');

    Object.keys(data).forEach(key => {
        const value = data[key];

        // 1. Skip obviously relational or technical fields that shouldn't be sent directly
        if (['news', 'comments', 'ratings', '_count', 'sector'].includes(key)) {
            return;
        }

        // 2. Handle File objects (Images)
        if (value instanceof File) {
            console.log(`📎 Appending File: ${key}`, value.name);
            formData.append(key, value);
        }
        // Handle Arrays of Files
        else if (Array.isArray(value) && value[0] instanceof File) {
            console.log(`📎 Appending ${value.length} Files: ${key}`);
            value.forEach(v => formData.append(key, v));
        }
        // 3. Handle null/undefined explicitly - skip them
        else if (value === null || value === undefined || value === 'null' || value === 'undefined') {
            // Do nothing
        }
        // 4. Handle Objects/Arrays (e.g. stats, subSectors, existingImages) -> Stringify
        else if (typeof value === 'object') {
            const str = JSON.stringify(value);
            console.log(`📝 Appending JSON: ${key}`, str);
            formData.append(key, str);
        }
        // 5. Handle standard primitives
        else {
            console.log(`✏️ Appending Value: ${key}`, value);
            formData.append(key, value);
        }
    });

    // Debug: Log all entries
    for (const pair of formData.entries()) {
        console.log('✅ Final FormData Entry:', pair[0], pair[1] instanceof File ? `File(${pair[1].name})` : pair[1]);
    }
    console.groupEnd();
    return formData;
};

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
    const [impactScenarios, setImpactScenarios] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchData = async () => {
        try {
            const endpoints = [
                { key: 'news', url: '/news', setter: setNews, default: [] },
                { key: 'sectors', url: '/sectors', setter: setSectors, default: [] },
                { key: 'home', url: '/content/home', setter: setHomeContent, default: null },
                { key: 'about', url: '/content/about', setter: setAboutContent, default: null },
                { key: 'contact', url: '/content/contact', setter: setContactContent, default: null },
                { key: 'footer', url: '/content/footer', setter: setFooterContent, default: null },
                { key: 'info', url: '/information', setter: setInfoItems, default: [] },
                { key: 'downloads', url: '/downloads', setter: setDownloads, default: [] },
                { key: 'sectorsContent', url: '/content/sectors', setter: setSectorsContent, default: null },
                { key: 'impactScenarios', url: '/impact-scenarios', setter: setImpactScenarios, default: [] }
            ];

            await Promise.all(endpoints.map(async (ep) => {
                try {
                    const data = await api.get(ep.url);
                    if (ep.key === 'impactScenarios') {
                        ep.setter(Array.isArray(data) ? data : []);
                    } else {
                        ep.setter(data || ep.default);
                    }
                } catch (err) {
                    console.error(`Failed to fetch ${ep.key}:`, err);
                    ep.setter(ep.default);
                }
            }));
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
    const addNews = async (item) => {
        try {
            const formData = buildFormData(item);
            const newItem = await api.post('/news', formData);
            setNews(prev => [newItem, ...prev]);
            return true;
        } catch (error) {
            console.error("Error adding news:", error);
            return false;
        }
    };

    const updateNews = async (id, item) => {
        try {
            const formData = buildFormData(item);
            const updatedItem = await api.put(`/news/${id}`, formData);
            setNews(prev => prev.map(n => n.id === parseInt(id) ? updatedItem : n));
            return true;
        } catch (error) {
            console.error("Error updating news:", error);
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
    const addSector = async (sectorData) => {
        try {
            const formData = buildFormData(sectorData);
            const newSector = await api.post('/sectors', formData);
            setSectors(prev => [...prev, newSector]);
            return true;
        } catch (error) {
            console.error("Error adding sector:", error);
            return false;
        }
    };

    const updateSector = async (id, sectorData) => {
        try {
            const formData = buildFormData(sectorData);
            const updatedSector = await api.put(`/sectors/${id}`, formData);
            setSectors(prev => prev.map(s => s.id === id ? updatedSector : s));
            return updatedSector;
        } catch (error) {
            console.error("Error updating sector:", error);
            return null;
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
            const formData = buildFormData(data);
            const newItem = await api.post('/information', formData);
            setInfoItems(prev => [newItem, ...prev]);
            return true;
        } catch (error) {
            console.error("Failed to add info item:", error);
            return false;
        }
    };

    const updateInfoItem = async (id, data) => {
        try {
            const formData = buildFormData(data);
            const updatedItem = await api.put(`/information/${id}`, formData);
            setInfoItems(prev => prev.map(item => item.id === parseInt(id) ? updatedItem : item));
            return true;
        } catch (error) {
            console.error("Failed to update info item:", error);
            return false;
        }
    };

    const deleteInfoItem = async (id) => {
        try {
            await api.delete(`/information/${id}`);
            setInfoItems(prev => prev.filter(item => item.id !== id && item.id !== parseInt(id)));
            return true;
        } catch (error) {
            console.error("Failed to delete info item:", error);
            return false;
        }
    };

    // Impact Scenarios Actions
    const addImpactScenario = async (data) => {
        try {
            const formData = buildFormData(data);
            const newItem = await api.post('/impact-scenarios', formData);
            setImpactScenarios(prev => [newItem, ...prev]);
            return true;
        } catch (error) {
            console.error("Failed to add impact scenario:", error);
            return false;
        }
    };

    const updateImpactScenario = async (id, data) => {
        try {
            const formData = buildFormData(data);
            const updatedItem = await api.put(`/impact-scenarios/${id}`, formData);
            setImpactScenarios(prev => prev.map(item => item.id === parseInt(id) ? updatedItem : item));
            return true;
        } catch (error) {
            console.error("Failed to update impact scenario:", error);
            return false;
        }
    };

    const deleteImpactScenario = async (id) => {
        try {
            await api.delete(`/impact-scenarios/${id}`);
            setImpactScenarios(prev => prev.filter(item => item.id !== id));
            return true;
        } catch (error) {
            console.error("Failed to delete impact scenario:", error);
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
            impactScenarios, addImpactScenario, updateImpactScenario, deleteImpactScenario,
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
