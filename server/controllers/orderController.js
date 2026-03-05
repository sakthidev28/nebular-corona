const Order = require('../models/Order');
const Cart = require('../models/Cart');

// @desc    Create order from cart
// @route   POST /api/orders
exports.createOrder = async (req, res, next) => {
    try {
        const { shippingAddress, paymentResult } = req.body;

        const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');
        if (!cart || cart.items.length === 0) {
            return res.status(400).json({ message: 'Cart is empty' });
        }

        const items = cart.items.map((item) => ({
            product: item.product._id,
            name: item.product.name,
            image: item.product.images[0]?.url || '',
            price: item.product.price,
            quantity: item.quantity,
        }));

        const itemsPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
        const shippingPrice = itemsPrice > 100 ? 0 : 10;
        const taxPrice = Math.round(itemsPrice * 0.08 * 100) / 100;
        const totalPrice = Math.round((itemsPrice + shippingPrice + taxPrice) * 100) / 100;

        const order = await Order.create({
            user: req.user._id,
            items,
            shippingAddress,
            paymentResult,
            itemsPrice,
            shippingPrice,
            taxPrice,
            totalPrice,
            isPaid: !!paymentResult,
            paidAt: paymentResult ? Date.now() : undefined,
        });

        // Clear cart after order
        cart.items = [];
        await cart.save();

        res.status(201).json(order);
    } catch (error) {
        next(error);
    }
};

// @desc    Get logged-in user's orders
// @route   GET /api/orders/my
exports.getMyOrders = async (req, res, next) => {
    try {
        const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
        res.json(orders);
    } catch (error) {
        next(error);
    }
};

// @desc    Get order by ID
// @route   GET /api/orders/:id
exports.getOrder = async (req, res, next) => {
    try {
        const order = await Order.findById(req.params.id).populate('user', 'name email');
        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        // Only allow the order owner or admin to view
        if (order.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            return res.status(403).json({ message: 'Not authorized' });
        }

        res.json(order);
    } catch (error) {
        next(error);
    }
};

// @desc    Get all orders (Admin)
// @route   GET /api/orders
exports.getAllOrders = async (req, res, next) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 20;
        const skip = (page - 1) * limit;

        const total = await Order.countDocuments();
        const orders = await Order.find()
            .populate('user', 'name email')
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);

        res.json({ orders, page, pages: Math.ceil(total / limit), total });
    } catch (error) {
        next(error);
    }
};

// @desc    Update order status (Admin)
// @route   PUT /api/orders/:id/status
exports.updateOrderStatus = async (req, res, next) => {
    try {
        const order = await Order.findById(req.params.id);
        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        order.status = req.body.status;
        if (req.body.status === 'Delivered') {
            order.isPaid = true;
            order.paidAt = Date.now();
        }

        const updated = await order.save();
        res.json(updated);
    } catch (error) {
        next(error);
    }
};
