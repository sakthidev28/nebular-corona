import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import api from '../api/axios';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import LoadingSpinner from '../components/LoadingSpinner';

const CheckoutSuccess = () => {
    const [searchParams] = useSearchParams();
    const { clearCart } = useCart();
    const { showToast } = useToast();
    const navigate = useNavigate();
    const [processing, setProcessing] = useState(true);

    useEffect(() => {
        const verifyAndCreateOrder = async () => {
            const sessionId = searchParams.get('session_id');
            if (!sessionId) {
                navigate('/');
                return;
            }
            try {
                const { data } = await api.get(`/stripe/verify/${sessionId}`);
                if (data.status === 'paid') {
                    await api.post('/orders', {
                        shippingAddress: data.shippingAddress,
                        paymentResult: data.paymentResult,
                    });
                    await clearCart();
                    showToast('Order placed successfully!', 'success');
                }
            } catch {
                showToast('Failed to verify payment', 'error');
            } finally {
                setProcessing(false);
            }
        };
        verifyAndCreateOrder();
    }, []);

    if (processing) return <LoadingSpinner text="Verifying payment..." />;

    return (
        <div className="max-w-lg mx-auto px-4 py-20 text-center">
            <CheckCircle className="w-20 h-20 text-accent-emerald mx-auto mb-6" />
            <h1 className="text-3xl font-bold text-white mb-3">Order Confirmed!</h1>
            <p className="text-dark-200 mb-8">Thank you for your purchase. Your order has been placed successfully.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <button onClick={() => navigate('/orders')} className="btn-primary">View My Orders</button>
                <button onClick={() => navigate('/products')} className="btn-secondary">Continue Shopping</button>
            </div>
        </div>
    );
};

export default CheckoutSuccess;
