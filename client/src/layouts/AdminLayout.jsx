import { Outlet, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Package, ShoppingBag, Users, ArrowLeft } from 'lucide-react';

const navItems = [
    { to: '/admin', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/admin/products', icon: Package, label: 'Products' },
    { to: '/admin/orders', icon: ShoppingBag, label: 'Orders' },
    { to: '/admin/users', icon: Users, label: 'Users' },
];

const AdminLayout = () => {
    const { pathname } = useLocation();

    return (
        <div className="min-h-screen flex bg-dark-900">
            {/* Sidebar */}
            <aside className="w-64 bg-dark-800 border-r border-dark-600/50 flex-shrink-0 hidden lg:flex flex-col">
                <div className="p-6 border-b border-dark-600/50">
                    <h2 className="text-lg font-bold gradient-text">Admin Panel</h2>
                    <p className="text-xs text-dark-300 mt-1">Nebular Corona</p>
                </div>
                <nav className="flex-1 p-4 space-y-1">
                    {navItems.map((item) => {
                        const isActive = pathname === item.to;
                        return (
                            <Link
                                key={item.to}
                                to={item.to}
                                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ?{isActive
                                        ? 'bg-primary-600/20 text-primary-400 border border-primary-500/30'
                                        : 'text-dark-200 hover:text-white hover:bg-dark-700'
                                    }`}
                            >
                                <item.icon className="w-5 h-5" />
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>
                <div className="p-4 border-t border-dark-600/50">
                    <Link to="/" className="flex items-center gap-2 text-dark-300 hover:text-white text-sm transition-colors">
                        <ArrowLeft className="w-4 h-4" />
                        Back to Store
                    </Link>
                </div>
            </aside>

            {/* Mobile Top Bar */}
            <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-dark-800 border-b border-dark-600/50">
                <div className="flex items-center gap-2 p-3 overflow-x-auto">
                    {navItems.map((item) => {
                        const isActive = pathname === item.to;
                        return (
                            <Link
                                key={item.to}
                                to={item.to}
                                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-all ?{isActive ? 'bg-primary-600/20 text-primary-400' : 'text-dark-200 hover:text-white'
                                    }`}
                            >
                                <item.icon className="w-4 h-4" />
                                {item.label}
                            </Link>
                        );
                    })}
                    <Link to="/" className="flex items-center gap-1 px-3 py-2 text-dark-300 hover:text-white text-xs whitespace-nowrap">
                        <ArrowLeft className="w-4 h-4" /> Store
                    </Link>
                </div>
            </div>

            {/* Content */}
            <div className="flex-1 lg:ml-0">
                <div className="p-4 sm:p-6 lg:p-8 lg:pt-8 pt-16">
                    <Outlet />
                </div>
            </div>
        </div>
    );
};

export default AdminLayout;

