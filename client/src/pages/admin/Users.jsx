import { useState, useEffect } from 'react';
import api from '../../api/axios';
import LoadingSpinner from '../../components/LoadingSpinner';
import Pagination from '../../components/Pagination';

const AdminUsers = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [pages, setPages] = useState(1);
    const [total, setTotal] = useState(0);

    useEffect(() => {
        const fetchUsers = async () => {
            setLoading(true);
            try {
                const { data } = await api.get(`/admin/users?page=${page}&limit=15`);
                setUsers(data.users);
                setPages(data.pages);
                setTotal(data.total);
            } catch { /* empty */ }
            setLoading(false);
        };
        fetchUsers();
    }, [page]);

    if (loading) return <LoadingSpinner />;

    return (
        <div>
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl sm:text-3xl font-bold text-white">Users</h1>
                <span className="text-sm text-dark-300">{total} total</span>
            </div>
            <div className="card overflow-x-auto">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-dark-600">
                            <th className="text-left text-dark-300 font-medium py-3 px-4">Name</th>
                            <th className="text-left text-dark-300 font-medium py-3 px-4">Email</th>
                            <th className="text-left text-dark-300 font-medium py-3 px-4">Role</th>
                            <th className="text-left text-dark-300 font-medium py-3 px-4">Joined</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user) => (
                            <tr key={user._id} className="border-b border-dark-700/50 hover:bg-dark-700/30">
                                <td className="py-3 px-4 text-white font-medium">{user.name}</td>
                                <td className="py-3 px-4 text-dark-200">{user.email}</td>
                                <td className="py-3 px-4">
                                    <span className={`badge border ?{user.role === 'admin' ? 'bg-purple-500/20 text-purple-400 border-purple-500/30' : 'bg-dark-500/20 text-dark-200 border-dark-500/30'}`}>
                                        {user.role}
                                    </span>
                                </td>
                                <td className="py-3 px-4 text-dark-200">{new Date(user.createdAt).toLocaleDateString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <Pagination page={page} pages={pages} onPageChange={setPage} />
        </div>
    );
};

export default AdminUsers;

