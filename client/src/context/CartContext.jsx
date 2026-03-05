import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../api/axios';
import { useAuth } from './AuthContext';
import { useToast } from './ToastContext';

const CartContext = createContext(null);

export const useCart = () => {
    const ctx = useContext(CartContext);
    if (!ctx) throw new Error('useCart must be used within CartProvider');
    return ctx;
};

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState({ items: [] });
    const [loading, setLoading] = useState(false);
    const { user } = useAuth();
    const { showToast } = useToast();

    const fetchCart = useCallback(async () => {
        if (!user) {
            setCart({ items: [] });
            return;
        }
        try {
            setLoading(true);
            const { data } = await api.get('/cart');
            setCart(data);
        } catch {
            setCart({ items: [] });
        } finally {
            setLoading(false);
        }
    }, [user]);

    useEffect(() => {
        fetchCart();
    }, [fetchCart]);

    const addToCart = useCallback(async (productId, quantity = 1) => {
        try {
            const { data } = await api.post('/cart', { productId, quantity });
            setCart(data);
            showToast('Added to cart', 'success');
        } catch (err) {
            showToast(err.response?.data?.message || 'Failed to add to cart', 'error');
        }
    }, [showToast]);

    const updateQuantity = useCallback(async (productId, quantity) => {
        try {
            const { data } = await api.put(`/cart/${productId}`, { quantity });
            setCart(data);
        } catch (err) {
            showToast(err.response?.data?.message || 'Failed to update', 'error');
        }
    }, [showToast]);

    const removeFromCart = useCallback(async (productId) => {
        try {
            const { data } = await api.delete(`/cart/${productId}`);
            setCart(data);
            showToast('Removed from cart', 'info');
        } catch (err) {
            showToast(err.response?.data?.message || 'Failed to remove', 'error');
        }
    }, [showToast]);

    const clearCart = useCallback(async () => {
        try {
            await api.delete('/cart');
            setCart({ items: [] });
        } catch { /* ignore */ }
    }, []);

    const cartCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);
    const cartTotal = cart.items.reduce(
        (sum, item) => sum + (item.product?.price || 0) * item.quantity,
        0
    );

    return (
        <CartContext.Provider
            value={{ cart, loading, addToCart, updateQuantity, removeFromCart, clearCart, fetchCart, cartCount, cartTotal }}
        >
            {children}
        </CartContext.Provider>
    );
};
