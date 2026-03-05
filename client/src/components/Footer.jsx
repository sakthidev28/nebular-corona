import { Link } from 'react-router-dom';
import { Store, Github, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-dark-800 border-t border-dark-600/50 mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Brand */}
                    <div>
                        <div className="flex items-center gap-2 mb-4">
                            <Store className="w-6 h-6 text-primary-400" />
                            <span className="text-lg font-bold gradient-text">Nebular Corona</span>
                        </div>
                        <p className="text-dark-200 text-sm leading-relaxed">
                            Your premium destination for quality products. Shop the latest trends with confidence.
                        </p>
                    </div>

                    {/* Shop */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">Shop</h3>
                        <ul className="space-y-2">
                            <li><Link to="/products" className="text-dark-200 hover:text-primary-400 text-sm transition-colors">All Products</Link></li>
                            <li><Link to="/products?category=Electronics" className="text-dark-200 hover:text-primary-400 text-sm transition-colors">Electronics</Link></li>
                            <li><Link to="/products?category=Clothing" className="text-dark-200 hover:text-primary-400 text-sm transition-colors">Clothing</Link></li>
                            <li><Link to="/products?category=Home & Kitchen" className="text-dark-200 hover:text-primary-400 text-sm transition-colors">Home & Kitchen</Link></li>
                        </ul>
                    </div>

                    {/* Account */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">Account</h3>
                        <ul className="space-y-2">
                            <li><Link to="/login" className="text-dark-200 hover:text-primary-400 text-sm transition-colors">Login</Link></li>
                            <li><Link to="/register" className="text-dark-200 hover:text-primary-400 text-sm transition-colors">Register</Link></li>
                            <li><Link to="/orders" className="text-dark-200 hover:text-primary-400 text-sm transition-colors">My Orders</Link></li>
                            <li><Link to="/wishlist" className="text-dark-200 hover:text-primary-400 text-sm transition-colors">Wishlist</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">Connect</h3>
                        <div className="flex items-center gap-3">
                            <a href="https://github.com" target="_blank" rel="noreferrer" className="text-dark-200 hover:text-primary-400 transition-colors">
                                <Github className="w-5 h-5" />
                            </a>
                            <a href="mailto:hello@nebularcorona.com" className="text-dark-200 hover:text-primary-400 transition-colors">
                                <Mail className="w-5 h-5" />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-dark-600/50 mt-8 pt-8 text-center">
                    <p className="text-dark-300 text-sm">
                        &copy; {new Date().getFullYear()} Nebular Corona. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
