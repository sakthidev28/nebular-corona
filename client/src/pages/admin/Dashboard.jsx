import { useState, useEffect } from 'react';
import { IndianRupee, Users, ShoppingBag, Package, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import api from '../../api/axios';
import LoadingSpinner from '../../components/LoadingSpinner';

const COLORS = ['#5c7cfa', '#15aabf', '#12b886', '#f59f00', '#e64980', '#845ef7', '#ff6b6b', '#20c997'];

const StatCard = ({ icon: Icon, label, value, color }) => (
    <div className="card p-5 flex items-center gap-4">
        <div className={`p-3 rounded-xl ?{color}`}>
            <Icon className="w-6 h-6" />
        </div>
        <div>
            <p className="text-sm text-dark-300">{label}</p>
            <p className="text-2xl font-bold text-white">{value}</p>
        </div>
    </div>
);

const AdminDashboard = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const { data } = await api.get('/admin/stats');
                setStats(data);
            } catch { /* empty */ }
            setLoading(false);
        };
        fetchStats();
    }, []);

    if (loading) return <LoadingSpinner />;
    if (!stats) return <p className="text-dark-300">Failed to load stats</p>;

    const monthlyData = stats.monthlySales.map((m) => ({
        name: `${m._id.month}/${m._id.year}`,
        sales: Math.round(m.sales),
        orders: m.orders,
    }));

    return (
        <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white mb-6">Dashboard</h1>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
                <StatCard icon={IndianRupee} label="Total Sales" value={`₹${stats.totalSales.toLocaleString('en-IN')}`} color="bg-green-500/20 text-green-400" />
                <StatCard icon={ShoppingBag} label="Total Orders" value={stats.totalOrders} color="bg-blue-500/20 text-blue-400" />
                <StatCard icon={Users} label="Total Users" value={stats.totalUsers} color="bg-purple-500/20 text-purple-400" />
                <StatCard icon={Package} label="Total Products" value={stats.totalProducts} color="bg-amber-500/20 text-amber-400" />
            </div>

            {/* Charts */}
            <div className="grid lg:grid-cols-2 gap-6 mb-8">
                {/* Monthly Sales */}
                <div className="card p-6">
                    <div className="flex items-center gap-2 mb-6">
                        <TrendingUp className="w-5 h-5 text-primary-400" />
                        <h2 className="text-lg font-semibold text-white">Monthly Sales</h2>
                    </div>
                    {monthlyData.length > 0 ? (
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={monthlyData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#373a40" />
                                <XAxis dataKey="name" stroke="#909296" fontSize={12} />
                                <YAxis stroke="#909296" fontSize={12} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#25262b', border: '1px solid #373a40', borderRadius: '8px', color: '#c1c2c5' }}
                                />
                                <Bar dataKey="sales" fill="#5c7cfa" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    ) : (
                        <p className="text-dark-400 text-center py-12">No sales data yet</p>
                    )}
                </div>

                {/* Category Distribution */}
                <div className="card p-6">
                    <h2 className="text-lg font-semibold text-white mb-6">Category Distribution</h2>
                    {stats.categoryDistribution.length > 0 ? (
                        <ResponsiveContainer width="100%" height={300}>
                            <PieChart>
                                <Pie
                                    data={stats.categoryDistribution}
                                    dataKey="count"
                                    nameKey="_id"
                                    cx="50%"
                                    cy="50%"
                                    outerRadius={100}
                                    label={({ _id, percent }) => `${_id} (${(percent * 100).toFixed(0)}%)`}
                                    labelLine={{ stroke: '#5c5f66' }}
                                >
                                    {stats.categoryDistribution.map((_, i) => (
                                        <Cell key={i} fill={COLORS[i % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#25262b', border: '1px solid #373a40', borderRadius: '8px', color: '#c1c2c5' }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    ) : (
                        <p className="text-dark-400 text-center py-12">No products yet</p>
                    )}
                </div>
            </div>

            {/* Recent Orders */}
            <div className="card p-6">
                <h2 className="text-lg font-semibold text-white mb-4">Recent Orders</h2>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-dark-600">
                                <th className="text-left text-dark-300 font-medium py-3 px-2">Order ID</th>
                                <th className="text-left text-dark-300 font-medium py-3 px-2">Customer</th>
                                <th className="text-left text-dark-300 font-medium py-3 px-2">Amount</th>
                                <th className="text-left text-dark-300 font-medium py-3 px-2">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {stats.recentOrders.map((order) => (
                                <tr key={order._id} className="border-b border-dark-700/50 hover:bg-dark-700/30">
                                    <td className="py-3 px-2 text-dark-200 font-mono text-xs">{order._id.slice(-8)}</td>
                                    <td className="py-3 px-2 text-white">{order.user?.name || 'N/A'}</td>
                                    <td className="py-3 px-2 text-white">₹{order.totalPrice?.toFixed(2)}</td>
                                    <td className="py-3 px-2"><span className="badge bg-primary-500/20 text-primary-400 border border-primary-500/30">{order.status}</span></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;


