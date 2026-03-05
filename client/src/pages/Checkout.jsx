import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loadStripe } from '@stripe/stripe-js';
import { CreditCard, MapPin } from 'lucide-react';
import api from '../api/axios';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY || '');

const Checkout = () => {
    const { cart, cartTotal, clearCart } = useCart();
    const { showToast } = useToast();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [address, setAddress] = useState({
        fullName: '', address: '', city: '', state: '', postalCode: '', country: '',
    });

    const shippingPrice = cartTotal > 500 ? 0 : 49;
    const taxPrice = Math.round(cartTotal * 0.18 * 100) / 100;
    const totalPrice = Math.round((cartTotal + shippingPrice + taxPrice) * 100) / 100;

    const handleChange = (e) => {
        setAddress((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const items = cart.items.map((item) => ({
                name: item.product.name,
                image: item.product.images?.[0]?.url || '',
                price: item.product.price,
                quantity: item.quantity,
            }));

            const { data } = await api.post('/stripe/create-checkout-session', {
                items,
                shippingAddress: address,
            });

            if (data.url) {
                window.location.href = data.url;
            }
        } catch (err) {
            showToast(err.response?.data?.message || 'Checkout failed', 'error');
            setLoading(false);
        }
    };

    if (cart.items.length === 0) {
        navigate('/cart');
        return null;
    }

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-white mb-8">Checkout</h1>
            <form onSubmit={handleSubmit}>
                <div className="grid lg:grid-cols-5 gap-8">
                    {/* Shipping */}
                    <div className="lg:col-span-3">
                        <div className="card p-6">
                            <div className="flex items-center gap-2 mb-6">
                                <MapPin className="w-5 h-5 text-primary-400" />
                                <h2 className="text-lg font-semibold text-white">Shipping Address</h2>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="sm:col-span-2">
                                    <label className="text-sm text-dark-200 mb-1.5 block">Full Name</label>
                                    <input name="fullName" value={address.fullName} onChange={handleChange} required className="input-field" />
                                </div>
                                <div className="sm:col-span-2">
                                    <label className="text-sm text-dark-200 mb-1.5 block">Address</label>
                                    <input name="address" value={address.address} onChange={handleChange} required className="input-field" />
                                </div>
                                <div>
                                    <label className="text-sm text-dark-200 mb-1.5 block">City</label>
                                    <input name="city" value={address.city} onChange={handleChange} required className="input-field" />
                                </div>
                                <div>
                                    <label className="text-sm text-dark-200 mb-1.5 block">State</label>
                                    <input name="state" value={address.state} onChange={handleChange} required className="input-field" />
                                </div>
                                <div>
                                    <label className="text-sm text-dark-200 mb-1.5 block">Postal Code</label>
                                    <input name="postalCode" value={address.postalCode} onChange={handleChange} required className="input-field" />
                                </div>
                                <div>
                                    <label className="text-sm text-dark-200 mb-1.5 block">Country</label>
                                    <input name="country" value={address.country} onChange={handleChange} required className="input-field" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Summary */}
                    <div className="lg:col-span-2">
                        <div className="card p-6 sticky top-24">
                            <div className="flex items-center gap-2 mb-4">
                                <CreditCard className="w-5 h-5 text-primary-400" />
                                <h2 className="text-lg font-semibold text-white">Order Summary</h2>
                            </div>
                            <div className="space-y-2 text-sm mb-4">
                                {cart.items.map((item) => (
                                    <div key={item.product?._id} className="flex justify-between text-dark-200">
                                        <span className="truncate mr-2">{item.product?.name} × {item.quantity}</span>
                                        <span className="text-white flex-shrink-0">₹{(item.product?.price * item.quantity).toFixed(2)}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="border-t border-dark-600 pt-3 space-y-2 text-sm">
                                <div className="flex justify-between text-dark-200"><span>Subtotal</span><span className="text-white">₹{cartTotal.toFixed(2)}</span></div>
                                <div className="flex justify-between text-dark-200"><span>Shipping</span><span className="text-white">{shippingPrice === 0 ? 'Free' : `₹${shippingPrice.toFixed(2)}`}</span></div>
                                <div className="flex justify-between text-dark-200"><span>GST (18%)</span><span className="text-white">₹{taxPrice.toFixed(2)}</span></div>
                                <div className="border-t border-dark-600 pt-2 flex justify-between font-bold">
                                    <span className="text-white">Total</span>
                                    <span className="text-xl text-white">₹{totalPrice.toFixed(2)}</span>
                                </div>
                            </div>
                            <button type="submit" disabled={loading} className="btn-primary w-full mt-6 flex items-center justify-center gap-2">
                                {loading ? 'Processing...' : 'Pay with Stripe'}
                                <CreditCard className="w-4 h-4" />
                            </button>
                            <p className="text-xs text-dark-400 text-center mt-3">Secure checkout powered by Stripe</p>
                        </div>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default Checkout;

