import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X } from 'lucide-react';
import api from '../api/axios';
import ProductCard from '../components/ProductCard';
import Pagination from '../components/Pagination';
import LoadingSpinner from '../components/LoadingSpinner';

const CATEGORIES = ['Electronics', 'Clothing', 'Home & Kitchen', 'Books', 'Sports', 'Beauty', 'Toys', 'Other'];
const SORT_OPTIONS = [
    { value: 'newest', label: 'Newest' },
    { value: 'price_asc', label: 'Price: Low → High' },
    { value: 'price_desc', label: 'Price: High → Low' },
    { value: 'rating', label: 'Top Rated' },
];

const Products = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [pages, setPages] = useState(1);
    const [total, setTotal] = useState(0);
    const [showFilters, setShowFilters] = useState(false);

    const search = searchParams.get('search') || '';
    const category = searchParams.get('category') || '';
    const sort = searchParams.get('sort') || 'newest';
    const minPrice = searchParams.get('minPrice') || '';
    const maxPrice = searchParams.get('maxPrice') || '';
    const rating = searchParams.get('rating') || '';

    const [filters, setFilters] = useState({ search, category, sort, minPrice, maxPrice, rating });

    useEffect(() => {
        setFilters({ search, category, sort, minPrice, maxPrice, rating });
    }, [search, category, sort, minPrice, maxPrice, rating]);

    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            try {
                const params = new URLSearchParams();
                params.set('page', page);
                params.set('limit', '12');
                if (filters.search) params.set('search', filters.search);
                if (filters.category) params.set('category', filters.category);
                if (filters.sort) params.set('sort', filters.sort);
                if (filters.minPrice) params.set('minPrice', filters.minPrice);
                if (filters.maxPrice) params.set('maxPrice', filters.maxPrice);
                if (filters.rating) params.set('rating', filters.rating);

                const { data } = await api.get(`/products?${params.toString()}`);
                setProducts(data.products);
                setPages(data.pages);
                setTotal(data.total);
            } catch {
                setProducts([]);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, [page, filters]);

    const applyFilters = () => {
        const params = {};
        Object.entries(filters).forEach(([k, v]) => { if (v) params[k] = v; });
        setSearchParams(params);
        setPage(1);
        setShowFilters(false);
    };

    const clearFilters = () => {
        setFilters({ search: '', category: '', sort: 'newest', minPrice: '', maxPrice: '', rating: '' });
        setSearchParams({});
        setPage(1);
    };

    const hasActiveFilters = category || minPrice || maxPrice || rating || search;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold text-white">
                        {search ? `Results for "${search}"` : 'All Products'}
                    </h1>
                    <p className="text-dark-300 mt-1">{total} products found</p>
                </div>
                <div className="flex items-center gap-3">
                    <select
                        value={filters.sort}
                        onChange={(e) => { setFilters(f => ({ ...f, sort: e.target.value })); setSearchParams(p => { p.set('sort', e.target.value); return p; }); }}
                        className="bg-dark-700 border border-dark-500 text-dark-50 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50"
                    >
                        {SORT_OPTIONS.map((opt) => (
                            <option key={opt.value} value={opt.value}>{opt.label}</option>
                        ))}
                    </select>
                    <button onClick={() => setShowFilters(!showFilters)} className="btn-secondary !py-2 flex items-center gap-2 text-sm">
                        <SlidersHorizontal className="w-4 h-4" />
                        Filters
                        {hasActiveFilters && <span className="w-2 h-2 rounded-full bg-primary-400" />}
                    </button>
                </div>
            </div>

            {/* Filters panel */}
            {showFilters && (
                <div className="card p-6 mb-8 animate-slide-down">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        <div>
                            <label className="text-sm font-medium text-dark-200 mb-1.5 block">Category</label>
                            <select
                                value={filters.category}
                                onChange={(e) => setFilters(f => ({ ...f, category: e.target.value }))}
                                className="input-field !py-2 text-sm"
                            >
                                <option value="">All Categories</option>
                                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="text-sm font-medium text-dark-200 mb-1.5 block">Min Price (?)</label>
                            <input
                                type="number"
                                value={filters.minPrice}
                                onChange={(e) => setFilters(f => ({ ...f, minPrice: e.target.value }))}
                                placeholder="0"
                                className="input-field !py-2 text-sm"
                            />
                        </div>
                        <div>
                            <label className="text-sm font-medium text-dark-200 mb-1.5 block">Max Price (?)</label>
                            <input
                                type="number"
                                value={filters.maxPrice}
                                onChange={(e) => setFilters(f => ({ ...f, maxPrice: e.target.value }))}
                                placeholder="Any"
                                className="input-field !py-2 text-sm"
                            />
                        </div>
                        <div>
                            <label className="text-sm font-medium text-dark-200 mb-1.5 block">Min Rating</label>
                            <select
                                value={filters.rating}
                                onChange={(e) => setFilters(f => ({ ...f, rating: e.target.value }))}
                                className="input-field !py-2 text-sm"
                            >
                                <option value="">Any Rating</option>
                                <option value="4">4★ & above</option>
                                <option value="3">3★ & above</option>
                                <option value="2">2★ & above</option>
                            </select>
                        </div>
                    </div>
                    <div className="flex items-center gap-3 mt-4 pt-4 border-t border-dark-600">
                        <button onClick={applyFilters} className="btn-primary !py-2 text-sm">Apply Filters</button>
                        <button onClick={clearFilters} className="btn-ghost text-sm flex items-center gap-1">
                            <X className="w-4 h-4" /> Clear All
                        </button>
                    </div>
                </div>
            )}

            {/* Products grid */}
            {loading ? (
                <LoadingSpinner />
            ) : products.length === 0 ? (
                <div className="text-center py-20">
                    <p className="text-xl text-dark-300 mb-4">No products found</p>
                    <button onClick={clearFilters} className="btn-primary">Clear Filters</button>
                </div>
            ) : (
                <>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                        {products.map((p) => <ProductCard key={p._id} product={p} />)}
                    </div>
                    <Pagination page={page} pages={pages} onPageChange={setPage} />
                </>
            )}
        </div>
    );
};

export default Products;

