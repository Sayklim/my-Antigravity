import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);

    useEffect(() => {
        const savedAuth = localStorage.getItem('midi_admin_auth');
        if (savedAuth === 'true') {
            setUser({ username: 'admin', role: 'ADMIN' });
        }
    }, []);

    const login = (username, password) => {
        // Simple mock login for development
        if (username === 'admin' && password === 'admin') {
            const userData = { username: 'admin', role: 'ADMIN' };
            setUser(userData);
            localStorage.setItem('midi_admin_auth', 'true');
            return true;
        }
        return false;
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('midi_admin_auth');
    };

    return (
        <AuthContext.Provider value={{ isLoggedIn: !!user, user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
