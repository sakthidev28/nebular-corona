import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../api/axios';
import { useToast } from './ToastContext';

const AuthContext = createContext(null);

export const useAuth = () => {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used within AuthProvider');
    return ctx;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('user') || 'null'));
    const [loading, setLoading] = useState(true);
    const { showToast } = useToast();

    useEffect(() => {
        const checkAuth = async () => {
            const tokens = JSON.parse(localStorage.getItem('tokens') || '{}');
            if (tokens.accessToken) {
                try {
                    const { data } = await api.get('/auth/me');
                    setUser(data);
                    localStorage.setItem('user', JSON.stringify(data));
                } catch {
                    localStorage.removeItem('user');
                    localStorage.removeItem('tokens');
                    setUser(null);
                }
            }
            setLoading(false);
        };
        checkAuth();
    }, []);

    const login = useCallback(async (email, password) => {
        const { data } = await api.post('/auth/login', { email, password });
        const { accessToken, refreshToken, ...userData } = data;
        localStorage.setItem('tokens', JSON.stringify({ accessToken, refreshToken }));
        localStorage.setItem('user', JSON.stringify(userData));
        setUser(userData);
        showToast('Welcome back!', 'success');
        return userData;
    }, [showToast]);

    const register = useCallback(async (name, email, password) => {
        const { data } = await api.post('/auth/register', { name, email, password });
        const { accessToken, refreshToken, ...userData } = data;
        localStorage.setItem('tokens', JSON.stringify({ accessToken, refreshToken }));
        localStorage.setItem('user', JSON.stringify(userData));
        setUser(userData);
        showToast('Account created successfully!', 'success');
        return userData;
    }, [showToast]);

    const logout = useCallback(async () => {
        try {
            await api.post('/auth/logout');
        } catch { /* ignore */ }
        localStorage.removeItem('tokens');
        localStorage.removeItem('user');
        setUser(null);
        showToast('Logged out', 'info');
    }, [showToast]);

    return (
        <AuthContext.Provider value={{ user, loading, login, register, logout, isAdmin: user?.role === 'admin' }}>
            {children}
        </AuthContext.Provider>
    );
};
