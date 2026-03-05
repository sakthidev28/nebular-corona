import { Link } from 'react-router-dom';
import { Star, Heart, ShoppingCart } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import api from '../api/axios';
import { useState } from 'react';

const ProductCard = ({ product, onWishlistChange }) => {
    const { user } = useAuth();
    const { addToCart } = useCart();
    const { showToast } = useToast();
    const [wishlisted, setWishlisted] = useState(false);

    const toggleWishlist = async (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (!user) {
            showToast('Please login to add to wishlist', 'error');
            return;
        }
        try {
            await api.post('/wishlist', { productId: product._id });
            setWishlisted(!wishlisted);
            showToast(wishlisted ? 'Removed from wishlist' : 'Added to wishlist', 'success');
            onWishlistChange?.();
        } catch {
            showToast('Failed to update wishlist', 'error');
        }
    };

    const handleAddToCart = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (!user) {
            showToast('Please login to add to cart', 'error');
            return;
        }
        addToCart(product._id);
    };

    const imgUrl = product.images?.[0]?.url || 'https://via.placeholder.com/400x400?text=No+Image';

    return (
        <Link to={`/products/${product._id}`} className="card group animate-fade-in">
            <div className="relative overflow-hidden aspect-square bg-dark-800">
                <img
                    src={imgUrl}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {product.stock === 0 && (
                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                        <span className="badge bg-red-600 text-white text-sm">Out of Stock</span>
                    </div>
                )}
                <button
                    onClick={toggleWishlist}
                    className="absolute top-3 right-3 p-2 rounded-full bg-dark-800/80 backdrop-blur-sm border border-dark-500/30 hover:bg-dark-700 transition-all opacity-0 group-hover:opacity-100"
                >
                    <Heart className={`w-4 h-4 ?{wishlisted ? 'fill-red-500 text-red-500' : 'text-dark-200'}`} />
                </button>
            </div>
            <div className="p-4">
                <p className="text-xs text-primary-400 font-medium mb-1">{product.category}</p>
                <h3 className="text-white font-semibold truncate mb-2 group-hover:text-primary-300 transition-colors">{product.name}</h3>
                <div className="flex items-center gap-1 mb-3">
                    {[...Array(5)].map((_, i) => (
                        <Star
                            key={i}
                            className={`w-3.5 h-3.5 ?{i < Math.round(product.averageRating) ? 'fill-amber-400 text-amber-400' : 'text-dark-400'}`}
                        />
                    ))}
                    <span className="text-xs text-dark-300 ml-1">({product.numReviews})</span>
                </div>
                <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-white">₹{product.price?.toFixed(2)}</span>
                    <button
                        onClick={handleAddToCart}
                        disabled={product.stock === 0}
                        className="p-2.5 rounded-lg bg-primary-600 hover:bg-primary-700 text-white transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                        <ShoppingCart className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </Link>
    );
};

export default ProductCard;

