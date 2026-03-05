const Product = require('../models/Product');
const cloudinary = require('../config/cloudinary');

// @desc    Get all products with pagination, search, filters
// @route   GET /api/products
exports.getProducts = async (req, res, next) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 12;
        const skip = (page - 1) * limit;

        const query = {};

        // Search by name
        if (req.query.search) {
            query.name = { $regex: req.query.search, $options: 'i' };
        }

        // Filter by category
        if (req.query.category) {
            query.category = req.query.category;
        }

        // Filter by price range
        if (req.query.minPrice || req.query.maxPrice) {
            query.price = {};
            if (req.query.minPrice) query.price.$gte = Number(req.query.minPrice);
            if (req.query.maxPrice) query.price.$lte = Number(req.query.maxPrice);
        }

        // Filter by rating
        if (req.query.rating) {
            query.averageRating = { $gte: Number(req.query.rating) };
        }

        // Sort
        let sort = {};
        switch (req.query.sort) {
            case 'price_asc':
                sort = { price: 1 };
                break;
            case 'price_desc':
                sort = { price: -1 };
                break;
            case 'rating':
                sort = { averageRating: -1 };
                break;
            case 'newest':
                sort = { createdAt: -1 };
                break;
            default:
                sort = { createdAt: -1 };
        }

        const total = await Product.countDocuments(query);
        const products = await Product.find(query).sort(sort).skip(skip).limit(limit);

        res.json({
            products,
            page,
            pages: Math.ceil(total / limit),
            total,
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get single product
// @route   GET /api/products/:id
exports.getProduct = async (req, res, next) => {
    try {
        const product = await Product.findById(req.params.id).populate('reviews.user', 'name');
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.json(product);
    } catch (error) {
        next(error);
    }
};

// @desc    Create product (Admin)
// @route   POST /api/products
exports.createProduct = async (req, res, next) => {
    try {
        const { name, description, price, category, stock } = req.body;

        const images = [];
        if (req.files && req.files.length > 0) {
            for (const file of req.files) {
                images.push({ url: file.path, publicId: file.filename });
            }
        }

        const product = await Product.create({
            name,
            description,
            price,
            category,
            stock,
            images,
        });

        res.status(201).json(product);
    } catch (error) {
        next(error);
    }
};

// @desc    Update product (Admin)
// @route   PUT /api/products/:id
exports.updateProduct = async (req, res, next) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        const { name, description, price, category, stock, existingImages } = req.body;

        product.name = name || product.name;
        product.description = description || product.description;
        product.price = price !== undefined ? price : product.price;
        product.category = category || product.category;
        product.stock = stock !== undefined ? stock : product.stock;

        // Keep existing images that weren't removed
        if (existingImages) {
            const keepImages = JSON.parse(existingImages);
            // Delete removed images from Cloudinary
            const removedImages = product.images.filter(
                (img) => !keepImages.find((k) => k.publicId === img.publicId)
            );
            for (const img of removedImages) {
                await cloudinary.uploader.destroy(img.publicId);
            }
            product.images = keepImages;
        }

        // Add new images
        if (req.files && req.files.length > 0) {
            for (const file of req.files) {
                product.images.push({ url: file.path, publicId: file.filename });
            }
        }

        const updated = await product.save();
        res.json(updated);
    } catch (error) {
        next(error);
    }
};

// @desc    Delete product (Admin)
// @route   DELETE /api/products/:id
exports.deleteProduct = async (req, res, next) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        // Delete images from Cloudinary
        for (const img of product.images) {
            await cloudinary.uploader.destroy(img.publicId);
        }

        await product.deleteOne();
        res.json({ message: 'Product deleted' });
    } catch (error) {
        next(error);
    }
};

// @desc    Add a review
// @route   POST /api/products/:id/reviews
exports.addReview = async (req, res, next) => {
    try {
        const { rating, comment } = req.body;
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        const alreadyReviewed = product.reviews.find(
            (r) => r.user.toString() === req.user._id.toString()
        );

        if (alreadyReviewed) {
            return res.status(400).json({ message: 'You have already reviewed this product' });
        }

        product.reviews.push({
            user: req.user._id,
            name: req.user.name,
            rating: Number(rating),
            comment,
        });

        product.calculateAverageRating();
        await product.save();

        res.status(201).json({ message: 'Review added' });
    } catch (error) {
        next(error);
    }
};

// @desc    Get all categories
// @route   GET /api/products/categories
exports.getCategories = async (req, res, next) => {
    try {
        const categories = await Product.distinct('category');
        res.json(categories);
    } catch (error) {
        next(error);
    }
};
