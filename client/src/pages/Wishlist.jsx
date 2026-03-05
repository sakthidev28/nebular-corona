import { useState, useEffect } from 'react';
import { Heart } from 'lucide-react';
import api from '../api/axios';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';

const Wishlist = () => {
    const [wishlist, setWishlist] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchWishlist = async () => {
        try {
            const { data } = await api.get('/wishlist');
            setWishlist(data);
        } catch { /* empty */ }
        setLoading(false);
    };

    useEffect(() => { fetchWishlist(); }, []);

    if (loading) return <LoadingSpinner />;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-white mb-8">My Wishlist</h1>
            {wishlist.length === 0 ? (
                <div className="text-center py-20">
                    <Heart className="w-16 h-16 text-dark-400 mx-auto mb-4" />
                    <p className="text-xl text-dark-300">Your wishlist is empty</p>
                </div>
            ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                    {wishlist.map((product) => (
                        <ProductCard key={product._id} product={product} onWishlistChange={fetchWishlist} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default Wishlist;
