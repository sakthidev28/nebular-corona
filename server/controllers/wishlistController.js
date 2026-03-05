const User = require('../models/User');

// @desc    Get user's wishlist
// @route   GET /api/wishlist
exports.getWishlist = async (req, res, next) => {
    try {
        const user = await User.findById(req.user._id).populate(
            'wishlist',
            'name price images averageRating numReviews'
        );
        res.json(user.wishlist);
    } catch (error) {
        next(error);
    }
};

// @desc    Toggle product in wishlist
// @route   POST /api/wishlist
exports.toggleWishlist = async (req, res, next) => {
    try {
        const { productId } = req.body;
        const user = await User.findById(req.user._id);

        const index = user.wishlist.indexOf(productId);
        if (index > -1) {
            user.wishlist.splice(index, 1);
        } else {
            user.wishlist.push(productId);
        }

        await user.save();
        const updated = await User.findById(req.user._id).populate(
            'wishlist',
            'name price images averageRating numReviews'
        );
        res.json(updated.wishlist);
    } catch (error) {
        next(error);
    }
};
