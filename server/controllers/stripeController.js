const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

// @desc    Create Stripe checkout session
// @route   POST /api/stripe/create-checkout-session
exports.createCheckoutSession = async (req, res, next) => {
    try {
        const { items, shippingAddress } = req.body;

        const lineItems = items.map((item) => ({
            price_data: {
                currency: 'inr',
                product_data: {
                    name: item.name,
                    images: item.image ? [item.image] : [],
                },
                unit_amount: Math.round(item.price * 100),
            },
            quantity: item.quantity,
        }));

        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            line_items: lineItems,
            mode: 'payment',
            success_url: `${process.env.CLIENT_URL}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${process.env.CLIENT_URL}/cart`,
            metadata: {
                userId: req.user._id.toString(),
                shippingAddress: JSON.stringify(shippingAddress),
            },
        });

        res.json({ sessionId: session.id, url: session.url });
    } catch (error) {
        next(error);
    }
};

// @desc    Verify Stripe session
// @route   GET /api/stripe/verify/:sessionId
exports.verifySession = async (req, res, next) => {
    try {
        const session = await stripe.checkout.sessions.retrieve(req.params.sessionId);
        res.json({
            status: session.payment_status,
            paymentResult: {
                id: session.payment_intent,
                status: session.payment_status,
                email: session.customer_details?.email,
            },
            shippingAddress: JSON.parse(session.metadata.shippingAddress || '{}'),
        });
    } catch (error) {
        next(error);
    }
};
