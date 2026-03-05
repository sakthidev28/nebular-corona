import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import LoadingSpinner from '../components/LoadingSpinner';

const Cart = () => {
    const { cart, loading, updateQuantity, removeFromCart, cartTotal } = useCart();
    const navigate = useNavigate();

    if (loading) return <LoadingSpinner />;

    if (cart.items.length === 0) {
        return (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 text-center">
                <ShoppingBag className="w-16 h-16 text-dark-400 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-white mb-2">Your cart is empty</h2>
                <p className="text-dark-300 mb-6">Start shopping to add products to your cart</p>
                <Link to="/products" className="btn-primary inline-flex items-center gap-2">
                    Browse Products <ArrowRight className="w-4 h-4" />
                </Link>
            </div>
        );
    }

    const shippingPrice = cartTotal > 500 ? 0 : 49;
    const taxPrice = Math.round(cartTotal * 0.18 * 100) / 100;
    const totalPrice = Math.round((cartTotal + shippingPrice + taxPrice) * 100) / 100;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-white mb-8">Shopping Cart</h1>

            <div className="grid lg:grid-cols-3 gap-8">
                {/* Cart items */}
                <div className="lg:col-span-2 space-y-4">
                    {cart.items.map((item) => (
                        <div key={item.product?._id || item._id} className="card p-4 flex gap-4 animate-fade-in">
                            <Link to={`/products/${item.product?._id}`} className="w-24 h-24 rounded-lg overflow-hidden bg-dark-800 flex-shrink-0">
                                <img
                                    src={item.product?.images?.[0]?.url || 'https://via.placeholder.com/100'}
                                    alt={item.product?.name}
                                    className="w-full h-full object-cover"
                                />
                            </Link>
                            <div className="flex-1 min-w-0">
                                <Link to={`/products/${item.product?._id}`} className="text-white font-semibold hover:text-primary-400 transition-colors truncate block">
                                    {item.product?.name}
                                </Link>
                                <p className="text-primary-400 font-bold mt-1">₹{item.product?.price?.toFixed(2)}</p>
                                <div className="flex items-center justify-between mt-3">
                                    <div className="flex items-center gap-0 border border-dark-500 rounded-lg overflow-hidden">
                                        <button onClick={() => updateQuantity(item.product?._id, Math.max(1, item.quantity - 1))} className="p-1.5 hover:bg-dark-600">
                                            <Minus className="w-3.5 h-3.5 text-dark-200" />
                                        </button>
                                        <span className="px-3 py-1.5 text-sm text-white bg-dark-700">{item.quantity}</span>
                                        <button onClick={() => updateQuantity(item.product?._id, item.quantity + 1)} className="p-1.5 hover:bg-dark-600">
                                            <Plus className="w-3.5 h-3.5 text-dark-200" />
                                        </button>
                                    </div>
                                    <button onClick={() => removeFromCart(item.product?._id)} className="text-dark-300 hover:text-red-400 transition-colors p-1">
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Summary */}
                <div className="lg:col-span-1">
                    <div className="card p-6 sticky top-24">
                        <h3 className="text-lg font-bold text-white mb-4">Order Summary</h3>
                        <div className="space-y-3 text-sm">
                            <div className="flex justify-between text-dark-200">
                                <span>Subtotal ({cart.items.length} items)</span>
                                <span className="text-white">₹{cartTotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-dark-200">
                                <span>Shipping</span>
                                <span className="text-white">{shippingPrice === 0 ? 'Free' : `₹${shippingPrice.toFixed(2)}`}</span>
                            </div>
                            <div className="flex justify-between text-dark-200">
                                <span>GST (18%)</span>
                                <span className="text-white">₹{taxPrice.toFixed(2)}</span>
                            </div>
                            <div className="border-t border-dark-600 pt-3 flex justify-between">
                                <span className="font-bold text-white">Total</span>
                                <span className="font-bold text-xl text-white">₹{totalPrice.toFixed(2)}</span>
                            </div>
                        </div>
                        {cartTotal < 500 && (
                            <p className="text-xs text-accent-emerald mt-3">Add ₹{(500 - cartTotal).toFixed(2)} more for free shipping!</p>
                        )}
                        <button onClick={() => navigate('/checkout')} className="btn-primary w-full mt-6 flex items-center justify-center gap-2">
                            Checkout <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;


