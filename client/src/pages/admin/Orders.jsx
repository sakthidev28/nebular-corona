import { useState, useEffect } from 'react';
import api from '../../api/axios';
import { useToast } from '../../context/ToastContext';
import LoadingSpinner from '../../components/LoadingSpinner';
import Pagination from '../../components/Pagination';

const statusColors = {
    Processing: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    Shipped: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    Delivered: 'bg-green-500/20 text-green-400 border-green-500/30',
    Cancelled: 'bg-red-500/20 text-red-400 border-red-500/30',
};

const AdminOrders = () => {
    const { showToast } = useToast();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [pages, setPages] = useState(1);

    const fetchOrders = async () => {
        setLoading(true);
        try {
            const { data } = await api.get(`/orders?page=${page}&limit=15`);
            setOrders(data.orders);
            setPages(data.pages);
        } catch { /* empty */ }
        setLoading(false);
    };

    useEffect(() => { fetchOrders(); }, [page]);

    const updateStatus = async (id, status) => {
        try {
            await api.put(`/orders/${id}/status`, { status });
            showToast(`Order marked as ?{status}`, 'success');
            fetchOrders();
        } catch {
            showToast('Failed to update status', 'error');
        }
    };

    if (loading) return <LoadingSpinner />;

    return (
        <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white mb-6">Orders</h1>
            <div className="card overflow-x-auto">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-dark-600">
                            <th className="text-left text-dark-300 font-medium py-3 px-4">Order ID</th>
                            <th className="text-left text-dark-300 font-medium py-3 px-4">Customer</th>
                            <th className="text-left text-dark-300 font-medium py-3 px-4">Date</th>
                            <th className="text-left text-dark-300 font-medium py-3 px-4">Amount</th>
                            <th className="text-left text-dark-300 font-medium py-3 px-4">Status</th>
                            <th className="text-right text-dark-300 font-medium py-3 px-4">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.map((order) => (
                            <tr key={order._id} className="border-b border-dark-700/50 hover:bg-dark-700/30">
                                <td className="py-3 px-4 text-dark-200 font-mono text-xs">{order._id.slice(-8)}</td>
                                <td className="py-3 px-4 text-white">{order.user?.name || 'N/A'}</td>
                                <td className="py-3 px-4 text-dark-200">{new Date(order.createdAt).toLocaleDateString()}</td>
                                <td className="py-3 px-4 text-white font-medium">₹{order.totalPrice?.toFixed(2)}</td>
                                <td className="py-3 px-4">
                                    <span className={`badge border ?{statusColors[order.status]}`}>{order.status}</span>
                                </td>
                                <td className="py-3 px-4 text-right">
                                    <select
                                        value={order.status}
                                        onChange={(e) => updateStatus(order._id, e.target.value)}
                                        className="bg-dark-700 border border-dark-500 text-dark-50 rounded px-2 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-primary-500"
                                    >
                                        <option value="Processing">Processing</option>
                                        <option value="Shipped">Shipped</option>
                                        <option value="Delivered">Delivered</option>
                                        <option value="Cancelled">Cancelled</option>
                                    </select>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <Pagination page={page} pages={pages} onPageChange={setPage} />
        </div>
    );
};

export default AdminOrders;

