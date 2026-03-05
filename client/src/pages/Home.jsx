import { Link } from 'react-router-dom';
import { ArrowRight, ShoppingBag, Truck, Shield, Sparkles } from 'lucide-react';

const categories = [
    { name: 'Electronics', emoji: '💻', color: 'from-blue-600 to-cyan-500' },
    { name: 'Clothing', emoji: '👕', color: 'from-pink-600 to-rose-500' },
    { name: 'Home & Kitchen', emoji: '🏠', color: 'from-amber-600 to-yellow-500' },
    { name: 'Books', emoji: '📚', color: 'from-green-600 to-emerald-500' },
    { name: 'Sports', emoji: '⚽', color: 'from-orange-600 to-red-500' },
    { name: 'Beauty', emoji: '✨', color: 'from-purple-600 to-violet-500' },
];

const features = [
    { icon: Truck, title: 'Free Shipping', desc: 'On orders over ₹500' },
    { icon: Shield, title: 'Secure Payment', desc: 'Powered by Stripe' },
    { icon: ShoppingBag, title: 'Easy Returns', desc: '30-day return policy' },
    { icon: Sparkles, title: 'Premium Quality', desc: 'Curated products' },
];

const Home = () => {
    return (
        <div>
            {/* Hero */}
            <section className="relative overflow-hidden">
                <div className="absolute inset-0 gradient-bg opacity-20" />
                <div className="absolute inset-0" style={{
                    backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(92, 124, 250, 0.15) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(21, 170, 191, 0.1) 0%, transparent 50%)',
                }} />
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 sm:py-32">
                    <div className="max-w-2xl">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-500/10 border border-primary-500/20 mb-6">
                            <Sparkles className="w-3.5 h-3.5 text-primary-400" />
                            <span className="text-xs font-medium text-primary-300">New Collection Available</span>
                        </div>
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
                            Discover <span className="gradient-text">Premium</span> Products
                        </h1>
                        <p className="text-lg text-dark-200 leading-relaxed mb-8 max-w-lg">
                            Shop top-quality products at unbeatable prices. From electronics to fashion, find everything you need in one place.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-3">
                            <Link to="/products" className="btn-primary flex items-center justify-center gap-2 text-base">
                                Shop Now <ArrowRight className="w-4 h-4" />
                            </Link>
                            <Link to="/products?sort=newest" className="btn-secondary flex items-center justify-center gap-2 text-base">
                                Latest Arrivals
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="border-y border-dark-600/50 bg-dark-800/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                        {features.map((f) => (
                            <div key={f.title} className="flex items-center gap-3">
                                <div className="p-2.5 rounded-lg bg-primary-600/10 border border-primary-500/20">
                                    <f.icon className="w-5 h-5 text-primary-400" />
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-white">{f.title}</p>
                                    <p className="text-xs text-dark-300">{f.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Categories */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h2 className="text-2xl sm:text-3xl font-bold text-white">Shop by Category</h2>
                        <p className="text-dark-300 mt-1">Find what you're looking for</p>
                    </div>
                    <Link to="/products" className="btn-ghost text-sm flex items-center gap-1">
                        View All <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                    {categories.map((cat) => (
                        <Link
                            key={cat.name}
                            to={`/products?category=${encodeURIComponent(cat.name)}`}
                            className="group relative overflow-hidden rounded-xl p-6 text-center transition-all hover:scale-105"
                        >
                            <div className={`absolute inset-0 bg-gradient-to-br ?{cat.color} opacity-20 group-hover:opacity-30 transition-opacity`} />
                            <div className="relative">
                                <span className="text-3xl mb-3 block">{cat.emoji}</span>
                                <p className="text-sm font-semibold text-white">{cat.name}</p>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            {/* CTA */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
                <div className="relative overflow-hidden rounded-2xl gradient-bg p-8 sm:p-12">
                    <div className="absolute inset-0 opacity-10" style={{
                        backgroundImage: 'radial-gradient(circle at 100% 0%, white 0%, transparent 50%)',
                    }} />
                    <div className="relative text-center max-w-lg mx-auto">
                        <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">Ready to Start Shopping?</h3>
                        <p className="text-white/70 mb-6">Create an account today and get access to exclusive deals and personalized recommendations.</p>
                        <Link to="/register" className="inline-flex items-center gap-2 bg-white text-primary-700 font-semibold py-3 px-8 rounded-lg hover:bg-white/90 transition-all active:scale-[0.98]">
                            Get Started <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;

