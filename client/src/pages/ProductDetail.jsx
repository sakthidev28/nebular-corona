import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { ShoppingCart, Heart, Minus, Plus, Package } from 'lucide-react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import StarRating from '../components/StarRating';
import LoadingSpinner from '../components/LoadingSpinner';

const ProductDetail = () => {
    const { id } = useParams();
    const { user } = useAuth();
    const { addToCart } = useCart();
    const { showToast } = useToast();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [selectedImage, setSelectedImage] = useState(0);
    const [quantity, setQuantity] = useState(1);
    const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' });
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const { data } = await api.get(`/products/${id}`);
                setProduct(data);
            } catch {
                showToast('Product not found', 'error');
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id, showToast]);

    const handleAddToCart = () => {
        if (!user) { showToast('Please login first', 'error'); return; }
        addToCart(product._id, quantity);
    };

    const handleWishlist = async () => {
        if (!user) { showToast('Please login first', 'error'); return; }
        try {
            await api.post('/wishlist', { productId: product._id });
            showToast('Wishlist updated', 'success');
        } catch {
            showToast('Failed to update wishlist', 'error');
        }
    };

    const handleReview = async (e) => {
        e.preventDefault();
        if (!user) { showToast('Please login to review', 'error'); return; }
        setSubmitting(true);
        try {
            await api.post(`/products/${id}/reviews`, reviewForm);
            showToast('Review added!', 'success');
            setReviewForm({ rating: 5, comment: '' });
            const { data } = await api.get(`/products/${id}`);
            setProduct(data);
        } catch (err) {
            showToast(err.response?.data?.message || 'Failed to add review', 'error');
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) return <LoadingSpinner />;
    if (!product) return <div className="text-center py-20 text-dark-300">Product not found</div>;

    const images = product.images?.length ? product.images : [{ url: 'https://via.placeholder.com/600x600?text=No+Image' }];

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
                {/* Images */}
                <div>
                    <div className="aspect-square rounded-xl overflow-hidden bg-dark-800 mb-4">
                        <img src={images[selectedImage]?.url} alt={product.name} className="w-full h-full object-cover" />
                    </div>
                    {images.length > 1 && (
                        <div className="flex gap-3 overflow-x-auto pb-2">
                            {images.map((img, i) => (
                                <button
                                    key={i}
                                    onClick={() => setSelectedImage(i)}
                                    className={`w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 border-2 transition-all ?{i === selectedImage ? 'border-primary-500' : 'border-dark-600 hover:border-dark-400'
                                        }`}
                                >
                                    <img src={img.url} alt="" className="w-full h-full object-cover" />
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Details */}
                <div>
                    <span className="badge bg-primary-600/20 text-primary-400 border border-primary-500/20 mb-3">{product.category}</span>
                    <h1 className="text-2xl sm:text-3xl font-bold text-white mb-3">{product.name}</h1>
                    <div className="flex items-center gap-3 mb-4">
                        <StarRating rating={product.averageRating} />
                        <span className="text-dark-300 text-sm">({product.numReviews} reviews)</span>
                    </div>
                    <p className="text-3xl font-bold text-white mb-6">₹ {product.price?.toFixed(2)}</p>
                    <p className="text-dark-200 leading-relaxed mb-6">{product.description}</p>

                    {/* Stock */}
                    <div className="flex items-center gap-2 mb-6">
                        <Package className="w-4 h-4 text-dark-300" />
                        {product.stock > 0 ? (
                            <span className="text-sm text-accent-emerald font-medium">{product.stock} in stock</span>
                        ) : (
                            <span className="text-sm text-red-400 font-medium">Out of stock</span>
                        )}
                    </div>

                    {/* Quantity & Actions */}
                    {product.stock > 0 && (
                        <>
                            <div className="flex items-center gap-4 mb-6">
                                <span className="text-sm text-dark-200">Quantity:</span>
                                <div className="flex items-center gap-0 border border-dark-500 rounded-lg overflow-hidden">
                                    <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-2 hover:bg-dark-600 transition-colors">
                                        <Minus className="w-4 h-4 text-dark-200" />
                                    </button>
                                    <span className="px-4 py-2 text-white font-medium bg-dark-700 min-w-[3rem] text-center">{quantity}</span>
                                    <button onClick={() => setQuantity(Math.min(product.stock, quantity + 1))} className="p-2 hover:bg-dark-600 transition-colors">
                                        <Plus className="w-4 h-4 text-dark-200" />
                                    </button>
                                </div>
                            </div>
                            <div className="flex gap-3">
                                <button onClick={handleAddToCart} className="btn-primary flex-1 flex items-center justify-center gap-2">
                                    <ShoppingCart className="w-5 h-5" /> Add to Cart
                                </button>
                                <button onClick={handleWishlist} className="btn-secondary !px-4">
                                    <Heart className="w-5 h-5" />
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>

            {/* Reviews */}
            <div className="mt-16 border-t border-dark-600/50 pt-12">
                <h2 className="text-xl font-bold text-white mb-8">Customer Reviews</h2>

                {/* Review form */}
                {user && (
                    <form onSubmit={handleReview} className="card p-6 mb-8">
                        <h3 className="text-lg font-semibold text-white mb-4">Write a Review</h3>
                        <div className="mb-4">
                            <label className="text-sm text-dark-200 mb-2 block">Your Rating</label>
                            <StarRating rating={reviewForm.rating} onRate={(r) => setReviewForm(f => ({ ...f, rating: r }))} interactive />
                        </div>
                        <textarea
                            value={reviewForm.comment}
                            onChange={(e) => setReviewForm(f => ({ ...f, comment: e.target.value }))}
                            placeholder="Share your experience..."
                            rows={3}
                            className="input-field mb-4"
                            required
                        />
                        <button type="submit" disabled={submitting} className="btn-primary">
                            {submitting ? 'Submitting...' : 'Submit Review'}
                        </button>
                    </form>
                )}

                {/* Reviews list */}
                {product.reviews?.length > 0 ? (
                    <div className="space-y-4">
                        {product.reviews.map((review) => (
                            <div key={review._id} className="card p-5">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="font-semibold text-white">{review.name}</span>
                                    <span className="text-xs text-dark-300">{new Date(review.createdAt).toLocaleDateString()}</span>
                                </div>
                                <StarRating rating={review.rating} size="sm" />
                                <p className="text-dark-200 mt-2 text-sm">{review.comment}</p>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-dark-300 text-center py-8">No reviews yet. Be the first to review!</p>
                )}
            </div>
        </div>
    );
};

export default ProductDetail;

