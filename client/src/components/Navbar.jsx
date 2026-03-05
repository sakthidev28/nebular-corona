import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Heart, User, LogOut, LayoutDashboard, Menu, X, Search, Store } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = () => {
    const { user, logout, isAdmin } = useAuth();
    const { cartCount } = useCart();
    const [open, setOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
            setSearchQuery('');
            setOpen(false);
        }
    };

    return (
        <nav className="glass sticky top-0 z-50 border-b border-dark-500/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2 group">
                        <Store className="w-7 h-7 text-primary-400 group-hover:text-primary-300 transition-colors" />
                        <span className="text-xl font-bold gradient-text hidden sm:inline">Nebular Corona</span>
                    </Link>

                    {/* Search – Desktop */}
                    <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md mx-8">
                        <div className="relative w-full">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-300" />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search products..."
                                className="w-full bg-dark-700 border border-dark-500 rounded-lg pl-10 pr-4 py-2 text-sm text-dark-50 placeholder-dark-300 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all"
                            />
                        </div>
                    </form>

                    {/* Desktop nav */}
                    <div className="hidden md:flex items-center gap-1">
                        <Link to="/products" className="btn-ghost text-sm">Products</Link>
                        {user ? (
                            <>
                                <Link to="/wishlist" className="btn-ghost text-sm relative">
                                    <Heart className="w-5 h-5" />
                                </Link>
                                <Link to="/cart" className="btn-ghost text-sm relative">
                                    <ShoppingCart className="w-5 h-5" />
                                    {cartCount > 0 && (
                                        <span className="absolute -top-1 -right-1 bg-primary-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                                            {cartCount}
                                        </span>
                                    )}
                                </Link>
                                <Link to="/orders" className="btn-ghost text-sm">Orders</Link>
                                {isAdmin && (
                                    <Link to="/admin" className="btn-ghost text-sm">
                                        <LayoutDashboard className="w-5 h-5" />
                                    </Link>
                                )}
                                <div className="flex items-center gap-2 ml-2 pl-2 border-l border-dark-500">
                                    <span className="text-sm text-dark-200">{user.name}</span>
                                    <button onClick={logout} className="btn-ghost text-sm p-2">
                                        <LogOut className="w-4 h-4" />
                                    </button>
                                </div>
                            </>
                        ) : (
                            <div className="flex items-center gap-2 ml-2">
                                <Link to="/login" className="btn-ghost text-sm">Login</Link>
                                <Link to="/register" className="btn-primary text-sm !py-2 !px-4">Sign Up</Link>
                            </div>
                        )}
                    </div>

                    {/* Mobile menu toggle */}
                    <button onClick={() => setOpen(!open)} className="md:hidden btn-ghost p-2">
                        {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>

                {/* Mobile menu */}
                {open && (
                    <div className="md:hidden pb-4 animate-slide-down border-t border-dark-500/30 mt-2 pt-4">
                        <form onSubmit={handleSearch} className="mb-3">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-300" />
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder="Search products..."
                                    className="w-full bg-dark-700 border border-dark-500 rounded-lg pl-10 pr-4 py-2.5 text-sm text-dark-50 placeholder-dark-300 focus:outline-none focus:ring-2 focus:ring-primary-500/50"
                                />
                            </div>
                        </form>
                        <div className="flex flex-col gap-1">
                            <Link to="/products" onClick={() => setOpen(false)} className="btn-ghost text-sm">Products</Link>
                            {user ? (
                                <>
                                    <Link to="/wishlist" onClick={() => setOpen(false)} className="btn-ghost text-sm flex items-center gap-2">
                                        <Heart className="w-4 h-4" /> Wishlist
                                    </Link>
                                    <Link to="/cart" onClick={() => setOpen(false)} className="btn-ghost text-sm flex items-center gap-2">
                                        <ShoppingCart className="w-4 h-4" /> Cart ({cartCount})
                                    </Link>
                                    <Link to="/orders" onClick={() => setOpen(false)} className="btn-ghost text-sm">Orders</Link>
                                    {isAdmin && (
                                        <Link to="/admin" onClick={() => setOpen(false)} className="btn-ghost text-sm flex items-center gap-2">
                                            <LayoutDashboard className="w-4 h-4" /> Dashboard
                                        </Link>
                                    )}
                                    <button onClick={() => { logout(); setOpen(false); }} className="btn-ghost text-sm text-left flex items-center gap-2">
                                        <LogOut className="w-4 h-4" /> Logout
                                    </button>
                                </>
                            ) : (
                                <>
                                    <Link to="/login" onClick={() => setOpen(false)} className="btn-ghost text-sm">Login</Link>
                                    <Link to="/register" onClick={() => setOpen(false)} className="btn-primary text-sm text-center">Sign Up</Link>
                                </>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
