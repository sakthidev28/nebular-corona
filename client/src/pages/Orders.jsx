import { useState, useEffect } from 'react';
import { Package } from 'lucide-react';
import api from '../api/axios';
import LoadingSpinner from '../components/LoadingSpinner';

const statusColors = {
    Processing: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    Shipped: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    Delivered: 'bg-green-500/20 text-green-400 border-green-500/30',
    Cancelled: 'bg-red-500/20 text-red-400 border-red-500/30',
};

const Orders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const { data } = await api.get('/orders/my');
                setOrders(data);
            } catch { /* empty */ }
            setLoading(false);
        };
        fetchOrders();
    }, []);

    if (loading) return <LoadingSpinner />;

    return (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-white mb-8">My Orders</h1>
            {orders.length === 0 ? (
                <div className="text-center py-20">
                    <Package className="w-16 h-16 text-dark-400 mx-auto mb-4" />
                    <p className="text-xl text-dark-300">No orders yet</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {orders.map((order) => (
                        <div key={order._id} className="card p-6 animate-fade-in">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                                <div>
                                    <p className="text-xs text-dark-300 font-mono">#{order._id}</p>
                                    <p className="text-sm text-dark-200">{new Date(order.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                                </div>
                                <span className={`badge border ?{statusColors[order.status]}`}>{order.status}</span>
                            </div>
                            <div className="space-y-2 mb-4">
                                {order.items.map((item, i) => (
                                    <div key={i} className="flex items-center gap-3">
                                        <div className="w-12 h-12 rounded bg-dark-800 overflow-hidden flex-shrink-0">
                                            <img src={item.image || 'https://via.placeholder.com/50'} alt="" className="w-full h-full object-cover" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm text-white truncate">{item.name}</p>
                                            <p className="text-xs text-dark-300">Qty: {item.quantity} × ?{item.price?.toFixed(2)}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="border-t border-dark-600 pt-3 flex justify-between items-center">
                                <span className="text-sm text-dark-200">Total</span>
                                <span className="text-lg font-bold text-white">?{order.totalPrice?.toFixed(2)}</span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Orders;

